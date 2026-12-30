import ambienceUrl from '../assets/ambiance-desert-1.mp3'
import { STEP_BANKS, type Surface } from './stepBanks'
import { sharedAudioContext } from './audioContext'

/**
 * Game audio: one looping ambience bed + one-shot footsteps.
 *
 * WebAudio rather than <audio> elements, because a footstep is a *slice* of a
 * longer recording: `start(when, offset, duration)` plays exactly one step and
 * stops by itself at the end of the slice, so nothing keeps running after the
 * player stands still. Buffers are decoded once and reused; the context is
 * created on the Play gesture (browsers only allow audio to start from a
 * user action) and closed on dispose, so exiting to the menu leaves nothing
 * playing.
 *
 * Everything is spatial: the listener follows the game camera every frame and
 * each footstep gets its own HRTF panner at the foot that made it, so steps
 * sit in the world instead of in your head. The mono step recordings are what
 * makes that work (a panner can only place a mono source in space); the city
 * ambience is a stereo bed played straight to the output.
 */

// The recordings themselves are mastered very quietly (ambiance peaks at
// -22.5 dBFS, the sand steps at -17.6), so the layers are lifted here instead
// of rewriting the assets. Measured with ffmpeg volumedetect.
const AMBIENCE_LEVEL = 9 // ~+19 dB: brings the bed up to a comfortable level
const STEP_LEVEL = 1.15 // footsteps, before the per-surface match gain
const PAUSE_DUCK = 0.12 // how far the ambience drops while paused
const FADE_S = 1.4 // ambience fade-in / fade-out

// Footstep falloff in the world: full volume under ~2 m, inaudible past ~45 m.
const STEP_REF_DISTANCE = 2
const STEP_MAX_DISTANCE = 45
const STEP_ROLLOFF = 1.5

export interface Sfx {
  /** Create/resume the audio graph. Call from the Play gesture. */
  start: () => void
  setPaused: (paused: boolean) => void
  /** Move the listener to the camera (position + look direction + up). */
  setListener: (
    px: number, py: number, pz: number,
    fx: number, fy: number, fz: number,
    ux: number, uy: number, uz: number,
  ) => void
  /** One footstep from the surface's bank, placed at the foot in world space. */
  footstep: (surface: Surface, speed: number, x: number, y: number, z: number) => void
  dispose: () => void
}

/** User's saved audio level (the menu slider), 0…1. */
function userVolume(): number {
  const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('gtb-music-volume') : null
  const v = raw == null ? 0.5 : Number(raw)
  return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.5
}

