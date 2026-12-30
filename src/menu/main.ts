import './menu.css'
import type { GameHandle, GameMode, Quality } from '../shared/session'
import { unlockAudio } from '../game/audio/audioContext'
import { playIntro } from './intro'
import { preloadMenuMusic, startMenuMusic, stopMenuMusic, setMenuMusicEnabled, setMenuMusicVolume } from './music'

/**
 * Menu entry point — deliberately dependency-free.
 * Three.js / PeerJS are only reached through the dynamic import in
 * startGame(), so the menu paints instantly and the 3D chunk is
 * fetched (and GPU resources allocated) only when the player plays.
 *
 * Navigation mirrors real game menus: one highlighted selection,
 * a description line for the focused item, ↑↓/Enter on keyboard,
 * D-pad + A on a gamepad, tap/hover on touch/mouse.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T

// iOS Safari: pinch/double-tap must never zoom the page (viewport
// user-scalable=no is ignored by modern Safari, gestures are not).
const stopGesture = (e: Event) => e.preventDefault()
for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) {
  window.addEventListener(ev, stopGesture as EventListener, { passive: false })
}

const nameInput = $<HTMLInputElement>('player-name')
const codeInput = $<HTMLInputElement>('room-code')
const statusEl = $<HTMLElement>('menu-status')
const descEl = $<HTMLElement>('menu-desc')
const menuEl = $('menu')
const gameRoot = $('game-root')
const loader = $('loader')
const loadFill = $('load-fill')
const loadStatus = $('load-status')
const joinRow = $('join-row')
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
// True until the boot cutscene hands over to the menu (blocks menu input behind it).
let introRunning = true
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()))
const setLoad = (pct: number, msg?: string) => {
  loadFill.style.width = `${pct}%`
  if (msg) loadStatus.textContent = msg
}

// iOS Safari only lets the Web Audio context start from a real gesture. The
// game's audio graph is built much later (lazy chunk + world build), by which
// time that gesture has expired — so prime the shared context on the very
// first tap / key press, and again on the play buttons.
for (const ev of ['pointerdown', 'keydown', 'touchstart']) {
  window.addEventListener(ev, () => unlockAudio(), { passive: true })
}

// No right-click / long-press menus over the game UI (inputs excluded).
menuEl.addEventListener('contextmenu', (e) => {
  if (!(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) e.preventDefault()
})

nameInput.value = localStorage.getItem('gtb-name') ?? ''

// --- Settings (persisted) ------------------------------------------------
const qualitySel = $<HTMLSelectElement>('setting-quality')
const sensInput = $<HTMLInputElement>('setting-sens')
const sensOut = $<HTMLOutputElement>('sens-out')
const musicOn = $<HTMLInputElement>('music-on')
const musicVol = $<HTMLInputElement>('music-vol')
const musicVolOut = $<HTMLOutputElement>('music-vol-out')
qualitySel.value = (localStorage.getItem('gtb-quality') as Quality) ?? 'balanced'
sensInput.value = localStorage.getItem('gtb-sens') ?? '1'
// Menu music settings (persisted; applied through the music module).
function syncMusicControls() {
  musicOn.checked = localStorage.getItem('gtb-music') !== 'off'
  musicVol.value = localStorage.getItem('gtb-music-volume') ?? '0.5'
  musicVolOut.textContent = `${Math.round(Number(musicVol.value) * 100) / 100} / 1`
  setMenuMusicEnabled(musicOn.checked)
  setMenuMusicVolume(Number(musicVol.value))
}
syncMusicControls()
const syncSens = () => (sensOut.textContent = `${Number(sensInput.value).toFixed(1)}×`)
syncSens()
sensInput.addEventListener('input', () => { syncSens(); localStorage.setItem('gtb-sens', sensInput.value) })
qualitySel.addEventListener('change', () => localStorage.setItem('gtb-quality', qualitySel.value))
musicOn.addEventListener('change', () => {
  localStorage.setItem('gtb-music', musicOn.checked ? 'on' : 'off')
  setMenuMusicEnabled(musicOn.checked)
})
musicVol.addEventListener('input', () => {
  localStorage.setItem('gtb-music-volume', musicVol.value)
  setMenuMusicVolume(Number(musicVol.value))
})
// Settings drawer categories (Graphics / Audio), like the pause menu tabs.
for (const b of document.querySelectorAll<HTMLElement>('[data-cat]')) {
  b.addEventListener('click', () => {
    for (const c of document.querySelectorAll<HTMLElement>('[data-cat]')) c.classList.toggle('active', c === b)
    for (const id of ['set-cat-graphics', 'set-cat-audio']) $(id).hidden = id !== `set-cat-${b.dataset.cat}`
  })
}

function setStatus(msg: string, error = false) {
  statusEl.textContent = msg
  statusEl.classList.toggle('error', error)
}

// --- Drawers -------------------------------------------------------------
function openDrawer(id: string) {
  for (const p of ['panel-controls', 'panel-settings']) $(p).hidden = p !== id
}
function closeDrawers() {
  $('panel-controls').hidden = true
  $('panel-settings').hidden = true
}
document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeDrawers))
const anyDrawerOpen = () => !$('panel-controls').hidden || !$('panel-settings').hidden

// --- Menu selection ------------------------------------------------------
// Hidden entries (e.g. Install Game, until the browser offers an install)
// stay out of the keyboard/gamepad ring.
const allItems = [...document.querySelectorAll<HTMLButtonElement>('.menu-item')]
const visibleItems = () => allItems.filter((el) => !el.hidden)
let selected = 0

function select(i: number, focus = false) {
  const items = visibleItems()
  if (!items.length) return
  selected = (i + items.length) % items.length
  for (const el of allItems) el.classList.toggle('selected', el === items[selected])
  descEl.innerHTML = `▶&nbsp; ${items[selected].dataset.desc ?? ''}`
  if (focus) items[selected].focus({ preventScroll: true })
}

for (const el of allItems) {
  el.addEventListener('mouseenter', () => select(visibleItems().indexOf(el)))
  el.addEventListener('focus', () => select(visibleItems().indexOf(el)))
  el.addEventListener('click', () => activate(el.id))
}

/** Re-run selection after an entry is shown/hidden (keeps the ring valid). */
function refreshItems() {
  const items = visibleItems()
  if (!items.some((el) => el.classList.contains('selected'))) select(Math.min(selected, items.length - 1))
}

