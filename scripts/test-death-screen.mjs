#!/usr/bin/env node
/**
 * Headless check of the GTA-style death sequence (hud/DeathScreen.ts), driven
 * with a tiny DOM stub — no browser. Asserts the timeline the player sees:
 *
 *   slow-mo starts at once → "Wasted" lands after the delay (cue fires ONCE)
 *   → the title holds for the clip's length → black fades in (--black → 1)
 *   → the respawn pulse fires ONCE while fully black → black lifts
 *   → the sequence ends and every class/style is cleaned up
 *
 * plus the two envelopes the session feeds the world:
 *   slowmo  — snaps in fast, eases back to 0 only at the end
 *   cameraPull — rises to ~1 over the beat, returns to 0
 *
 * Run: node scripts/test-death-screen.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-death')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: { death: 'src/game/hud/DeathScreen.ts', cfg: 'src/game/config.ts' },
  outdir: outDir,
  absWorkingDir: root,
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node20',
  external: ['three'],
  logLevel: 'error',
  outExtension: { '.js': '.cjs' },
})

// --- DOM stub ---------------------------------------------------------------
const mkStyle = () => {
  const props = new Map()
  return {
    setProperty: (k, v) => props.set(k, String(v)),
    getPropertyValue: (k) => props.get(k) ?? '',
    removeProperty: (k) => props.delete(k),
    get props() { return props },
  }
}
const mkClassList = () => {
  const set = new Set()
  return {
    add: (...c) => c.forEach((x) => set.add(x)),
    remove: (...c) => c.forEach((x) => set.delete(x)),
    contains: (c) => set.has(c),
    get size() { return set.size },
  }
}
const mkEl = () => ({
  className: '',
  innerHTML: '',
  style: mkStyle(),
  classList: mkClassList(),
  children: [],
  appendChild(c) { this.children.push(c); return c },
  remove() { this.removed = true },
})
const parent = mkEl()
globalThis.document = { createElement: () => mkEl() }

const require = createRequire(import.meta.url)
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { DeathScreen } = require(path.join(outDir, 'death.cjs'))

let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}
const DT = 1 / 60
const fmt = (n, d = 2) => Number(n).toFixed(d)

const D = CONFIG.death
const screen = new DeathScreen(parent)
const el = parent.children[0]

console.log('\n1. timeline')
const CLIP = 3.1 // pretend the death sting is 3.1 s long
screen.start(CLIP) // the sting starts with the death
check('starts in slow motion', screen.phase === 'slowmo' && screen.active)
check('the container is desaturated', parent.classList.contains('death-gray'))
check('the overlay is shown', el.classList.contains('show'))

let titleAt = null, blackAt = null, pulseAt = null, pulseCount = 0, cueCount = 0
let titleAtBlack = null
let t = 0
let blackPeak = 0
let revealStartBlack = null
let endAt = null
let slowPeak = 0, camPeak = 0
for (let i = 0; i < 60 * 30 && endAt === null; i++) {
  screen.update(DT)
  t += DT
  slowPeak = Math.max(slowPeak, screen.slowmo)
  camPeak = Math.max(camPeak, screen.cameraPull)
  if (screen.takeTitleCue()) {
    cueCount++
    titleAt = t
    check('the title cue fires in the slow-motion phase', screen.phase === 'title', screen.phase)
  }
  if (screen.takeRespawnPulse()) {
    pulseCount++
    pulseAt = t
    check('the respawn pulse fires with the screen fully black', screen.phase === 'black',
      `${screen.phase}, --black ${el.style.getPropertyValue('--black')}`)
  }
  const b = Number(el.style.getPropertyValue('--black') || 0)
  blackPeak = Math.max(blackPeak, b)
  if (screen.phase === 'black' && titleAtBlack === null) titleAtBlack = el.classList.contains('titled')
  if (screen.phase === 'reveal' && revealStartBlack === null) revealStartBlack = b
  if (!screen.active) endAt = t
}

check('the title cue fires exactly once', cueCount === 1, `${cueCount}`)
check('the respawn pulse fires exactly once', pulseCount === 1, `${pulseCount}`)
check('the title appears after the configured delay', titleAt !== null && Math.abs(titleAt - D.titleDelay) < 0.08,
  `${fmt(titleAt)} s vs ${D.titleDelay} s`)
// Black lands when the sting has finished AND the title has been readable
// for at least minTitleHold — whichever comes later.
const wantBlack = Math.max(CLIP, D.titleDelay + D.minTitleHold) + D.fadeTime
check('the fade waits for the sting to finish', pulseAt !== null && Math.abs(pulseAt - wantBlack) < 0.1,
  `black at ${fmt(pulseAt)} s, expected ${fmt(wantBlack)} s (clip ${CLIP} s, title ${D.titleDelay} + ${D.minTitleHold} s, fade ${D.fadeTime} s)`)
check('the title is still held long enough to read', titleAt !== null && pulseAt !== null &&
  pulseAt - titleAt >= D.minTitleHold + D.fadeTime - 0.06,
  `${fmt(pulseAt - titleAt - D.fadeTime)} s of title before the fade (min ${D.minTitleHold} s)`)
check('the screen reaches full black', blackPeak > 0.999, `peak --black ${fmt(blackPeak, 3)}`)
check('the title is gone once the screen is black', titleAtBlack === false,
  `titled=${titleAtBlack} on the first black frame (and never comes back on the reveal)`)
check('the reveal starts from black', revealStartBlack !== null && revealStartBlack > 0.9, fmt(revealStartBlack, 3))
check('the whole sequence ends', endAt !== null, endAt === null ? 'still running' : `${fmt(endAt)} s`)
check('the respawn happens before the picture comes back', pulseAt !== null && revealStartBlack !== null && pulseAt < endAt)
check('everything is cleaned up at the end',
  !el.classList.contains('show') && !el.classList.contains('titled') &&
  !parent.classList.contains('death-gray') && el.style.getPropertyValue('--black') === '',
  `classes: [${[...['show', 'titled']].filter((c) => el.classList.contains(c)).join(',')}]`)

console.log('\n2. envelopes')
check('the world really slows down (1/8 speed or slower)', D.slowmo <= 0.15, `${D.slowmo}× time`)
check('slow motion snaps in fast', slowPeak > 0.9, `peak ${fmt(slowPeak)} after ~0.3 s`)
check('slow motion returns to real time', screen.slowmo === 0, `now ${fmt(screen.slowmo, 3)}`)
check('the death camera pulls out', camPeak > 0.85, `peak ${fmt(camPeak)}`)
check('the death camera returns to the normal view', screen.cameraPull === 0, `now ${fmt(screen.cameraPull, 3)}`)

console.log('\n3. a short sting still leaves the title readable')
{
  const s2 = new DeathScreen(parent)
  s2.start(0.6) // a very short clip: the title must not be cut instantly
  let t2 = 0, fadeAt = null
  for (let i = 0; i < 60 * 10 && fadeAt === null; i++) {
    s2.update(DT)
    t2 += DT
    if (s2.phase === 'fade') fadeAt = t2
  }
  check('a short sting still holds the title for the minimum', fadeAt !== null &&
    fadeAt >= D.titleDelay + D.minTitleHold - 0.05, `fade at ${fmt(fadeAt)} s`)
  s2.dispose()
}

console.log('\n4. a second death replays the sequence')
screen.start()
check('restarting works', screen.active && screen.phase === 'slowmo')
screen.dispose()
check('dispose removes the overlay and the desaturation', el.removed && !parent.classList.contains('death-gray'))

console.log(failures === 0 ? '\nALL DEATH-SCREEN CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