export function createSfx(): Sfx {
  let ctx: AudioContext | null = null
  let master: GainNode | null = null
  let ambGain: GainNode | null = null
  let ambSource: AudioBufferSourceNode | null = null
  let ambienceWanted = true
  let paused = false
  let disposed = false
  const buffers = new Map<string, AudioBuffer>()
  const pending = new Map<string, Promise<AudioBuffer | null>>()

  /** Resume after an interruption (iOS suspends the context on focus loss). */
  const retryResume = () => {
    if (ctx && ctx.state === 'suspended') void ctx.resume().catch(() => { /* needs a gesture */ })
  }

  function ensureContext(): AudioContext | null {
    if (disposed) return null
    if (ctx) return ctx
    const c = sharedAudioContext()
    if (!c) return null
    ctx = c
    master = ctx.createGain()
    master.gain.value = userVolume()
    // Safety limiter: the ambience/step gains above are large, this keeps
    // stacked sources (steps + bed) from clipping the output.
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -10
    limiter.knee.value = 12
    limiter.ratio.value = 6
    limiter.attack.value = 0.003
    limiter.release.value = 0.22
    master.connect(limiter).connect(ctx.destination)
    // Any later gesture retries a suspended context (iOS interruptions).
    for (const ev of ['pointerdown', 'keydown', 'touchstart']) {
      window.addEventListener(ev, retryResume, { passive: true })
    }
    document.addEventListener('visibilitychange', retryResume)
    const l = ctx.listener
    // Old (pre-3D) listener API: default position is the origin facing -Z,
    // which is fine until the first setListener() call arrives.
    if (l.positionX) {
      l.positionX.value = 0
      l.positionY.value = 0
      l.positionZ.value = 0
      l.forwardX.value = 0
      l.forwardY.value = 0
      l.forwardZ.value = -1
      l.upX.value = 0
      l.upY.value = 1
      l.upZ.value = 0
    }
    return ctx
  }

  function loadBuffer(url: string): Promise<AudioBuffer | null> {
    const ctxNow = ensureContext()
    if (!ctxNow) return Promise.resolve(null)
    const cached = buffers.get(url)
    if (cached) return Promise.resolve(cached)
    const inFlight = pending.get(url)
    if (inFlight) return inFlight
    const job = fetch(url)
      .then((r) => r.arrayBuffer())
      .then((ab) => ctxNow.decodeAudioData(ab))
      .then((buf) => {
        if (disposed) return null
        buffers.set(url, buf)
        return buf
      })
      .catch(() => null)
      .finally(() => pending.delete(url))
    pending.set(url, job)
    return job
  }

  function ambienceTarget(): number {
    if (!ambienceWanted || paused) return 0
    return AMBIENCE_LEVEL
  }

  function applyAmbienceGain() {
    const c = ctx
    const g = ambGain
    if (!c || !g) return
    const target = ambienceTarget()
    const now = c.currentTime
    g.gain.cancelScheduledValues(now)
    g.gain.setValueAtTime(Math.max(1e-4, g.gain.value), now)
    g.gain.linearRampToValueAtTime(Math.max(0, target), now + FADE_S)
  }

  async function startAmbience() {
    const c = ensureContext()
    if (!c || ambSource) return
    const buf = await loadBuffer(ambienceUrl)
    if (!buf || disposed || !master) return
    if (ambSource) return
    ambSource = c.createBufferSource()
    ambSource.buffer = buf
    ambSource.loop = true
    ambGain = c.createGain()
    ambGain.gain.value = 0
    ambSource.connect(ambGain).connect(master)
    ambSource.start()
    applyAmbienceGain()
  }

  return {
    start() {
      if (disposed) return
      const c = ensureContext()
      if (!c) return
      if (c.state === 'suspended') void c.resume().catch(() => { /* next gesture retries */ })
      void startAmbience()
      // Warm the footstep banks so the first step isn't silent.
      for (const bank of Object.values(STEP_BANKS)) void loadBuffer(bank.url)
    },

    setPaused(p: boolean) {
      if (paused === p) return
      paused = p
      applyAmbienceGain()
    },

    setListener(px, py, pz, fx, fy, fz, ux, uy, uz) {
      const c = ctx
      if (!c) return
      const l = c.listener
      const t = c.currentTime
      if (l.positionX) {
        l.positionX.setTargetAtTime(px, t, 0.02)
        l.positionY.setTargetAtTime(py, t, 0.02)
        l.positionZ.setTargetAtTime(pz, t, 0.02)
        l.forwardX.setTargetAtTime(fx, t, 0.02)
        l.forwardY.setTargetAtTime(fy, t, 0.02)
        l.forwardZ.setTargetAtTime(fz, t, 0.02)
        l.upX.setTargetAtTime(ux, t, 0.02)
        l.upY.setTargetAtTime(uy, t, 0.02)
        l.upZ.setTargetAtTime(uz, t, 0.02)
      } else {
        // Safari's older listener API: position + orientation matrix.
        l.setPosition(px, py, pz)
        l.setOrientation(fx, fy, fz, ux, uy, uz)
      }
    },

    footstep(surface: Surface, speed: number, x: number, y: number, z: number) {
      const c = ctx
      if (!c || disposed || paused || !master || c.state !== 'running') return
      const bank = STEP_BANKS[surface]
      if (!bank) return
      const buf = buffers.get(bank.url)
      if (!buf) return // still decoding: silence beats a wrong step
      const slot = bank.slots[(Math.random() * bank.slots.length) | 0]
      const [offset, dur] = slot
      const playable = Math.min(dur, buf.duration - offset)
      if (playable <= 0.02) return

      const src = c.createBufferSource()
      src.buffer = buf
      // Slight pitch scatter so repeated slices never sound machine-gunned.
      src.playbackRate.value = 0.94 + Math.random() * 0.12

      const g = c.createGain()
      const t = c.currentTime
      // Louder and shorter when running, softer when walking.
      const level = STEP_LEVEL * bank.gain
        * (0.45 + 0.55 * Math.min(1, Math.max(0, (speed - 0.8) / 5.5)))
      const release = Math.max(0.02, playable / src.playbackRate.value - 0.045)
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(level, t + 0.006)
      g.gain.setValueAtTime(level, t + release)
      g.gain.linearRampToValueAtTime(0, t + playable / src.playbackRate.value)

      // Put the step where the foot actually landed, relative to the camera.
      const panner = c.createPanner()
      panner.panningModel = 'HRTF'
      panner.distanceModel = 'inverse'
      panner.refDistance = STEP_REF_DISTANCE
      panner.maxDistance = STEP_MAX_DISTANCE
      panner.rolloffFactor = STEP_ROLLOFF
      if (panner.positionX) {
        panner.positionX.value = x
        panner.positionY.value = y
        panner.positionZ.value = z
      } else {
        panner.setPosition(x, y, z)
      }

      src.connect(g).connect(panner).connect(master)
      // Third argument stops the source at the end of this one step.
      src.start(t, offset, playable)
    },

    dispose() {
      if (disposed) return
      disposed = true
      try {
        ambSource?.stop()
      } catch {
        /* already stopped */
      }
      ambSource?.disconnect()
      ambGain?.disconnect()
      master?.disconnect()
      for (const ev of ['pointerdown', 'keydown', 'touchstart']) {
        window.removeEventListener(ev, retryResume)
      }
      document.removeEventListener('visibilitychange', retryResume)
      // The context itself is shared with the menu — leave it running.
      ctx = null
      master = null
      ambGain = null
      ambSource = null
      buffers.clear()
      pending.clear()
    },
  }
}
