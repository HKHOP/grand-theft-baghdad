import introUrl from './assets/intro.mp4'
import logoUrl from './assets/logo.png'

/**
 * Boot cutscene, shown once when the page opens:
 *
 *   video loads → "click to start" prompt → (a click/tap/key press gives the
 *   browser its audio-unlock gesture) → video plays in full →
 *   last frame freezes → fades to black → logo fades in on black →
 *   holds 1 s → logo fades out → black curtain fades away →
 *   menu entrance animations start.
 *
 * Skip: press/click/tap 5 times quickly (within SKIP_GAP_MS between presses) —
 * jumps straight to the menu with a fast fade.
 *
 * The DOM lives in index.html (`#intro`), presentation in menu.css. Both
 * assets are bundled menu assets — this module stays dependency-free and
 * never touches the game chunk (no Three.js / PeerJS in the entry).
 */

export interface IntroCallbacks {
  /** Black curtain is about to fade: show the menu underneath (art only, content masked). */
  reveal: () => void
  /** Curtain is gone: remove the menu's pre-hide mask and run the menu entrance. */
  done: () => void
  /** The video actually started playing (warm the menu music from here). */
  videoStart?: () => void
  /**
   * The video has finished (or the intro was skipped): start the menu music.
   * Fires the moment the video ends — before the logo sequence — and exactly once.
   */
  videoEnd?: () => void
}

// Sequence timings in ms (kept in sync with the transitions in menu.css).
const FREEZE_HOLD = 280 // last frame stays frozen before it starts fading
const FADE_TO_BLACK = 750 // frozen last frame fades into the black backdrop
const LOGO_FADE_IN = 800 // logo fades in over black
const LOGO_HOLD = 1000 // logo stays for one second
const LOGO_FADE_OUT = 800 // logo fades away
const CURTAIN_FADE = 800 // black curtain fades out, revealing the menu
const SKIP_FADE = 280 // quick fade when the player skips
const CANPLAY_FALLBACK = 2500 // start loading done after `canplay` if `canplaythrough` is late
const LOAD_FAILSAFE = 20000 // never sit on the loading bar forever
const SKIP_PRESSES = 5 // press this many times…
const SKIP_GAP_MS = 650 // …with no gap longer than this between presses
const PLAYBACK_RATE = 2 // play the cutscene at double speed

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))
const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
const START_KEYS = new Set(['Enter', 'NumpadEnter', 'Space', 'Escape'])

type Phase = 'loading' | 'waiting' | 'playing' | 'ending' | 'curtain' | 'done'

