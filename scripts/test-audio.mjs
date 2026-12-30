#!/usr/bin/env node
/**
 * Headless audio-graph test (no real WebAudio needed — a stub records the
 * nodes the game builds).
 *
 * Verifies the two things that made the in-game sound broken:
 *   1. LEVELS — the ambience/step make-up gains actually reach the graph
 *      (the source mp3s are mastered ~20 dB too quiet).
 *   2. iOS — the shared AudioContext is primed synchronously from the menu
 *      gesture, and the game's sound reuses that SAME already-running context
 *      instead of making a suspended one.
 *
 * Run: node scripts/test-audio.mjs
 */
import esbuild from 'esbuild'
import { pathToFileURL, fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-audio')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    sfx: 'src/game/audio/Sfx.ts',
    ctx: 'src/game/audio/audioContext.ts',
    banks: 'src/game/audio/stepBanks.ts',
  },
  outdir: outDir,
  absWorkingDir: root,
  bundle: true,
  splitting: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  logLevel: 'error',
  loader: { '.mp3': 'text' },
})
fs.writeFileSync(path.join(outDir, 'package.json'), '{"type":"module"}')

// --- WebAudio stub ---------------------------------------------------------
let createdContexts = 0
const graph = { gains: [], sources: [], resumes: 0, starts: 0 }
class Param {
  constructor() { this.value = 0; this.target = null; this.peak = 0 }
  setValueAtTime(v) { this.value = v; this.peak = Math.max(this.peak, v) }
  linearRampToValueAtTime(v) { this.target = v; this.value = v; this.peak = Math.max(this.peak, v) }
  setTargetAtTime(v) { this.value = v }
  cancelScheduledValues() {}
}
class Node {
  constructor(kind) { this.kind = kind }
  connect(n) { return n }
  disconnect() {}
}
class Gain extends Node { constructor() { super('gain'); this.gain = new Param(); graph.gains.push(this) } }
class Panner extends Node {
  constructor() {
    super('panner')
    this.positionX = new Param(); this.positionY = new Param(); this.positionZ = new Param()
    graph.panners = (graph.panners ?? 0) + 1
  }
}
class Src extends Node {
  constructor() { super('src'); this.playbackRate = new Param(); graph.sources.push(this) }
  start() { graph.starts++ }
  stop() {}
}
class Comp extends Node {
  constructor() {
    super('comp')
    for (const k of ['threshold', 'knee', 'ratio', 'attack', 'release']) this[k] = new Param()
  }
}
class FakeCtx {
  constructor() {
    createdContexts++
    this.state = 'suspended'
    this.currentTime = 0
    this.sampleRate = 48000
    this.destination = new Node('dest')
    this.listener = {
      positionX: new Param(), positionY: new Param(), positionZ: new Param(),
      forwardX: new Param(), forwardY: new Param(), forwardZ: new Param(),
      upX: new Param(), upY: new Param(), upZ: new Param(),
      setPosition() {}, setOrientation() {},
    }
  }
  createGain() { return new Gain() }
  createPanner() { return new Panner() }
  createBufferSource() { return new Src() }
  createDynamicsCompressor() { return new Comp() }
  createBuffer() { return { duration: 1 } }
  decodeAudioData() { return Promise.resolve({ duration: 60 }) }
  resume() { graph.resumes++; this.state = 'running'; return Promise.resolve() }
  close() { this.state = 'closed'; return Promise.resolve() }
}

const listeners = new Map()
globalThis.window = {
  AudioContext: FakeCtx,
  addEventListener: (ev, fn) => { listeners.set(ev, [...(listeners.get(ev) ?? []), fn]) },
  removeEventListener: () => {},
}
globalThis.document = {
  addEventListener: () => {}, removeEventListener: () => {},
  visibilityState: 'visible', hidden: false,
}
globalThis.localStorage = { getItem: (k) => (k === 'gtb-music-volume' ? '0.5' : null), setItem: () => {} }
globalThis.fetch = async () => ({ arrayBuffer: async () => new ArrayBuffer(8) })