function activate(id: string) {
  unlockAudio() // synchronous, inside the gesture (iOS)
  if (id === 'btn-solo') void startGame('solo')
  else if (id === 'btn-host') void startGame('host')
  else if (id === 'btn-join') {
    joinRow.hidden = !joinRow.hidden
    if (!joinRow.hidden) codeInput.focus()
  } else if (id === 'btn-controls') openDrawer('panel-controls')
  else if (id === 'btn-settings') openDrawer('panel-settings')
  else if (id === 'btn-install') void promptInstall()
}

// --- PWA: install the game (and play offline afterwards) ----------------
type InstallPrompt = Event & {
  prompt: () => Promise<void>
  userChoice?: Promise<{ outcome: 'accepted' | 'dismissed' }>
}
const installBtn = $<HTMLButtonElement>('btn-install')
let installEvent: InstallPrompt | null = null
const isStandalone = () =>
  matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent)

// Chrome/Edge/Android offer an install prompt; Safari does not, so there we
// show the same entry and explain the Share → Add to Home Screen route.
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault() // keep it for our own button
  installEvent = e as InstallPrompt
  if (!isStandalone()) { installBtn.hidden = false; refreshItems() }
})
window.addEventListener('appinstalled', () => {
  installEvent = null
  installBtn.hidden = true
  setStatus('Installed — Grand Theft Baghdad now opens from your home screen.')
  refreshItems()
})
if (isIOS && !isStandalone()) installBtn.hidden = false

async function promptInstall() {
  if (installEvent) {
    await installEvent.prompt()
    const choice = await installEvent.userChoice?.catch(() => ({ outcome: 'dismissed' as const }))
    if (choice?.outcome === 'accepted') {
      installEvent = null
      installBtn.hidden = true
      refreshItems()
    }
    return
  }
  setStatus(isIOS
    ? 'Tap Share → “Add to Home Screen” to install the game.'
    : 'Use your browser menu → “Install app” to put the game on this device.')
}

// Offline shell: only in a built app (never in the dev server).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const url = new URL('./sw.js', location.href).href
    navigator.serviceWorker.register(url).catch(() => { /* private mode / blocked */ })
  })
}

// Keyboard navigation (ignored while typing in a field).
window.addEventListener('keydown', (e) => {
  if (game || introRunning || loader.hidden === false) return
  const tag = (document.activeElement?.tagName ?? '').toLowerCase()
  const typing = tag === 'input' || tag === 'select' || tag === 'textarea'
  if (e.code === 'Escape') { closeDrawers(); joinRow.hidden = true; return }
  if (typing || anyDrawerOpen()) return
  if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); select(selected + 1) }
  else if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); select(selected - 1) }
  else if (e.code === 'Enter' || e.code === 'Space') {
    const cur = visibleItems()[selected]
    if (cur && (document.activeElement === cur || tag === 'body' || tag === 'button')) {
      e.preventDefault(); activate(cur.id)
    }
  }
})
codeInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') $('btn-join-confirm').click() })

