/**
 * One shared AudioContext for the whole app.
 *
 * iOS Safari (and Chrome's autoplay policy) only let audio start from a real
 * user gesture. The game's audio graph is built long after the Play tap — the
 * lazy chunk import, the world build and the loading screen all happen in
 * between, so the gesture has expired by the time `createSfx().start()` runs
 * and the context stays suspended forever (silent game on iOS).
 *
 * So the MENU primes this one shared context synchronously inside the tap, and
 * the game reuses the already-running context later. Tiny + dependency-free:
 * it can live in the menu chunk without pulling anything else in.
 */

let ctx: AudioContext | null = null
let primed = false

/** iOS 17+: ask the audio session to behave like a game (plays through the
 *  silent switch instead of being muted by it). Harmless elsewhere. */
function demandPlaybackSession() {
  const nav = navigator as unknown as { audioSession?: { type: string } }
  try {
    if (nav.audioSession) nav.audioSession.type = 'playback'
  } catch {
    /* older Safari: no audioSession */
  }
}

export function sharedAudioContext(): AudioContext | null {
  if (ctx && ctx.state !== 'closed') return ctx
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext
    ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  try {
    ctx = new Ctor()
  } catch {
    ctx = null
  }
  return ctx
}

/** Resume the context. Call from a real user gesture (tap / click / key). */
export function unlockAudio(): void {
  demandPlaybackSession()
  const c = sharedAudioContext()
  if (!c) return
  if (c.state === 'suspended') void c.resume().catch(() => { /* needs a gesture */ })
  if (primed) return
  primed = true
  // iOS additionally wants a source started inside the gesture the first time.
  try {
    const src = c.createBufferSource()
    src.buffer = c.createBuffer(1, 1, c.sampleRate)
    src.connect(c.destination)
    src.start(0)
  } catch {
    /* nothing to do — resume() above is the main path */
  }
}

/** True while the context exists and is actually producing audio. */
export function audioRunning(): boolean {
  return !!ctx && ctx.state === 'running'
}