const load = (f) => import(pathToFileURL(path.join(outDir, f)).href)
const { createSfx } = await load('sfx.js')
const { unlockAudio, sharedAudioContext } = await load('ctx.js')
const { STEP_BANKS } = await load('banks.js')

let fails = 0
const ok = (c, m) => { if (c) console.log(`  ok   ${m}`); else { console.log(`  FAIL ${m}`); fails++ } }

console.log('iOS unlock path')
unlockAudio() // what the menu does inside the tap
const menuCtx = sharedAudioContext()
ok(createdContexts === 1, `one AudioContext created (${createdContexts})`)
ok(menuCtx.state === 'running', `context is RUNNING right after the gesture (${menuCtx.state})`)
ok(graph.resumes === 1, 'resume() called inside the gesture')

console.log('game reuses the unlocked context')
const sfx = createSfx()
sfx.start()
ok(sharedAudioContext() === menuCtx, 'game shares the menu-unlocked context (no second suspended one)')
await new Promise((r) => setTimeout(r, 30)) // let the buffer promises settle
ok(graph.sources.length >= 1, `ambience source was started (${graph.sources.length} source(s))`)

console.log('levels')
const ambience = graph.gains.find((g) => g.gain.peak > 1)
ok(!!ambience, `ambience gain boosted (${ambience ? ambience.gain.peak.toFixed(1) : 'none'}× on a 0.5 master)`)
const audible = 0.5 * (ambience?.gain.peak ?? 0) // 0.5 = default user volume
ok(audible > 2.5, `ambience reaches the output at ${audible.toFixed(1)}× (source mp3 peaks at -22.5 dBFS)`)

// Footstep: one step, with its make-up gain.
const before = graph.gains.length
sfx.footstep('sand', 4, 0, 0, 2)
const stepGain = graph.gains.slice(before).find((g) => g.gain.peak > 0)
ok(!!stepGain, 'footstep builds its gain node')
const sandOut = 0.5 * (stepGain?.gain.peak ?? 0)
sfx.footstep('road', 4, 0, 0, 2)
const roadGain = graph.gains[graph.gains.length - 1]
const roadOut = 0.5 * roadGain.gain.peak
ok(sandOut > 0.5 && roadOut > 0.5, `steps are audible: sand ${sandOut.toFixed(2)}× · road ${roadOut.toFixed(2)}×`)
// Source peaks measured with ffmpeg volumedetect; the make-up gains must land
// both surfaces on the same peak at the speaker.
const SRC_PEAK = { road: -7.3, sand: -17.6 }
const pk = (s) => SRC_PEAK[s] + 20 * Math.log10(STEP_BANKS[s].gain) - 6 // -6 dB = default 0.5 master
const pkRoad = pk('road'), pkSand = pk('sand')
ok(Math.abs(pkRoad - pkSand) < 2, `road and sand land on the same peak (${pkRoad.toFixed(1)} / ${pkSand.toFixed(1)} dBFS)`)
ok(Math.max(pkRoad, pkSand) > -18, `steps peak at ${Math.max(pkRoad, pkSand).toFixed(1)} dBFS at the default volume (were ~ -27)`)
ok(STEP_BANKS.sand.gain > STEP_BANKS.road.gain, 'the quieter recording gets the bigger make-up gain')

console.log('pause ducking')
sfx.setPaused(true)
const ducked = ambience.gain.target
ok(ducked !== null && ducked === 0, `ambience ducks to 0 while paused (${ducked})`)
sfx.dispose()
ok(menuCtx.state === 'running', 'dispose leaves the shared context alive for the menu')

fs.rmSync(outDir, { recursive: true, force: true })
console.log(fails ? `\n${fails} FAILURE(S)` : '\nall audio checks passed')
process.exit(fails ? 1 : 0)
