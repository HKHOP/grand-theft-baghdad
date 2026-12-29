import musicUrl from './assets/music.mp3'

/**
 * Main-menu music.
 *
 * - Starts when the intro video finishes (the logo sequence + the main menu
 *   play over it) or when the intro is skipped — never over the video itself.
 * - Plays ONLY in the main menu: fades out as soon as the player picks
 *   Play/Host/Join, and starts again when they return to the menu.
 * - Loops while in the menu. Volume + on/off come from the menu settings.
 *   Dependency-free: never reaches the game chunk.
 *
 * iOS note: Safari makes `HTMLAudioElement.volume` READ-ONLY (it always reads
 * back 1). The fade therefore keeps its own level in JS and only *writes* the
 * volume — reading it back made the old fade loop believe it never got to 0,
 * so the track was never paused and the menu music kept playing in-game.
 */

const FADE_IN_MS = 1400
const FADE_OUT_MS = 450

let audio: HTMLAudioElement | null = null
let raf = 0
let lastTime = 0
let menuActive = false // true while the menu wants music
let enabled = true // user setting: menu music on/off
let level = 0.5 // user setting: target volume (0..1)
let retryArmed = false
/** Our own copy of the current fade level (the element's may be read-only). */
let cur = 0
/** True when the element actually honours `volume = x` (false on iOS). */
let volumeWorks = true
/** Safety timer: guarantees the track is paused after leaving the menu. */
let hardStop = 0

function ensureAudio(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio(musicUrl)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0
  }
  return audio
}

/** Write a volume level if the platform allows it; remember whether it does. */
function applyVolume(a: HTMLAudioElement, v: number) {
  const want = Math.max(0, Math.min(1, v))
  if (!volumeWorks) return
  a.volume = want
  if (Math.abs(a.volume - want) > 0.05) volumeWorks = false // iOS: stays 1
}

/** Volume fade driven by rAF; pauses + rewinds once fully faded out. */
function tick(now: number) {
  raf = 0
  const a = audio
  if (!a) return
  const target = menuActive && enabled ? level : 0
  if (target > 0 && a.paused) {
    // Playback was refused / not started: stay silent until it really plays.
    cur = 0
    applyVolume(a, 0)
    lastTime = 0
    return
  }
  const dt = lastTime ? Math.min(100, now - lastTime) : 16
  lastTime = now
  // The fade runs on OUR level; on iOS it cannot be heard (volume is fixed)
  // but it still completes, so the pause below always happens.
  const rate = target > cur ? Math.max(level, 0.05) / FADE_IN_MS : 0.5 / FADE_OUT_MS
  const step = rate * dt
  cur = cur < target ? Math.min(target, cur + step) : Math.max(target, cur - step)
  applyVolume(a, cur)
  if (Math.abs(cur - target) > 1e-4) {
    raf = requestAnimationFrame(tick)
    return
  }
  cur = target
  applyVolume(a, target)
  lastTime = 0
  if (target === 0) {
    a.pause()
    try { a.currentTime = 0 } catch { /* ignore */ }
  }
}

function kick() {
  if (raf) return
  lastTime = 0
  raf = requestAnimationFrame(tick)
}

/** Autoplay refused (e.g. Safari wants a fresh gesture): retry on the next interaction. */
function armRetry() {
  if (retryArmed) return
  retryArmed = true
  const retry = () => {
    window.removeEventListener('pointerdown', retry, true)
    window.removeEventListener('keydown', retry, true)
    window.removeEventListener('touchstart', retry, true)
    retryArmed = false
    if (menuActive && enabled) startMenuMusic()
  }
  window.addEventListener('pointerdown', retry, true)
  window.addEventListener('keydown', retry, true)
  window.addEventListener('touchstart', retry, true)
}

/** Start / resume playback if the menu currently wants music. */
function ensurePlaying() {
  if (!menuActive || !enabled) return
  const a = ensureAudio()
  if (level <= 0) {
    kick()
    return
  }
  if (a.paused) {
    try { a.currentTime = 0 } catch { /* ignore */ }
    const p = a.play()
    if (p && typeof p.catch === 'function') {
      p.catch(() => { if (menuActive && enabled) armRetry() })
    }
  }
  kick()
}

/** Hard stop (used when the fade timer might be throttled, e.g. iOS Safari). */
function silence() {
  const a = audio
  if (!a) return
  cur = 0
  applyVolume(a, 0)
  if (!a.paused) {
    a.pause()
    try { a.currentTime = 0 } catch { /* ignore */ }
  }
}

/**
 * Start loading the track early (called when the intro video starts playing)
 * so the first note is ready the moment the video ends.
 */
export function preloadMenuMusic(): void {
  if (audio) return
  try { ensureAudio().load() } catch { /* ignore */ }
}

/** Start (or resume) the menu music: loops, fades in, never restarts if already playing. */
export function startMenuMusic(): void {
  menuActive = true
  if (hardStop) { window.clearTimeout(hardStop); hardStop = 0 }
  ensurePlaying()
}

/** Leaving the menu (loading a game / in-game): fade out, then pause + rewind. */
export function stopMenuMusic(): void {
  menuActive = false
  if (!audio) return
  kick()
  // Safety net: the fade is driven by rAF, which a mobile browser can throttle
  // while the game loads — make sure the track is silent no matter what.
  if (hardStop) window.clearTimeout(hardStop)
  hardStop = window.setTimeout(() => {
    hardStop = 0
    if (!menuActive) silence()
  }, FADE_OUT_MS + 250)
}

/** Menu settings: music on/off. Applies immediately while in the menu. */
export function setMenuMusicEnabled(on: boolean): void {
  if (enabled === on) return
  enabled = on
  if (enabled) ensurePlaying()
  else if (audio) kick()
}

/** Menu settings: target volume 0..1. Applies immediately while in the menu. */
export function setMenuMusicVolume(volume: number): void {
  const v = Math.max(0, Math.min(1, volume))
  if (Math.abs(v - level) < 1e-6) return
  level = v
  if (menuActive && enabled) ensurePlaying()
}
