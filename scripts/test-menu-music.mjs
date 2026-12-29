#!/usr/bin/env node
/**
 * Menu music must stop when the player enters the game — including on iOS
 * Safari, where HTMLAudioElement.volume is read-only (always reads back 1)
 * and the old fade loop therefore never reached 0 and never paused.
 *
 * Run: node scripts/test-menu-music.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-music')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: { music: 'src/menu/music.ts' },
  outdir: outDir,
  bundle: true, format: 'cjs', platform: 'node', target: 'node20',
  logLevel: 'error', outExtension: { '.js': '.cjs' },
  plugins: [{
    name: 'mp3',
    setup(b) {
      b.onResolve({ filter: /\.mp3$/ }, (a) => ({ path: a.path, namespace: 'mp3' }))
      b.onLoad({ filter: /.*/, namespace: 'mp3' }, () => ({ contents: 'export default "music.mp3"', loader: 'js' }))
    },
  }],
})

let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}

const require = createRequire(import.meta.url)
for (const iosVolume of [false, true]) {
  // Fresh module instance per scenario.
  delete require.cache[path.resolve(outDir, 'music.cjs')]

  // --- fake browser env ---------------------------------------------------
  const audio = {
    loop: false, preload: '', paused: true, currentTime: 0, _vol: 0,
    play() { this.paused = false; return Promise.resolve() },
    pause() { this.paused = true },
    load() {},
  }
  Object.defineProperty(audio, 'volume', {
    get() { return iosVolume ? 1 : this._vol },
    set(v) { if (!iosVolume) this._vol = v },
  })
  globalThis.Audio = function () { return audio }
  let rafId = 0
  const rafQueue = new Map()
  globalThis.requestAnimationFrame = (cb) => { const id = ++rafId; rafQueue.set(id, cb); return id }
  globalThis.window = {
    addEventListener() {}, removeEventListener() {},
    setTimeout: (fn, ms) => setTimeout(fn, ms),
    clearTimeout: (id) => clearTimeout(id),
  }
  const step = (ms) => {
    const cbs = [...rafQueue.values()]
    rafQueue.clear()
    for (const cb of cbs) cb(ms)
  }

  const m = require(path.join(outDir, 'music.cjs'))
  m.startMenuMusic()
  for (let t = 16; t < 3000; t += 16) step(t)
  check(`[${iosVolume ? 'iOS' : 'desktop'}] menu music plays in the menu`, !audio.paused, `paused=${audio.paused}`)

  m.stopMenuMusic()
  for (let t = 3000; t < 5000; t += 16) step(t)
  check(`[${iosVolume ? 'iOS' : 'desktop'}] menu music pauses after leaving the menu`, audio.paused,
    `paused=${audio.paused} currentTime=${audio.currentTime}`)
  check(`[${iosVolume ? 'iOS' : 'desktop'}] it rewinds to the start`, audio.currentTime === 0)
}

console.log(failures === 0 ? '\nALL MENU MUSIC CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
