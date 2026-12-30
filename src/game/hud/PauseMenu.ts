import type { GameMode, Quality } from '../../shared/session'
import type { WorldMapData } from '../world/types'
import { copyText } from './clipboard'
import { drawWorldMap, mapBaseScale, clampMapCamera, MAP_MIN_ZOOM, MAP_MAX_ZOOM, type WorldMapCamera } from './WorldMap'

export type PauseTab = 'map' | 'brief' | 'stats' | 'settings' | 'game' | 'room'

export interface PauseFrame {
  x: number
  z: number
  yaw: number
  zone: string
  peers: Array<{ name: string; x: number; z: number; color: number }>
  players: Array<{ name: string; me: boolean; color: number }>
  mode: GameMode
  code: string
  quality: Quality
  sensitivity: number
  stats: { time: number; distance: number; topKmh: number; kmh: number }
}

export interface PauseOptions {
  playerName: string
  isTouch: boolean
  /** World description + pre-rendered map image (shared with the radar). */
  map: WorldMapData
  getFrame: () => PauseFrame
  onResume: () => void
  onExit: () => void
  onRespawn: () => void
  onResetCamera: () => void
  onQuality: (q: Quality) => void
  onSensitivity: (v: number) => void
  /** GPS: set the destination (a map click) / clear it. */
  onWaypoint: (x: number, z: number) => void
  onClearWaypoint: () => void
  /** Current destination, route and remaining distance (for the map). */
  gps: () => {
    waypoint: { x: number; z: number } | null
    route: ReadonlyArray<{ x: number; z: number }> | null
    remaining: number
  }
}

interface PauseRow {
  id: string
  label: string
  value?: string
  danger?: boolean
}

const TABS: Array<{ id: PauseTab; label: string }> = [
  { id: 'map', label: 'Map' },
  { id: 'brief', label: 'Brief' },
  { id: 'stats', label: 'Stats' },
  { id: 'settings', label: 'Settings' },
  { id: 'game', label: 'Game' },
  { id: 'room', label: 'Room' },
]

const QUALITIES: Quality[] = ['performance', 'balanced', 'high']
const QUALITY_LABEL: Record<Quality, string> = {
  performance: 'Performance',
  balanced: 'Balanced',
  high: 'High',
}

const pad2 = (n: number) => String(n).padStart(2, '0')
const hex = (c: number) => `#${(c & 0xffffff).toString(16).padStart(6, '0')}`

