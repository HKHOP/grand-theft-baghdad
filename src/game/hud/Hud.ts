import { CONFIG } from '../config'
import type { GameMode } from '../../shared/session'
import type { WorldMapData } from '../world/types'
import { zoneNameAt } from '../world/zones'
import { Minimap } from './Minimap'

export type Accent = 'amber' | 'red' | 'blue' | 'green'
/** A subtitle/banner line: plain text, or `{ text, accent }` to colour a keyword. */
export type MsgPart = string | { text: string; accent?: Accent }

export interface HudPeerBlip {
  x: number
  z: number
  color: number
}

export interface HudOptions {
  mode: GameMode
  isTouch: boolean
  /** World description + pre-rendered radar image (shared with the pause map). */
  map: WorldMapData
  /** Open the in-game pause menu (Esc / Menu button). */
  onPause: () => void
}

export interface HudFrame {
  x: number
  z: number
  yaw: number
  camYaw: number
  /** Horizontal speed in km/h. */
  kmh: number
  /** True only while the local player is DRIVING a car (not a passenger, not on foot). */
  driving: boolean
  /** Current gear (0 = reverse) and rpm fraction 0….1 — driver only. */
  gear?: number
  rpm?: number
  /** Health fraction 0….1 (1 = untouched, 0 = dead). */
  hp?: number
  /** GPS: the route, its destination, and the metres left along it. */
  gps?: {
    route: ReadonlyArray<{ x: number; z: number }> | null
    waypoint: { x: number; z: number } | null
    remaining: number
  }
  peers: HudPeerBlip[]
}

interface BannerMsg {
  title: string
  sub: MsgPart | MsgPart[] | null
  ms: number
}
interface SubMsg {
  parts: MsgPart[]
  ms: number
}

const toParts = (p: MsgPart | MsgPart[]): MsgPart[] => (Array.isArray(p) ? p : [p])

/**
 * In-game HUD in the open-world (GTA V) layout:
 *   top-right menu button · top-centre banner
 *   bottom-left radar + status bars (top-right on touch) · bottom-right location script
 *   bottom-right speedometer (only while driving) · bottom-centre subtitles.
 * Pure DOM/CSS around a small 2D-canvas radar — no Three.js imports here, and
 * every user-supplied string (names, codes) goes through textContent only.
 */
export class Hud {
  private root: HTMLDivElement
  private speedoEl: HTMLElement
  private speedoNumEl: HTMLElement
  private speedoGearEl: HTMLElement
  private speedoRpmEl: HTMLElement
  private bannerEl: HTMLElement
  private bannerTitleEl: HTMLElement
  private bannerSubEl: HTMLElement
  private subEl: HTMLElement
  private locationEl: HTMLElement
  private promptEl: HTMLElement
  private promptKeyEl: HTMLElement
  private promptTextEl: HTMLElement
  private minimap: Minimap

  private clock = 0

  private bannerQ: BannerMsg[] = []
  private bannerCur: BannerMsg | null = null
  private bannerHideAt = 0
  private bannerNextAt = 0
  private subQ: SubMsg[] = []
  private subCur: SubMsg | null = null
  private subHideAt = 0
  private subNextAt = 0

  private speedoOn = false
  private gpsEl: HTMLElement
  private lastGpsText = ''
  private hpBarEl: HTMLElement
  private lastHp = -1
  private lastKmh = -1
  private lastGear = -1
  private lastRpmStep = -1
  private lastZone = ''
  private radarAcc = 1 // draw on the very first frame