export function playIntro(cb: IntroCallbacks): void {
  const root = document.getElementById('intro')
  const video = document.getElementById('intro-video') as HTMLVideoElement | null
  const logo = document.getElementById('intro-logo') as HTMLImageElement | null
  const loading = document.getElementById('intro-loading')
  const loadFill = document.getElementById('intro-load-fill')
  const startBtn = document.getElementById('intro-start') as HTMLButtonElement | null
  const soundBtn = document.getElementById('intro-sound') as HTMLButtonElement | null

  if (!root || !video || !logo || !loading || !loadFill || !startBtn || !soundBtn) {
    // Markup missing: never trap the player behind a blank overlay.
    root?.remove()
    cb.videoEnd?.()
    cb.reveal()
    cb.done()
    return
  }

  let phase: Phase = 'loading'
  // Helpers (not direct comparisons) so TS doesn't keep stale control-flow
  // narrowing of `phase` across awaits and callbacks that mutate it.
  const finished = () => phase === 'done'
  const closed = () => phase === 'done' || phase === 'curtain'
  let videoStarted = false
  let videoOver = false
  const notifyVideoStart = () => {
    if (videoStarted) return
    videoStarted = true
    cb.videoStart?.()
  }
  // Fires once, the moment the video ends (before the logo appears) or on skip.
  const notifyVideoOver = () => {
    if (videoOver) return
    videoOver = true
    cb.videoEnd?.()
  }
  let ready = false
  let wantsPlay = false
  let session = 0
  let endLoadWait: (() => void) | null = null
  const cleanups: Array<() => void> = []
  const on = (target: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions) => {
    target.addEventListener(type, fn, opts)
    cleanups.push(() => target.removeEventListener(type, fn, opts))
  }

  // --- Gamepad presses (A / B / Start) feed the same press counter ---------
  let padRaf = 0
  let padPrev = [false, false, false]
  const PAD_BUTTONS = [0, 1, 9] as const
  const stopPad = () => {
    if (padRaf) cancelAnimationFrame(padRaf)
    padRaf = 0
  }
  const pollPad = () => {
    padRaf = 0
    if (closed()) return
    let gp: Gamepad | null | undefined
    try {
      const pads = navigator.getGamepads ? navigator.getGamepads() : null
      gp = pads ? Array.from(pads).find(Boolean) : null
    } catch { /* gamepad access can throw in blocked iframes */ }
    PAD_BUTTONS.forEach((b, i) => {
      const pressed = !!gp?.buttons[b]?.pressed
      if (pressed && !padPrev[i]) press()
      padPrev[i] = pressed
    })
    if (!closed()) padRaf = requestAnimationFrame(pollPad)
  }

  // --- Reset overlay to its opening state ----------------------------------
  video.src = introUrl
  video.load()
  video.defaultPlaybackRate = PLAYBACK_RATE
  video.playbackRate = PLAYBACK_RATE
  video.muted = true // muted until the click/tap unlocks sound
  video.hidden = false
  video.classList.remove('to-black')
  logo.src = logoUrl
  logo.classList.remove('in')
  root.hidden = false
  root.classList.remove('leaving', 'quick')
  loading.hidden = false
  loading.classList.remove('done')
  loadFill.style.width = '6%'
  startBtn.hidden = true
  soundBtn.hidden = true

  // --- Finishing / skipping ------------------------------------------------
  function finish() {
    if (finished()) return
    phase = 'done'
    stopPad()
    for (const off of cleanups) off()
    cleanups.length = 0
    endLoadWait?.()
    root!.hidden = true
    root!.classList.remove('leaving', 'quick')
    try {
      video!.pause()
      video!.removeAttribute('src')
      video!.load() // stop any remaining network/decode work
    } catch { /* ignore */ }
    cb.done()
  }

  /** No video available (error, unsupported codec, missing file): jump straight to the menu. */
  function skip() {
    if (closed()) return
    ++session
    if (endLoadWait) endLoadWait()
    notifyVideoOver()
    try { video!.pause() } catch { /* ignore */ }
    loading!.hidden = true
    startBtn!.hidden = true
    soundBtn!.hidden = true
    void revealCurtain(true, session)
  }

  /** Last step: reveal the menu under the curtain, fade the curtain out, start the menu entrance. */
  async function revealCurtain(fast: boolean, my: number) {
    if (closed() || my !== session) return
    phase = 'curtain'
    startBtn!.hidden = true
    soundBtn!.hidden = true
    cb.reveal()
    if (fast) root!.classList.add('quick')
    await nextFrame()
    if (finished() || my !== session) return
    root!.classList.add('leaving')
    await wait((fast ? SKIP_FADE : CURTAIN_FADE) + 30)
    if (finished() || my !== session) return
    finish()
  }

  // --- 5 quick presses = skip the whole intro -------------------------------
  let pressTimes: number[] = []
  function press() {
    if (closed()) return
    const now = performance.now()
    if (pressTimes.length && now - pressTimes[pressTimes.length - 1] > SKIP_GAP_MS) pressTimes = []
    pressTimes.push(now)
    if (pressTimes.length >= SKIP_PRESSES) {
      pressTimes = []
      skip()
      return
    }
    // First press while loading / waiting for the prompt starts the video.
    if (phase === 'loading' || phase === 'waiting') requestStart()
  }

  function requestStart() {
    if (closed() || phase === 'ending' || phase === 'playing') return
    wantsPlay = true
    if (phase === 'waiting') void startPlayback()
  }

  // --- Video ending: freeze last frame → black → logo in → 1 s → logo out → curtain ---
  async function ending() {
    if (phase !== 'playing') return
    const my = ++session
    phase = 'ending'
    notifyVideoOver() // video complete: menu music starts here, ahead of the logo
    startBtn!.hidden = true
    soundBtn!.hidden = true
    try { video!.pause() } catch { /* ignore */ } // freeze on the last frame
    await wait(FREEZE_HOLD)
    if (phase !== 'ending' || my !== session) return
    video!.classList.add('to-black') // frozen last frame fades into the black backdrop
    await wait(FADE_TO_BLACK)
    if (phase !== 'ending' || my !== session) return
    video!.hidden = true
    logo!.classList.add('in') // logo fades in on black
    await wait(LOGO_FADE_IN)
    if (phase !== 'ending' || my !== session) return
    await wait(LOGO_HOLD) // hold the logo for one second
    if (phase !== 'ending' || my !== session) return
    logo!.classList.remove('in') // logo fades out
    await wait(LOGO_FADE_OUT)
    if (phase !== 'ending' || my !== session) return
    await revealCurtain(false, my)
  }

  // --- Loading: buffer the video first, then wait for the start click -------
  function waitForVideo(): Promise<void> {
    return new Promise((resolve) => {
      let settled = false
      let slowTimer = 0
      let failTimer = 0
      const readBuffer = () => {
        const d = video!.duration
        if (!Number.isFinite(d) || d <= 0) return
        let end = 0
        try {
          const b = video!.buffered
          if (b.length) end = b.end(b.length - 1)
        } catch { /* ignore */ }
        if (end > 0) loadFill!.style.width = `${Math.min(100, Math.max(6, (end / d) * 100))}%`
      }
      const settle = () => {
        if (settled) return
        settled = true
        endLoadWait = null
        window.clearTimeout(slowTimer)
        window.clearTimeout(failTimer)
        video!.removeEventListener('progress', readBuffer)
        video!.removeEventListener('loadedmetadata', readBuffer)
        video!.removeEventListener('durationchange', readBuffer)
        video!.removeEventListener('canplaythrough', onEnough)
        video!.removeEventListener('canplay', onCanPlay)
        video!.removeEventListener('error', settle)
        resolve()
      }
      endLoadWait = settle
      const onEnough = () => {
        if (settled) return
        loadFill!.style.width = '100%'
        settle()
      }
      const onCanPlay = () => {
        readBuffer()
        if (slowTimer) return
        // `canplaythrough` can be conservative on slow links: if the browser
        // already has enough to start (HAVE_FUTURE_DATA) and stays quiet for a
        // moment, treat the video as loaded instead of stretching the bar.
        slowTimer = window.setTimeout(settle, CANPLAY_FALLBACK)
      }
      video!.addEventListener('progress', readBuffer)
      video!.addEventListener('loadedmetadata', readBuffer)
      video!.addEventListener('durationchange', readBuffer)
      video!.addEventListener('canplaythrough', onEnough)
      video!.addEventListener('canplay', onCanPlay)
      video!.addEventListener('error', settle)
      failTimer = window.setTimeout(settle, LOAD_FAILSAFE)
      readBuffer()
      if (video!.readyState >= 4 || video!.error) settle()
    })
  }

  async function startPlayback() {
    if (phase !== 'waiting' || !ready) return
    phase = 'playing'
    wantsPlay = false
    startBtn!.hidden = true
    loading!.classList.add('done')
    window.setTimeout(() => { loading!.hidden = true }, 380)
    if (video!.error) { skip(); return }
    // Started from the player's click/tap/key press, so sound is allowed.
    video!.muted = false
    try {
      await video!.play()
      notifyVideoStart()
      video!.playbackRate = PLAYBACK_RATE // some mobile browsers reset it on play
      return
    } catch { /* fall through to muted playback */ }
    if (phase !== 'playing') return
    video!.muted = true
    try {
      await video!.play()
      notifyVideoStart()
      video!.playbackRate = PLAYBACK_RATE
      if (phase === 'playing') soundBtn!.hidden = false
    } catch {
      if (phase === 'playing') skip()
    }
  }

  // --- Inputs --------------------------------------------------------------
  // A click/tap anywhere on the cutscene counts: it starts the video while
  // waiting, or counts toward the 5-quick-presses skip. Using `click` (not
  // pointerdown) also covers keyboard/AT activation and keeps the click a
  // valid audio-unlock gesture.
  const onActivate = (e: Event) => {
    e.preventDefault()
    press()
  }
  on(root, 'click', onActivate)
  on(root, 'contextmenu', (e) => e.preventDefault())
  on(soundBtn, 'click', (e) => {
    e.stopPropagation()
    video.muted = false
    soundBtn.hidden = true
  })
  on(video, 'ended', () => { void ending() })
  on(video, 'error', () => { if (!closed()) skip() })
  const onKey = (e: KeyboardEvent) => {
    if (e.repeat || !START_KEYS.has(e.code)) return
    e.preventDefault()
    e.stopPropagation()
    press()
  }
  // Capture phase so the menu's own key handler never sees these presses.
  window.addEventListener('keydown', onKey, true)
  cleanups.push(() => window.removeEventListener('keydown', onKey, true))

  padRaf = requestAnimationFrame(pollPad)

  // --- Run: load, then show the prompt (playback starts on the first press) ---
  void (async () => {
    await waitForVideo()
    if (phase !== 'loading') return
    if (video.error) { skip(); return }
    ready = true
    phase = 'waiting'
    if (wantsPlay) void startPlayback()
    else {
      // Loaded: swap the loading bar for the "click to start" prompt.
      loading!.classList.add('done')
      window.setTimeout(() => { loading!.hidden = true }, 380)
      startBtn!.hidden = false
    }
  })()
}