function fmtClock(sec: number) {
  const t = Math.max(0, Math.floor(sec))
  const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60
  return h > 0 ? `${h}:${pad2(m)}:${pad2(s)}` : `${m}:${pad2(s)}`
}
function fmtDistance(m: number) {
  return m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${m.toFixed(1)} m`
}
function modeLabel(mode: GameMode) {
  return mode === 'solo' ? 'Sandbox Mode' : mode === 'host' ? 'Hosting a Room' : 'Joined a Room'
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag)
  if (cls) n.className = cls
  if (text !== undefined) n.textContent = text
  return n
}
function append(parent: Node, ...kids: Array<Node | string | null | undefined | false>) {
  for (const k of kids) {
    if (k === null || k === undefined || k === false) continue
    parent.appendChild(typeof k === 'string' ? document.createTextNode(k) : k)
  }
}

/**
 * GTA V-style pause menu (Esc / Menu button):
 * green-tinted blurred game backdrop, big title + player card, horizontal
 * section tabs (Map / Brief / Stats / Settings / Game / Room), selectable
 * left-hand list and contextual detail panel, bottom legend + Resume.
 *
 * Pure DOM (no Three.js imports). Keyboard (↑↓ ←→ Enter Q/E Tab),
 * mouse, touch and gamepad (D-pad, A/B, LB/RB) all drive the same actions.
 */
export class PauseMenu {
  private root: HTMLDivElement
  private listEl: HTMLElement
  private detailEl: HTMLElement
  private bodyEl: HTMLElement
  private tabsEl: HTMLElement
  private nameEl: HTMLElement
  private timeEl: HTMLElement
  private metaEl: HTMLElement
  private avatarEl: HTMLElement
  private noteEl: HTMLElement
  private hintsEl: HTMLElement

  private visible = false
  private tab: PauseTab = 'map'
  private selected: Record<PauseTab, number> = {
    map: 0, brief: 0, stats: 0, settings: 0, game: 0, room: 0,
  }
  private frame: PauseFrame | null = null
  private rows: PauseRow[] = []

  private noteTimer = 0
  private mapRaf = 0
  private padRaf = 0
  private padPrev: boolean[] = []

  // Pause map pan/zoom state (persists while the pause menu is open)
  private mapCam: WorldMapCamera = { cx: 0, cz: 0, zoom: 1 }
  private mapPointers = new Map<number, { x: number; y: number }>()
  private mapGesture: {
    mode: 'pan' | 'pinch'
    moved: boolean
    downT: number
    pointerType: string
    startMidX: number
    startMidY: number
    startCx: number
    startCz: number
    startScale: number
    startZoom: number
    startDist: number
    anchorX: number
    anchorZ: number
  } | null = null
  private mapLastTap = { t: 0, x: 0, y: 0 }

  constructor(parent: HTMLElement, private opts: PauseOptions) {
    this.root = el('div', 'pause')
    this.root.hidden = true
    this.root.dataset.touch = opts.isTouch ? 'true' : 'false'
    this.root.setAttribute('role', 'dialog')
    this.root.setAttribute('aria-modal', 'true')
    this.root.setAttribute('aria-label', 'Pause menu')

    const inner = el('div', 'pause-inner')
    const head = el('header', 'pause-head')
    const title = el('h1', 'pause-title', 'Grand Theft Baghdad')

    const player = el('div', 'pause-player')
    const ptext = el('div', 'pp-text')
    this.nameEl = el('strong', 'pp-name', opts.playerName.toUpperCase())
    this.timeEl = el('span', 'pp-time')
    this.metaEl = el('span', 'pp-meta')
    append(ptext, this.nameEl, this.timeEl, this.metaEl)
    this.avatarEl = el('div', 'pp-avatar')
    this.avatarEl.setAttribute('aria-hidden', 'true')
    const initials = opts.playerName.trim().split(/\s+/).map((w) => w[0] ?? '').join('').slice(0, 2).toUpperCase() || 'P'
    this.avatarEl.textContent = initials
    append(player, ptext, this.avatarEl)
    append(head, title, player)

    // Tabs row
    const tabbar = el('nav', 'pause-tabs')
    tabbar.setAttribute('role', 'tablist')
    tabbar.setAttribute('aria-label', 'Pause menu sections')
    const prev = el('button', 'ptab-arrow', '‹')
    prev.type = 'button'
    prev.dataset.tabArrow = '-1'
    prev.setAttribute('aria-label', 'Previous section')
    const next = el('button', 'ptab-arrow', '›')
    next.type = 'button'
    next.dataset.tabArrow = '1'
    next.setAttribute('aria-label', 'Next section')
    this.tabsEl = el('div', 'ptabs')
    for (const t of TABS) {
      const b = el('button', 'ptab', t.label)
      b.type = 'button'
      b.setAttribute('role', 'tab')
      b.dataset.tab = t.id
      b.textContent = t.label
      this.tabsEl.appendChild(b)
    }
    append(tabbar, prev, this.tabsEl, next)

    // Body: list + detail
    this.bodyEl = el('div', 'pause-body')
    this.listEl = el('aside', 'pause-list')
    this.listEl.setAttribute('role', 'listbox')
    this.listEl.setAttribute('aria-label', 'Menu rows')
    this.detailEl = el('section', 'pause-detail')
    this.detailEl.setAttribute('role', 'tabpanel')
    append(this.bodyEl, this.listEl, this.detailEl)

    // Footer: control hints + resume
    const foot = el('footer', 'pause-foot')
    this.hintsEl = el('div', 'pause-hints')
    this.updateHints()
    const resume = el('button', 'pause-resume')
    resume.type = 'button'
    resume.dataset.action = 'resume'
    append(resume, document.createTextNode('Resume'), (() => {
      const k = el('kbd', '', 'Esc')
      return k
    })())
    this.noteEl = el('div', 'pause-note')
    this.noteEl.setAttribute('role', 'status')
    append(foot, this.hintsEl, this.noteEl, resume)
    append(inner, head, tabbar, this.bodyEl, foot)
    this.root.appendChild(inner)
    parent.appendChild(this.root)

    this.root.addEventListener('click', this.onClick)
    window.addEventListener('keydown', this.onKey, true)
    window.addEventListener('resize', this.onResize)
  }

  get isOpen() { return this.visible }

  open() {
    if (this.visible) return
    this.visible = true
    this.root.hidden = false
    this.refreshHeader()
    this.render()
    this.startPad()
  }

  close() {
    if (!this.visible) return
    this.visible = false
    this.root.hidden = true
    this.stopPad()
    cancelAnimationFrame(this.mapRaf)
    this.mapPointers.clear()
    this.mapGesture = null
    this.mapLastTap.t = 0
    this.clearNote()
  }

  /** Re-read live session state (called when network events change the room). */
  refresh() {
    if (!this.visible) return
    this.refreshHeader()
    this.render()
  }

  dispose() {
    this.close()
    this.root.removeEventListener('click', this.onClick)
    window.removeEventListener('keydown', this.onKey, true)
    window.removeEventListener('resize', this.onResize)
    if (this.noteTimer) window.clearTimeout(this.noteTimer)
    this.root.remove()
  }

  // --- Header --------------------------------------------------------------
  private refreshHeader() {
    const f = this.opts.getFrame()
    this.frame = f
    const now = new Date()
    const day = now.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase()
    const hm = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`
    this.timeEl.textContent = `${day} ${hm}`
    this.metaEl.textContent = f.mode === 'solo'
      ? 'SANDBOX MODE · FREE ROAM'
      : `${f.mode === 'host' ? 'HOSTING' : 'JOINED'} · ${f.code || 'ROOM'}`
    const me = f.players.find((p) => p.me)
    this.avatarEl.style.setProperty('--pcolor', hex(me?.color ?? 0x2e7d6b))
  }

  // --- Data-driven rows ----------------------------------------------------
  private rowsFor(tab: PauseTab, f: PauseFrame): PauseRow[] {
    switch (tab) {
      case 'map':
        return []
      case 'brief':
        return [
          { id: 'free', label: 'Free Roam', value: f.zone },
          { id: 'controls', label: 'Controls' },
          { id: 'host', label: 'Hosting & Joining' },
        ]
      case 'stats':
        return [
          { id: 'general', label: 'General' },
          { id: 'exploration', label: 'Exploration' },
          { id: 'session', label: 'Session' },
        ]
      case 'settings':
        return [
          { id: 'quality', label: 'Graphics Quality', value: QUALITY_LABEL[f.quality] },
          { id: 'sensitivity', label: 'Camera Sensitivity', value: `${f.sensitivity.toFixed(1)}×` },
        ]
      case 'game':
        return [
          { id: 'resume', label: 'Resume Game' },
          { id: 'respawn', label: 'Respawn at Tahrir Plaza' },
          { id: 'camera', label: 'Reset Camera' },
          { id: 'exit', label: 'Exit to Main Menu', danger: true },
        ]
      case 'room':
        return f.mode === 'solo'
          ? [
              { id: 'solo', label: 'Sandbox Mode' },
              { id: 'players', label: 'Players', value: '1' },
              { id: 'connection', label: 'Connection', value: 'Local' },
            ]
          : [
              { id: 'copy', label: 'Copy Room Code', value: f.code },
              { id: 'players', label: 'Players', value: String(f.players.length) },
              { id: 'connection', label: 'Connection', value: f.mode === 'host' ? 'Hosting' : 'Joined' },
            ]
    }
  }

  private rowIdAt(tab: PauseTab, index: number): string {
    return this.rowsFor(tab, this.frame ?? this.opts.getFrame())[index]?.id ?? ''
  }

  // --- Render --------------------------------------------------------------
  private render() {
    if (!this.visible) return
    this.mapPointers.clear()
    this.mapGesture = null
    const f = this.opts.getFrame()
    this.frame = f
    this.refreshHeader()
    this.updateHints()

    // Tabs
    for (const b of this.tabsEl.querySelectorAll<HTMLButtonElement>('.ptab')) {
      // Sandbox has no room — that tab is the local session instead.
      if (b.dataset.tab === 'room') b.textContent = f.mode === 'solo' ? 'Sandbox' : 'Room'
      const on = b.dataset.tab === this.tab
      b.classList.toggle('active', on)
      b.setAttribute('aria-selected', on ? 'true' : 'false')
    }

    // Rows
    this.rows = this.rowsFor(this.tab, f)
    const hasRows = this.rows.length > 0
    const idx = Math.max(0, Math.min(this.selected[this.tab], this.rows.length - 1))
    this.selected[this.tab] = idx
    this.bodyEl.classList.toggle('no-list', !hasRows)
    this.bodyEl.dataset.tab = this.tab
    this.listEl.hidden = !hasRows
    this.listEl.textContent = ''
    this.rows.forEach((r, i) => {
      const b = el('button', `prow${i === idx ? ' selected' : ''}${r.danger ? ' danger' : ''}`)
      b.type = 'button'
      b.setAttribute('role', 'option')
      b.setAttribute('aria-selected', i === idx ? 'true' : 'false')
      b.dataset.row = r.id
      b.style.setProperty('--i', String(i))
      append(b, el('span', 'prow-label', r.label))
      if (r.value) append(b, el('span', 'prow-val', r.value))
      this.listEl.appendChild(b)
    })

    // Detail
    this.detailEl.textContent = ''
    this.detailEl.appendChild(this.detailFor(this.tab, this.rows[idx]?.id ?? '', f))
    if (this.tab === 'map') {
      cancelAnimationFrame(this.mapRaf)
      this.mapRaf = requestAnimationFrame(() => this.drawMap())
    }
  }

  private updateHints() {
    if (!this.hintsEl) return
    if (this.opts.isTouch) {
      this.hintsEl.innerHTML = this.tab === 'map'
        ? '<span>Drag the map to pan · pinch or double-tap to zoom · buttons on the right</span>'
        : '<span>Tap a tab or row to choose · drag inside the panel to scroll</span>'
    } else {
      this.hintsEl.innerHTML = this.tab === 'map'
        ? '<span><kbd>Drag</kbd> Pan</span><span><kbd>Wheel</kbd> / <kbd>+</kbd><kbd>−</kbd> Zoom</span>'
          + '<span><kbd>Arrows</kbd> Pan</span><span><kbd>C</kbd> Centre on me</span><span><kbd>R</kbd> Whole city</span>'
          + '<span><kbd>Q</kbd><kbd>E</kbd> Tabs</span><span><kbd>Esc</kbd> Back</span>'
        : '<span><kbd>↑</kbd><kbd>↓</kbd> Select</span><span><kbd>←</kbd><kbd>→</kbd> Tabs / Adjust</span>'
          + '<span><kbd>Enter</kbd> Choose</span><span><kbd>Esc</kbd> Back</span>'
    }
  }

  private requestMapDraw() {
    cancelAnimationFrame(this.mapRaf)
    this.mapRaf = requestAnimationFrame(() => this.drawMap())
  }

  private drawMap() {
    if (!this.visible || this.tab !== 'map') return
    const canvas = this.detailEl.querySelector<HTMLCanvasElement>('canvas.pause-map')
    const f = this.frame ?? this.opts.getFrame()
    if (!canvas) return
    const gps = this.opts.gps()
    const res = drawWorldMap(canvas, this.opts.map, {
      x: f.x, z: f.z, yaw: f.yaw, peers: f.peers, camera: { ...this.mapCam },
      route: gps.route,
      waypoint: gps.waypoint,
    })
    this.updateDestBadge()
    if (res) {
      this.updateZoomBadge(res.zoom)
      // High-detail map chunks are generated incrementally; keep painting.
      if (res.pending) this.requestMapDraw()
    }
  }

  // --- Pause map pan / zoom -------------------------------------------------
  private mapCanvas(): HTMLCanvasElement | null {
    if (!this.visible || this.tab !== 'map') return null
    return this.detailEl.querySelector<HTMLCanvasElement>('canvas.pause-map')
  }

  private mapMetrics(canvas: HTMLCanvasElement) {
    const cssW = canvas.clientWidth, cssH = canvas.clientHeight
    const base = mapBaseScale(cssW, cssH, this.opts.map.half)
    return { cssW, cssH, base, scale: base * this.mapCam.zoom }
  }

  /** "Dest 1.2 km" in the map's badge row, or hidden with no destination. */
  private updateDestBadge() {
    const badge = this.detailEl.querySelector<HTMLElement>('.pmap-dest')
    if (!badge) return
    const g = this.opts.gps()
    if (!g.waypoint) { badge.hidden = true; return }
    badge.hidden = false
    const m = g.remaining
    badge.textContent = `Dest ${m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m / 5) * 5} m`}`
  }

  private updateZoomBadge(zoom = this.mapCam.zoom) {
    const badge = this.detailEl.querySelector<HTMLElement>('.pmap-zoom')
    if (badge) badge.textContent = `${zoom < 10 ? zoom.toFixed(1) : Math.round(zoom)}×`
  }

  private applyMapCam(cam: WorldMapCamera, canvas?: HTMLCanvasElement | null) {
    const cv = canvas ?? this.mapCanvas()
    if (!cv) {
      this.mapCam = { zoom: Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, cam.zoom)), cx: cam.cx, cz: cam.cz }
      return
    }
    this.mapCam = clampMapCamera(cam, cv.clientWidth, cv.clientHeight, this.opts.map.half)
    this.updateZoomBadge()
    this.requestMapDraw()
  }

  /** Multiply zoom by `factor`, keeping the world point under (clientX, clientY) fixed. */
  private zoomBy(factor: number, clientX?: number, clientY?: number, canvas?: HTMLCanvasElement | null) {
    const cv = canvas ?? this.mapCanvas()
    if (!cv) return
    const { cssW, cssH, base } = this.mapMetrics(cv)
    const rect = cv.getBoundingClientRect()
    const ax = clientX === undefined ? cssW / 2 : clientX - rect.left
    const ay = clientY === undefined ? cssH / 2 : clientY - rect.top
    const oldScale = base * this.mapCam.zoom
    const newZoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, this.mapCam.zoom * factor))
    if (Math.abs(newZoom - this.mapCam.zoom) < 1e-5) return
    const newScale = base * newZoom
    const wx = this.mapCam.cx + (ax - cssW / 2) / oldScale
    const wz = this.mapCam.cz + (ay - cssH / 2) / oldScale
    this.applyMapCam({
      zoom: newZoom,
      cx: wx - (ax - cssW / 2) / newScale,
      cz: wz - (ay - cssH / 2) / newScale,
    }, cv)
  }

  /** Move the view by a pixel amount (positive x = look east/right). */
  private panViewPixels(vx: number, vy: number) {
    const cv = this.mapCanvas()
    if (!cv) return
    const { scale } = this.mapMetrics(cv)
    this.applyMapCam({
      cx: this.mapCam.cx + vx / scale,
      cz: this.mapCam.cz + vy / scale,
      zoom: this.mapCam.zoom,
    }, cv)
  }

  private centerOnPlayer() {
    const f = this.frame ?? this.opts.getFrame()
    this.applyMapCam({ cx: f.x, cz: f.z, zoom: Math.max(this.mapCam.zoom, 6) })
  }

  private resetMapView() {
    this.applyMapCam({ cx: 0, cz: 0, zoom: 1 })
  }

  private mapAction(action: string) {
    if (action === 'in') this.zoomBy(1.4)
    else if (action === 'out') this.zoomBy(1 / 1.4)
    else if (action === 'me') this.centerOnPlayer()
    else if (action === 'reset') this.resetMapView()
    else if (action === 'clear') {
      this.opts.onClearWaypoint()
      this.requestMapDraw()
    }
  }

  private bindMapCanvas(canvas: HTMLCanvasElement) {
    canvas.addEventListener('pointerdown', this.onMapPointerDown)
    canvas.addEventListener('pointermove', this.onMapPointerMove)
    canvas.addEventListener('pointerup', this.onMapPointerUp)
    canvas.addEventListener('pointercancel', this.onMapPointerUp)
    canvas.addEventListener('lostpointercapture', this.onMapPointerUp)
    canvas.addEventListener('wheel', this.onMapWheel, { passive: false })
    canvas.addEventListener('dblclick', this.onMapDblClick)
  }

  private beginMapPan(canvas: HTMLCanvasElement, clientX: number, clientY: number, moved: boolean, pointerType: string, downT: number) {
    const rect = canvas.getBoundingClientRect()
    const { cssW, cssH, scale } = this.mapMetrics(canvas)
    const mx = clientX - rect.left, my = clientY - rect.top
    this.mapGesture = {
      mode: 'pan', moved, downT, pointerType,
      startMidX: mx, startMidY: my,
      startCx: this.mapCam.cx, startCz: this.mapCam.cz,
      startScale: scale, startZoom: this.mapCam.zoom,
      startDist: 0,
      anchorX: this.mapCam.cx + (mx - cssW / 2) / scale,
      anchorZ: this.mapCam.cz + (my - cssH / 2) / scale,
    }
  }

  private async capturePointer(canvas: HTMLCanvasElement, id: number) {
    try { canvas.setPointerCapture(id) } catch { /* pointer already released */ }
  }

  private onMapPointerDown = (e: PointerEvent) => {
    const canvas = e.currentTarget as HTMLCanvasElement
    if (e.pointerType === 'mouse' && e.button !== 0) return
    e.preventDefault()
    void this.capturePointer(canvas, e.pointerId)
    this.mapPointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    canvas.classList.add('dragging')
    if (this.mapPointers.size === 1) {
      this.beginMapPan(canvas, e.clientX, e.clientY, false, e.pointerType, performance.now())
    } else if (this.mapPointers.size === 2) {
      const pts = [...this.mapPointers.values()]
      const rect = canvas.getBoundingClientRect()
      const { cssW, cssH, scale } = this.mapMetrics(canvas)
      const mx = (pts[0].x + pts[1].x) / 2 - rect.left
      const my = (pts[0].y + pts[1].y) / 2 - rect.top
      const dist = Math.max(1, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y))
      this.mapGesture = {
        mode: 'pinch', moved: true, downT: 0, pointerType: 'touch',
        startMidX: mx, startMidY: my,
        startCx: this.mapCam.cx, startCz: this.mapCam.cz,
        startScale: scale, startZoom: this.mapCam.zoom,
        startDist: dist,
        anchorX: this.mapCam.cx + (mx - cssW / 2) / scale,
        anchorZ: this.mapCam.cz + (my - cssH / 2) / scale,
      }
    }
  }

  private onMapPointerMove = (e: PointerEvent) => {
    const p = this.mapPointers.get(e.pointerId)
    if (!p) return
    const canvas = e.currentTarget as HTMLCanvasElement
    e.preventDefault()
    p.x = e.clientX; p.y = e.clientY
    const g = this.mapGesture
    if (!g) return
    const rect = canvas.getBoundingClientRect()
    const { cssW, cssH, base } = this.mapMetrics(canvas)
    if (g.mode === 'pan' && this.mapPointers.size === 1) {
      const dx = e.clientX - rect.left - g.startMidX
      const dy = e.clientY - rect.top - g.startMidY
      if (Math.hypot(dx, dy) > 4) g.moved = true
      this.applyMapCam({
        zoom: g.startZoom,
        cx: g.startCx - dx / g.startScale,
        cz: g.startCz - dy / g.startScale,
      }, canvas)
    } else if (g.mode === 'pinch' && this.mapPointers.size >= 2) {
      const pts = [...this.mapPointers.values()].slice(0, 2)
      const mx = (pts[0].x + pts[1].x) / 2 - rect.left
      const my = (pts[0].y + pts[1].y) / 2 - rect.top
      const dist = Math.max(1, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y))
      const zoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, g.startZoom * (dist / g.startDist)))
      const newScale = base * zoom
      this.applyMapCam({
        zoom,
        cx: g.anchorX - (mx - cssW / 2) / newScale,
        cz: g.anchorZ - (my - cssH / 2) / newScale,
      }, canvas)
    }
  }

  private onMapPointerUp = (e: PointerEvent) => {
    if (!this.mapPointers.has(e.pointerId)) return
    const canvas = e.currentTarget as HTMLCanvasElement
    this.mapPointers.delete(e.pointerId)
    try { canvas.releasePointerCapture(e.pointerId) } catch { /* already released */ }
    const g = this.mapGesture
    if (this.mapPointers.size === 0) {
      canvas.classList.remove('dragging')
      // A tap / click that did not pan: set the GPS destination there.
      if (g && e.type === 'pointerup' && !g.moved) {
        const now = performance.now()
        const isDoubleTap = g.pointerType === 'touch' && now - this.mapLastTap.t < 360 &&
          Math.hypot(e.clientX - this.mapLastTap.x, e.clientY - this.mapLastTap.y) < 36
        if (isDoubleTap) {
          this.mapLastTap.t = 0
          this.zoomBy(1.9, e.clientX, e.clientY, canvas)
        } else {
          if (g.pointerType === 'touch') this.mapLastTap = { t: now, x: e.clientX, y: e.clientY }
          this.setWaypointAt(canvas, e.clientX, e.clientY)
        }
      }
      this.mapGesture = null
    } else if (this.mapPointers.size === 1) {
      const p = [...this.mapPointers.values()][0]
      this.beginMapPan(canvas, p.x, p.y, true, 'touch', 0)
    }
  }

  /** Convert a click on the map canvas to a world point and set the GPS there. */
  private setWaypointAt(canvas: HTMLCanvasElement, clientX: number, clientY: number) {
    const rect = canvas.getBoundingClientRect()
    const { cssW, cssH, scale } = this.mapMetrics(canvas)
    const wx = this.mapCam.cx + (clientX - rect.left - cssW / 2) / scale
    const wz = this.mapCam.cz + (clientY - rect.top - cssH / 2) / scale
    this.opts.onWaypoint(wx, wz)
    this.requestMapDraw()
  }

  private onMapWheel = (e: WheelEvent) => {
    const canvas = e.currentTarget as HTMLCanvasElement
    e.preventDefault()
    const delta = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaY
    const factor = Math.exp(-delta * (e.ctrlKey ? 0.008 : 0.0014))
    this.zoomBy(factor, e.clientX, e.clientY, canvas)
  }

  private onMapDblClick = (e: MouseEvent) => {
    e.preventDefault()
    const canvas = e.currentTarget as HTMLCanvasElement
    this.zoomBy(e.shiftKey ? 1 / 1.9 : 1.9, e.clientX, e.clientY, canvas)
  }

  private detailHead(title: string, kicker?: string) {
    const h = el('div', 'pdetail-head')
    if (kicker) h.appendChild(el('span', 'pdetail-kicker', kicker))
    h.appendChild(el('h2', 'pdetail-title', title))
    return h
  }
  private detailRow(label: string, value: string, accent = false) {
    const r = el('div', 'drow')
    r.appendChild(el('span', 'dlabel', label))
    r.appendChild(el('span', `dval${accent ? ' accent' : ''}`, value))
    return r
  }
  private detailText(text: string) {
    return el('p', 'dtext', text)
  }
  private detailList(rows: Array<[string, string]>, accentLast = false) {
    const box = el('div', 'dlist')
    rows.forEach(([k, v], i) => {
      box.appendChild(this.detailRow(k, v, accentLast && i === rows.length - 1))
    })
    return box
  }

  private detailFor(tab: PauseTab, rowId: string, f: PauseFrame): HTMLElement {
    const wrap = el('div', 'pdetail')

    if (tab === 'map') {
      wrap.classList.add('pdetail-map')
      const mapWrap = el('div', 'pmap-wrap')
      const canvas = el('canvas', 'pause-map')
      canvas.setAttribute('aria-label', 'World map — drag to pan, scroll or pinch to zoom')
      mapWrap.appendChild(canvas)
      const badges = el('div', 'pmap-badges')
      const b1 = el('span', 'pmap-badge')
      append(b1, el('b', '', 'Zone'), ' ', f.zone)
      const b2 = el('span', 'pmap-badge')
      append(b2, el('b', '', 'Position'), ' ', `${f.x.toFixed(1)}, ${f.z.toFixed(1)}`)
      const b3 = el('span', 'pmap-badge pmap-zoom')
      b3.textContent = `${this.mapCam.zoom < 10 ? this.mapCam.zoom.toFixed(1) : Math.round(this.mapCam.zoom)}×`
      const b4 = el('span', 'pmap-badge pmap-dest')
      b4.hidden = true
      append(badges, b1, b2, b3, b4)
      mapWrap.appendChild(badges)
      const ctrls = el('div', 'pmap-ctrls')
      const mapBtn = (action: string, glyph: string, label: string) => {
        const b = el('button', 'pmap-btn', glyph)
        b.type = 'button'
        b.dataset.mapAction = action
        b.setAttribute('aria-label', label)
        b.title = label
        return b
      }
      append(ctrls,
        mapBtn('in', '+', 'Zoom in'),
        mapBtn('out', '−', 'Zoom out'),
        mapBtn('me', '⌖', 'Centre on me'),
        mapBtn('reset', '⤢', 'Show whole city'),
        mapBtn('clear', '✕', 'Clear the GPS destination'),
      )
      mapWrap.appendChild(ctrls)
      const tip = el('div', 'pmap-tip', this.opts.isTouch
        ? 'Drag to pan · pinch / double-tap to zoom · tap to set a destination'
        : 'Drag to pan · scroll or + / − to zoom · click to set a destination')
      mapWrap.appendChild(tip)
      wrap.appendChild(mapWrap)
      this.bindMapCanvas(canvas)
      return wrap
    }

    if (tab === 'brief') {
      if (rowId === 'controls') {
        append(wrap, this.detailHead('Controls'))
        append(wrap,
          this.detailList([
            ['Move', 'W A S D / Arrows · left stick · joystick'],
            ['Run', 'Hold Shift · RT · RUN'],
            ['Jump / Mantle', 'Space · A · JUMP (hold near a ledge)'],
            ['Camera', 'Click the view to lock mouse · move mouse · drag on touch · right stick'],
            ['Zoom', 'Mouse wheel'],
            ['Car', 'F / pad Y / touch IN to get in or out —— W A S D drives'],
            ['Horn', 'H · pad X / Square · touch HORN (while driving)'],
            ['Pause menu', 'Esc · Menu button · Start on gamepad'],
            ['Settings', 'Graphics quality & camera sensitivity (in this menu)'],
          ]),
          this.detailText('On touch devices the left stick moves, RUN and JUMP sit on the right, and dragging anywhere on the view looks around. Jump is also used to grab and climb ledges when held.'),
        )
      } else if (rowId === 'host') {
        append(wrap, this.detailHead('Hosting & Joining'))
        append(wrap,
          this.detailText(f.mode === 'solo'
            ? 'Multiplayer is optional and peer-to-peer: one player hosts, the rest join with a code. There is no server and no bill.'
            : 'Rooms are peer-to-peer: the host runs the simulation and broadcasts snapshots to everyone. There is no server and no bill — and no host migration.'),
          this.detailList(f.mode === 'solo'
            ? [
                ['Mode', modeLabel(f.mode)],
                ['Players', String(f.players.length)],
              ]
            : [
                ['Mode', modeLabel(f.mode)],
                ...(f.code ? [['Room code', f.code] as [string, string]] : []),
                ['Host', f.mode === 'host' ? 'You' : 'A friend (remote)'],
                ['Players', String(f.players.length)],
                ['If the host leaves', 'The room ends for everyone'],
              ]),
          this.detailText(f.mode === 'solo'
            ? 'You are in Sandbox Mode — no host, no code. Multiplayer is optional: Host Game from the main menu when you want friends along.'
            : 'Share the room code so friends can join. Keep this tab open while paused — the room stays connected.'),
        )
      } else {
        append(wrap, this.detailHead('Free Roam'))
        append(wrap,
          this.detailText(f.mode === 'solo'
            ? 'No timers, no fail states. Explore Baghdad — start at Tahrir Square, walk Rusafa’s old lanes, cross the Tigris bridges to Karkh and Kadhimiya, or head out to Karrada, Sadr City and the airport. Grab a car and take the ring road.'
            : 'No timers, no fail states. Explore Baghdad — start at Tahrir Square, walk Rusafa’s old lanes, cross the Tigris bridges to Karkh and Kadhimiya, or head out to Karrada, Sadr City and the airport. Bring friends along and make your own fun.'),
          this.detailList([
            ['Objective', 'Explore Baghdad'],
            ['Session', modeLabel(f.mode)],
            ['Current zone', f.zone],
            ['Players in city', String(f.players.length)],
          ]),
          this.detailText('Tip: press Esc any time to return here. Pointer Lock keeps the mouse captured while you play; click the view if the cursor comes back.'),
        )
      }
      return wrap
    }

    if (tab === 'stats') {
      const st = f.stats
      if (rowId === 'exploration') {
        append(wrap, this.detailHead('Exploration'))
        append(wrap, this.detailList([
          ['Current zone', f.zone],
          ['Position', `X ${f.x.toFixed(1)} · Z ${f.z.toFixed(1)}`],
          ['Distance travelled', fmtDistance(st.distance)],
          ['Top speed', `${st.topKmh.toFixed(1)} km/h`],
        ]))
      } else if (rowId === 'session') {
        append(wrap, this.detailHead('Session'))
        append(wrap, this.detailList([
          ['Mode', modeLabel(f.mode)],
          ...(f.mode === 'solo' ? [] : [['Players in city', String(f.players.length)], ['Room code', f.code || '—']] as Array<[string, string]>),
          ['Graphics', QUALITY_LABEL[f.quality]],
          ['Network', f.mode === 'solo' ? 'Local' : 'P2P WebRTC (host-authoritative)'],
        ]))
      } else {
        append(wrap, this.detailHead('General'))
        append(wrap, this.detailList([
          ['Time played', fmtClock(st.time)],
          ['Distance travelled', fmtDistance(st.distance)],
          ['Current speed', `${st.kmh.toFixed(0)} km/h`],
          ['Top speed', `${st.topKmh.toFixed(1)} km/h`],
          ['Players in city', String(f.players.length)],
        ]))
      }
      return wrap
    }

    if (tab === 'settings') {
      append(wrap, this.detailHead('Settings'))
      const mk = (id: 'quality' | 'sensitivity', label: string, value: string, sub: string) => {
        const r = el('div', `pset-row${rowId === id ? ' selected' : ''}`)
        const text = el('div', 'pset-text')
        append(text, el('div', 'pset-label', label), el('div', 'pset-sub', sub))
        const ctrl = el('div', 'pset-ctrl')
        const minus = el('button', 'pset-btn', '◀')
        minus.type = 'button'
        minus.dataset.adjust = `${id}:-1`
        minus.dataset.row = id
        minus.setAttribute('aria-label', `Decrease ${label}`)
        const plus = el('button', 'pset-btn', '▶')
        plus.type = 'button'
        plus.dataset.adjust = `${id}:1`
        plus.dataset.row = id
        plus.setAttribute('aria-label', `Increase ${label}`)
        append(ctrl, minus, el('span', 'pset-val', value), plus)
        append(r, text, ctrl)
        return r
      }
      append(wrap,
        mk('quality', 'Graphics Quality', QUALITY_LABEL[f.quality],
          'High: sharp + real shadows · Balanced: good on most phones · Performance: light, saves battery'),
        mk('sensitivity', 'Camera Sensitivity', `${f.sensitivity.toFixed(1)}×`,
          'Mouse look and right-stick speed · 0.5× – 2.0×'),
        this.detailText('Changes apply instantly and save on this device.'),
      )
      return wrap
    }

    if (tab === 'game') {
      const defs: Record<string, { title: string; desc: string; info: Array<[string, string]> }> = {
        resume: {
          title: 'Resume Game',
          desc: 'Return to the streets. On desktop the mouse is captured again on your next click.',
          info: [['Session', modeLabel(f.mode)], ['Zone', f.zone]],
        },
        respawn: {
          title: 'Respawn',
          desc: 'Teleports you back to the orange spawn pad at Tahrir Plaza and resets your momentum and camera.',
          info: [['Destination', 'Tahrir Plaza (0, 6)']],
        },
        camera: {
          title: 'Reset Camera',
          desc: 'Snaps the orbit camera behind your character at the default distance and pitch.',
          info: [['Returns to', `${f.zone}`]],
        },
        exit: {
          title: 'Exit to Main Menu',
          desc: f.mode === 'host'
            ? 'Leaves this session and returns to the main menu. As host, the room closes for everyone in it.'
            : f.mode === 'join'
              ? 'Leaves the room and returns to the main menu.'
              : 'Ends this Sandbox Mode session and returns to the main menu.',
          info: [['Ends session', modeLabel(f.mode)]],
        },
      }
      const d = defs[rowId] ?? defs.resume
      append(wrap, this.detailHead(d.title), this.detailText(d.desc), this.detailList(d.info))
      append(wrap, el('p', 'dafter', this.opts.isTouch ? 'Tap the selected row again to choose.' : 'Press Enter / A to choose.'))
      return wrap
    }

    // room
    if (f.mode === 'solo') {
      append(wrap, this.detailHead(rowId === 'players' ? 'Players' : rowId === 'connection' ? 'Connection' : 'Sandbox Mode'))
      if (rowId === 'players') {
        wrap.appendChild(this.playerList(f))
      } else if (rowId === 'connection') {
        append(wrap, this.detailList([['Network', 'Local (single device)'], ['Mode', 'Sandbox Mode']]))
      } else {
        append(wrap,
          this.detailText('Sandbox Mode: the full map, every car and the whole toolkit, offline on this device. Make your own objectives.'),
        )
      }
      return wrap
    }
    if (rowId === 'copy') {
      append(wrap, this.detailHead('Room Code'))
      append(wrap, el('div', 'dcode', f.code || '————'))
      append(wrap,
        this.detailText('Share this code with friends — they pick Join Game in the main menu and enter it. You stay in-game as the host.'),
        el('p', 'dafter', this.opts.isTouch ? 'Tap the selected row again to copy.' : 'Press Enter / A to copy.'),
      )
    } else if (rowId === 'players') {
      append(wrap, this.detailHead('Players'))
      wrap.appendChild(this.playerList(f))
    } else if (rowId === 'connection') {
      append(wrap, this.detailHead('Connection'))
      append(wrap,
        this.detailList([
          ['Mode', modeLabel(f.mode)],
          ['Host', f.mode === 'host' ? 'You' : 'A friend (remote)'],
          ['Room code', f.code || '—'],
          ['Network', 'P2P WebRTC (host-authoritative)'],
        ]),
        this.detailText('The room stays connected while this menu is open. If the host leaves, the room ends for everyone.'),
      )
    } else {
      append(wrap, this.detailHead('Room'), this.detailList([
        ['Players', String(f.players.length)],
        ['Mode', modeLabel(f.mode)],
      ]))
    }
    return wrap
  }

  private playerList(f: PauseFrame) {
    const list = el('div', 'dplayers')
    for (const p of f.players) {
      const row = el('div', 'dplayer')
      const dot = el('span', 'dplayer-dot')
      dot.style.background = hex(p.color)
      append(row, dot, el('span', 'dplayer-name', p.name))
      if (p.me) row.appendChild(el('span', 'dplayer-tag', 'You'))
      list.appendChild(row)
    }
    return list
  }

  // --- Interaction ---------------------------------------------------------
  private onClick = (e: MouseEvent) => {
    if (!this.visible) return
    const t = e.target as HTMLElement | null
    if (!t) return
    // Only the section tab buttons carry data-tab; .pause-body also has a
    // data-tab attribute for CSS, so scope to .ptab so row/detail clicks work.
    const tabBtn = t.closest<HTMLElement>('.ptab[data-tab]')
    if (tabBtn?.dataset.tab) { this.setTab(tabBtn.dataset.tab as PauseTab); return }
    const arrow = t.closest<HTMLElement>('[data-tab-arrow]')
    if (arrow) { this.switchTab(Number(arrow.dataset.tabArrow) >= 0 ? 1 : -1); return }
    const mapBtn = t.closest<HTMLElement>('[data-map-action]')
    if (mapBtn?.dataset.mapAction) { this.mapAction(mapBtn.dataset.mapAction); return }
    const adjust = t.closest<HTMLElement>('[data-adjust]')
    if (adjust) {
      const [kind, delta] = (adjust.dataset.adjust ?? '').split(':')
      this.selected.settings = kind === 'quality' ? 0 : 1
      this.adjustSetting(kind, Number(delta))
      return
    }
    const action = t.closest<HTMLElement>('[data-action="resume"]')
    if (action) { this.opts.onResume(); return }
    const rowBtn = t.closest<HTMLElement>('[data-row]')
    if (rowBtn?.dataset.row) {
      const id = rowBtn.dataset.row
      const i = this.rows.findIndex((r) => r.id === id)
      if (i < 0) return
      if (this.selected[this.tab] !== i) {
        this.selected[this.tab] = i
        this.render()
      } else {
        this.activateSelected()
      }
    }
  }

  private onKey = (e: KeyboardEvent) => {
    if (!this.visible) return
    let handled = true
    const onMap = this.tab === 'map'
    switch (e.code) {
      case 'ArrowUp': if (onMap) this.panViewPixels(0, -90); else this.moveRow(-1); break
      case 'ArrowDown': if (onMap) this.panViewPixels(0, 90); else this.moveRow(1); break
      case 'ArrowLeft': if (onMap) this.panViewPixels(-90, 0); else this.navHorizontal(-1); break
      case 'ArrowRight': if (onMap) this.panViewPixels(90, 0); else this.navHorizontal(1); break
      case 'Equal':
      case 'NumpadAdd':
        if (onMap && !e.ctrlKey && !e.metaKey) this.zoomBy(1.3)
        else handled = false
        break
      case 'Minus':
      case 'NumpadSubtract':
        if (onMap && !e.ctrlKey && !e.metaKey) this.zoomBy(1 / 1.3)
        else handled = false
        break
      case 'KeyC': if (onMap) this.centerOnPlayer(); else handled = false; break
      case 'KeyR':
      case 'Home':
        if (onMap) this.resetMapView(); else handled = false
        break
      case 'KeyQ': this.switchTab(-1); break
      case 'KeyE': this.switchTab(1); break
      case 'Tab': this.switchTab(e.shiftKey ? -1 : 1); break
      case 'Enter':
      case 'NumpadEnter':
      case 'Space': this.activateSelected(); break
      default: handled = false
    }
    if (handled) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  private onResize = () => {
    if (!this.visible || this.tab !== 'map') return
    const cv = this.mapCanvas()
    if (cv) this.mapCam = clampMapCamera(this.mapCam, cv.clientWidth, cv.clientHeight, this.opts.map.half)
    this.requestMapDraw()
  }

  private setTab(tab: PauseTab) {
    if (this.tab === tab) return
    this.tab = tab
    this.render()
  }

  private switchTab(dir: number) {
    const i = TABS.findIndex((t) => t.id === this.tab)
    const n = (i + dir + TABS.length) % TABS.length
    this.tab = TABS[n].id
    this.render()
  }

  private moveRow(dir: number) {
    if (!this.rows.length) return
    const cur = this.selected[this.tab]
    this.selected[this.tab] = (cur + dir + this.rows.length) % this.rows.length
    this.render()
  }

  private navHorizontal(dir: number) {
    if (this.tab === 'settings') {
      const id = this.rowIdAt('settings', this.selected.settings)
      this.adjustSetting(id, dir)
    } else {
      this.switchTab(dir)
    }
  }

  private adjustSetting(kind: string, dir: number) {
    const f = this.frame ?? this.opts.getFrame()
    if (kind === 'quality') {
      const i = QUALITIES.indexOf(f.quality)
      const n = Math.max(0, Math.min(QUALITIES.length - 1, i + dir))
      if (n !== i) this.opts.onQuality(QUALITIES[n])
    } else if (kind === 'sensitivity') {
      const v = Math.round((f.sensitivity + dir * 0.1) * 10) / 10
      const c = Math.max(0.5, Math.min(2, v))
      if (Math.abs(c - f.sensitivity) > 1e-6) this.opts.onSensitivity(c)
    }
    this.render()
  }

  private activateSelected() {
    const f = this.frame ?? this.opts.getFrame()
    const id = this.rowIdAt(this.tab, this.selected[this.tab])
    if (this.tab === 'map') {
      this.centerOnPlayer()
    } else if (this.tab === 'game') {
      if (id === 'resume') this.opts.onResume()
      else if (id === 'respawn') { this.opts.onRespawn(); this.opts.onResume() }
      else if (id === 'camera') { this.opts.onResetCamera(); this.opts.onResume() }
      else if (id === 'exit') this.opts.onExit()
    } else if (this.tab === 'settings') {
      this.adjustSetting(id, 1)
    } else if (this.tab === 'room') {
      if (id === 'copy' && f.code) {
        copyText(f.code, () => this.showNote('Room code copied'))
      }
    }
  }

  private showNote(text: string) {
    this.noteEl.textContent = text
    this.noteEl.classList.add('show')
    if (this.noteTimer) window.clearTimeout(this.noteTimer)
    this.noteTimer = window.setTimeout(() => this.clearNote(), 1800)
  }
  private clearNote() {
    if (this.noteTimer) { window.clearTimeout(this.noteTimer); this.noteTimer = 0 }
    this.noteEl.classList.remove('show')
  }

  // --- Gamepad navigation (D-pad, A/B, LB/RB) -------------------------------
  private startPad() {
    this.padPrev = []
    if (this.padRaf) return
    let primed = false
    let lastT = performance.now()
    const loop = () => {
      if (!this.visible) { this.padRaf = 0; return }
      this.padRaf = requestAnimationFrame(loop)
      const now = performance.now()
      const dt = Math.min(0.05, Math.max(0, (now - lastT) / 1000))
      lastT = now
      const pads = navigator.getGamepads?.()
      if (!pads) return
      let gp: Gamepad | null = null
      for (const p of pads) if (p) { gp = p; break }
      if (!gp) { this.padPrev = []; primed = false; return }
      const btns = gp.buttons
      const next: boolean[] = []
      for (let i = 0; i < Math.max(btns.length, 16); i++) next.push(!!btns[i]?.pressed)
      if (!primed) {
        // Record buttons that were already held when the menu opened (e.g.
        // the Start press that paused the game) so they don't count as edges.
        this.padPrev = next
        primed = true
        return
      }
      const edge = (i: number) => !!btns[i]?.pressed && !this.padPrev[i]
      if (edge(9) || edge(8)) this.opts.onResume()
      else if (this.tab === 'map') {
        // Map tab: D-pad / left stick pan, right stick X zooms, Y recentres,
        // A centres on the player, LB/RB switch tabs, B resumes.
        const lx = (edge(15) ? 1 : 0) - (edge(14) ? 1 : 0)
        const ly = (edge(13) ? 1 : 0) - (edge(12) ? 1 : 0)
        const dx = lx || ((btns[15]?.pressed ? 1 : 0) - (btns[14]?.pressed ? 1 : 0))
        const dy = ly || ((btns[13]?.pressed ? 1 : 0) - (btns[12]?.pressed ? 1 : 0))
        const ax = Math.abs(gp.axes[0] ?? 0) > 0.22 ? gp.axes[0] : 0
        const ay = Math.abs(gp.axes[1] ?? 0) > 0.22 ? gp.axes[1] : 0
        const vx = dx || ax
        const vy = dy || ay
        if (vx || vy) this.panViewPixels(vx * 560 * dt, vy * 560 * dt)
        const rz = Math.abs(gp.axes[2] ?? 0) > 0.15 ? gp.axes[2] : 0
        if (rz) this.zoomBy(Math.exp(rz * 1.9 * dt))
        const ry = Math.abs(gp.axes[3] ?? 0) > 0.22 ? gp.axes[3] : 0
        if (ry) this.panViewPixels(0, ry * 420 * dt)
        if (edge(0)) this.centerOnPlayer()
        if (edge(3)) this.resetMapView()
        if (edge(1)) this.opts.onResume()
        if (edge(4)) this.switchTab(-1)
        if (edge(5)) this.switchTab(1)
      } else {
        if (edge(12)) this.moveRow(-1)
        if (edge(13)) this.moveRow(1)
        if (edge(14)) this.navHorizontal(-1)
        if (edge(15)) this.navHorizontal(1)
        if (edge(0)) this.activateSelected()
        if (edge(1)) this.opts.onResume()
        if (edge(4)) this.switchTab(-1)
        if (edge(5)) this.switchTab(1)
      }
      this.padPrev = next
    }
    this.padRaf = requestAnimationFrame(loop)
  }
  private stopPad() {
    if (this.padRaf) { cancelAnimationFrame(this.padRaf); this.padRaf = 0 }
    this.padPrev = []
  }
}