// Gamepad navigation: D-pad ↑↓ move, A select (edge-detected, menu only).
let gpNavOn = false
let gpPrev = false
let gpLast = 0
function pollGamepad() {
  if (game || introRunning || !gpNavOn) return
  const now = performance.now()
  if (now - gpLast > 190 && !anyDrawerOpen()) {
    const gp = navigator.getGamepads?.().find(Boolean)
    const down = !!gp?.buttons[13]?.pressed
    const up = !!gp?.buttons[12]?.pressed
    const a = !!gp?.buttons[0]?.pressed
    if (down) { select(selected + 1); gpLast = now }
    else if (up) { select(selected - 1); gpLast = now }
    else if (a && !gpPrev) { activate(visibleItems()[selected].id); gpLast = now }
    gpPrev = a
  }
}
function menuLoop() {
  pollGamepad()
  requestAnimationFrame(menuLoop)
}
window.addEventListener('gamepadconnected', () => { gpNavOn = true; requestAnimationFrame(menuLoop) })

// --- Join ----------------------------------------------------------------
function tryJoin() {
  const code = codeInput.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (code.length < 4) { setStatus('Enter the host’s room code first (at least 4 characters).', true); codeInput.focus(); return }
  void startGame('join', code)
}
$('btn-join-confirm').addEventListener('click', () => { unlockAudio(); tryJoin() })

// --- Game launch (lazy chunk — the only place Three.js enters) ----------
let game: GameHandle | null = null

async function startGame(mode: GameMode, code?: string) {
  const playerName = nameInput.value.trim().slice(0, 16) || 'Player'
  localStorage.setItem('gtb-name', playerName)
  stopMenuMusic() // menu music belongs to the menu only — silence while loading/playing
  loader.hidden = false
  setLoad(10, 'Loading Baghdad…')
  setStatus('')
  try {
    // Staged progress over the real load: fetch chunk → build world → ready.
    let t0 = Date.now()
    const mod = await import('../game/Game')
    console.log(`[perf] game chunk import+eval: ${Date.now() - t0} ms`)
    setLoad(55, 'Loading Baghdad’s streets…')
    t0 = Date.now()
    await mod.preloadWorld()
    console.log(`[perf] preloadWorld: ${Date.now() - t0} ms`)
    setLoad(70, 'Building the streets…')
    await nextFrame()
    gameRoot.hidden = false
    menuEl.hidden = true
    const tCreate = Date.now()
    game = mod.createGame(gameRoot, {
      mode,
      code,
      playerName,
      quality: qualitySel.value as Quality,
      sensitivity: Number(sensInput.value),
    }, {
      onExit: backToMenu,
      onError: (msg) => { backToMenu(); setStatus(msg, true) },
    })
    console.log(`[perf] createGame: ${Date.now() - tCreate} ms`)
    setLoad(100, mode === 'join' ? 'Entering Baghdad…' : 'Welcome to Baghdad')
    await wait(380) // let the bar land on 100% before revealing the game
    loader.hidden = true
  } catch (err) {
    console.error(err)
    loader.hidden = true
    startMenuMusic() // still on the menu after a failed launch
    setStatus('Could not load the game. Check your connection and try again.', true)
  }
}

/** Restart the CSS entrance tweens (remove → reflow → re-add `.ready`). */
function replayEntrance() {
  menuEl.classList.remove('ready')
  void menuEl.offsetWidth
  menuEl.classList.add('ready')
}

function backToMenu() {
  game?.dispose()
  game = null
  gameRoot.hidden = true
  menuEl.hidden = false
  gameRoot.innerHTML = ''
  // Settings can change from the in-game pause menu — show the saved values.
  qualitySel.value = (localStorage.getItem('gtb-quality') as Quality) ?? 'balanced'
  sensInput.value = localStorage.getItem('gtb-sens') ?? '1'
  syncSens()
  syncMusicControls()
  select(0)
  replayEntrance()
  startMenuMusic() // back on the main menu → music returns (stops again on next launch)
}

select(0)

// --- Boot cutscene: video → black → logo → curtain → menu entrance ---------
// #menu starts hidden + `.pre` (content masked). The cutscene reveals the key
// art under its fading black curtain (`reveal`), then drops the mask and runs
// the menu entrance tweens (`done`).
playIntro({
  videoStart: preloadMenuMusic, // warm the mp3 while the video plays
  videoEnd: startMenuMusic, // video complete → menu music, before the logo appears
  reveal: () => {
    menuEl.hidden = false
    menuEl.classList.add('pre')
  },
  done: () => {
    introRunning = false
    menuEl.hidden = false
    menuEl.classList.remove('pre')
    replayEntrance()
  },
})