  constructor(parent: HTMLElement, private opts: HudOptions) {
    this.root = document.createElement('div')
    this.root.className = 'hud'
    this.root.dataset.touch = opts.isTouch ? 'true' : 'false'
    this.root.innerHTML = `
      <div class="banner" aria-live="polite">
        <div class="banner-band"><div class="banner-title"></div></div>
        <div class="banner-sub" hidden></div>
      </div>
      <div class="tr">
        <button class="menu-btn" type="button"><span>Menu</span><kbd>Esc</kbd></button>
      </div>
      <div class="speedo" aria-label="Speedometer">
        <div class="speedo-gear">
          <b class="speedo-gear-n">1</b>
          <span class="speedo-gear-l">gear</span>
        </div>
        <div class="speedo-main">
          <b class="speedo-num">0</b>
          <span class="speedo-unit">km/h</span>
        </div>
        <div class="speedo-rpm"><i class="speedo-rpm-fill"></i></div>
      </div>
      <div class="radar">
        <canvas class="radar-map" aria-hidden="true"></canvas>
        <div class="radar-bars" aria-hidden="true"><i class="bar-hp"></i><i class="bar-ar"></i><i class="bar-sp"></i></div>
        <div class="gps-dist" hidden></div>
      </div>
      <div class="location"></div>
      <div class="veh-prompt" aria-live="polite">
        <kbd class="veh-key">F</kbd><span class="veh-text">Get in</span>
      </div>
      <div class="subtitle" aria-live="polite"></div>`
    parent.appendChild(this.root)

    const q = <T extends HTMLElement>(sel: string) => this.root.querySelector(sel) as T
    this.speedoEl = q('.speedo')
    this.speedoNumEl = q('.speedo-num')
    this.speedoGearEl = q('.speedo-gear-n')
    this.speedoRpmEl = q('.speedo-rpm')
    this.bannerEl = q('.banner')
    this.bannerTitleEl = q('.banner-title')
    this.bannerSubEl = q('.banner-sub')
    this.subEl = q('.subtitle')
    this.locationEl = q('.location')
    this.hpBarEl = q('.bar-hp')
    this.gpsEl = q('.gps-dist')
    this.promptEl = q('.veh-prompt')
    this.promptKeyEl = q('.veh-key')
    this.promptTextEl = q('.veh-text')
    const radarCanvas = q<HTMLCanvasElement>('.radar-map')
    this.minimap = new Minimap(radarCanvas, opts.map, CONFIG.hud.radarRange)

    q<HTMLButtonElement>('.menu-btn').addEventListener('click', () => this.opts.onPause())
  }

  /** Hide the HUD while the pause menu is open (no needless repaints). */
  setPaused(on: boolean) {
    this.root.classList.toggle('hud-hidden', on)
  }

  // --- Transient messages --------------------------------------------------
  /** Big centre banner (mission-title style). Queued, ~3 s each. */
  banner(title: string, sub: MsgPart | MsgPart[] | null = null, ms = CONFIG.hud.bannerSeconds * 1000) {
    this.bannerQ.push({ title, sub, ms })
  }

  /** Bottom subtitle line (white with coloured keywords). Queued. */
  subtitle(parts: MsgPart | MsgPart[], ms = CONFIG.hud.subtitleSeconds * 1000) {
    this.subQ.push({ parts: toParts(parts), ms })
  }

  private fillParts(el: HTMLElement, parts: MsgPart | MsgPart[] | null) {
    el.textContent = ''
    if (!parts) return
    for (const p of toParts(parts)) {
      if (typeof p === 'string') {
        el.appendChild(document.createTextNode(p))
        continue
      }
      const s = document.createElement('span')
      if (p.accent) s.className = `hl hl-${p.accent}`
      s.textContent = p.text
      el.appendChild(s)
    }
  }

  /**
   * Context prompt (vehicle interaction). `key` is null to hide it; the
   * same state is mirrored on the touch pad's action button by the caller.
   */
  setPrompt(key: string | null, text = '') {
    if (!key) {
      if (this.promptEl.classList.contains('show')) this.promptEl.classList.remove('show')
      return
    }
    // Touch shows the label on the pad button itself — no keyboard glyph.
    this.promptKeyEl.hidden = key === ''
    if (key && this.promptKeyEl.textContent !== key) this.promptKeyEl.textContent = key
    if (this.promptTextEl.textContent !== text) this.promptTextEl.textContent = text
    if (!this.promptEl.classList.contains('show')) this.promptEl.classList.add('show')
  }

  // --- Per-frame update ----------------------------------------------------
  update(dt: number, f: HudFrame) {
    const d = Math.min(Math.max(dt, 0), 0.1)
    this.clock += d

    // Health bar: same track as the decorative bars in the radar corner, but
    // its width is the real fraction and it runs green → red as it drains.
    if (f.hp !== undefined) {
      const hp = Math.round(Math.max(0, Math.min(1, f.hp)) * 200) / 200
      if (hp !== this.lastHp) {
        this.lastHp = hp
        this.hpBarEl.style.width = `${(hp * 42).toFixed(2)}%`
        const hue = 4 + hp * 116 // red → green
        this.hpBarEl.style.background = `hsl(${hue.toFixed(0)} 62% 52% / 0.94)`
      }
    }

    // Banners
    if (this.bannerCur) {
      if (this.clock >= this.bannerHideAt) {
        this.bannerCur = null
        this.bannerEl.classList.remove('show')
        this.bannerNextAt = this.clock + 0.35
      }
    } else if (this.bannerQ.length && this.clock >= this.bannerNextAt) {
      const m = this.bannerQ.shift()!
      this.bannerCur = m
      this.bannerTitleEl.textContent = m.title
      this.fillParts(this.bannerSubEl, m.sub)
      this.bannerSubEl.hidden = !m.sub || (Array.isArray(m.sub) && m.sub.length === 0)
      this.bannerEl.classList.add('show')
      this.bannerHideAt = this.clock + m.ms / 1000
    }

    // Subtitles
    if (this.subCur) {
      if (this.clock >= this.subHideAt) {
        this.subCur = null
        this.subEl.classList.remove('show')
        this.subNextAt = this.clock + 0.25
      }
    } else if (this.subQ.length && this.clock >= this.subNextAt) {
      const m = this.subQ.shift()!
      this.subCur = m
      this.fillParts(this.subEl, m.parts)
      this.subEl.classList.add('show')
      this.subHideAt = this.clock + m.ms / 1000
    }

    // Speedometer — only while DRIVING (a passenger or someone on foot has none).
    const driving = f.driving === true
    if (driving !== this.speedoOn) {
      this.speedoOn = driving
      this.speedoEl.classList.toggle('show', driving)
      this.lastKmh = -1
      this.lastGear = -1
      this.lastRpmStep = -1
    }
    if (driving) {
      const kmh = Math.round(f.kmh)
      if (kmh !== this.lastKmh) {
        this.lastKmh = kmh
        this.speedoNumEl.textContent = String(kmh)
      }
      const gear = f.gear ?? 1
      if (gear !== this.lastGear) {
        this.lastGear = gear
        this.speedoGearEl.textContent = gear === 0 ? 'R' : String(gear)
      }
      const rpm = Math.max(0, Math.min(1, f.rpm ?? 0))
      const step = Math.round(rpm * 40)
      if (step !== this.lastRpmStep) {
        this.lastRpmStep = step
        this.speedoRpmEl.style.setProperty('--rpm', String(rpm))
        this.speedoRpmEl.classList.toggle('redline', rpm > 0.88)
      }
    }

    // Location line
    const zone = zoneNameAt(f.x, f.z)
    if (zone !== this.lastZone) {
      this.lastZone = zone
      this.locationEl.textContent = zone
      this.locationEl.classList.remove('zone-in')
      void this.locationEl.offsetWidth // restart CSS animation
      this.locationEl.classList.add('zone-in')
    }

    // Radar (throttled — a 2D canvas is cheap but no need for 60 Hz)
    this.radarAcc += d
    if (this.radarAcc >= 1 / CONFIG.hud.radarHz) {
      this.radarAcc = 0
      for (const p of f.peers) this.minimap.addBlip(p.x, p.z, p.color)
      this.minimap.setRoute(f.gps?.route ?? null, f.gps?.waypoint ?? null)
      this.minimap.render(f.x, f.z, f.yaw, f.camYaw)
    }

    // GPS distance readout under the radar (hidden with no destination).
    if (f.gps) {
      const has = !!f.gps.waypoint
      if (this.gpsEl.hidden === has) this.gpsEl.hidden = !has
      if (has) {
        const m = f.gps.remaining
        const text = m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m / 5) * 5} m`
        if (text !== this.lastGpsText) {
          this.lastGpsText = text
          this.gpsEl.textContent = text
        }
      }
    }
  }

  dispose() {
    this.bannerQ.length = 0
    this.subQ.length = 0
    this.root.remove()
  }
}
