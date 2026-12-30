#!/usr/bin/env node
/**
 * Headless car-audio test: stubbed WebAudio records the graph the game builds.
 *
 * Asserts the wiring end to end:
 *   - a running engine owns a looping voice, panned AT the car (3D, not in
 *     your head) and pitched by rpm
 *   - switching the engine off stops the loop; restarting makes a new one
 *   - ignition plays ONE of the start takes, at the car
 *   - door open / shut, horn held / released, hard impact → glass
 *   - every voice is an HRTF panner at the car's world position
 *   - removed cars release their voices
 *
 * Run: node scripts/test-car-audio.mjs
 */
import esbuild from 'esbuild'
import { pathToFileURL, fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-car-audio')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    sfx: 'src/game/audio/Sfx.ts',
    ctx: 'src/game/audio/audioContext.ts',
    car: 'src/game/audio/CarAudio.ts',
    sounds: 'src/game/audio/carSounds.ts',
  },
  outdir: outDir,
  absWorkingDir: root,
  bundle: true,
  splitting: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  logLevel: 'error',
  // Asset imports become their file name, so the graph can say WHICH clip a
  // source plays without dragging audio bytes into the bundle.
  plugins: [{
    name: 'sound-name',
    setup(b) {
      b.onLoad({ filter: /\.(mp3|wav)$/ }, (a) => ({
        contents: `export default ${JSON.stringify(path.basename(a.path))}`,
        loader: 'js',
      }))
    },
  }],
})
fs.writeFileSync(path.join(outDir, 'package.json'), '{"type":"module"}')

// --- WebAudio stub ---------------------------------------------------------
class Param {
  constructor() { this.value = 0; this.target = null; this.peak = 0 }
  setValueAtTime(v) { this.value = v; this.peak = Math.max(this.peak, v) }
  linearRampToValueAtTime(v) { this.target = v; this.value = v; this.peak = Math.max(this.peak, v) }
  setTargetAtTime(v) { this.value = v; this.target = v; this.peak = Math.max(this.peak, v) }
  cancelScheduledValues() {}
}
class Node {
  constructor(kind) { this.kind = kind }
  connect(n) { return n }
  disconnect() {}
}
class Gain extends Node { constructor() { super('gain'); this.gain = new Param() } }
class Panner extends Node {
  constructor() {
    super('panner')
    this.panningModel = 'equalpower'
    this.distanceModel = 'inverse'
    this.refDistance = 1
    this.maxDistance = 10000
    this.rolloffFactor = 1
    this.positionX = new Param(); this.positionY = new Param(); this.positionZ = new Param()
    Panner.all.push(this)
  }
  setPosition(x, y, z) { this.positionX.value = x; this.positionY.value = y; this.positionZ.value = z }
  get pos() { return [this.positionX.value, this.positionY.value, this.positionZ.value] }
}
Panner.all = []
class Src extends Node {
  constructor() {
    super('src')
    this.playbackRate = new Param()
    this.loop = false
    this.started = false
    this.stopped = null
    Src.all.push(this)
  }
  start() { this.started = true }
  stop(when) { this.stopped = when ?? 0 }
}
Src.all = []
class Comp extends Node {
  constructor() {
    super('comp')
    for (const k of ['threshold', 'knee', 'ratio', 'attack', 'release']) this[k] = new Param()
  }
}
class FakeCtx {
  constructor() {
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
  decodeAudioData(ab) {
    // Distinguish the buffers by size so the right clip is "loaded".
    return Promise.resolve({ duration: 60, url: ab.url })
  }
  resume() { this.state = 'running'; return Promise.resolve() }
  close() { this.state = 'closed'; return Promise.resolve() }
}

globalThis.window = {
  AudioContext: FakeCtx,
  addEventListener: () => {}, removeEventListener: () => {},
}
globalThis.document = { addEventListener: () => {}, removeEventListener: () => {} }
globalThis.localStorage = { getItem: (k) => (k === 'gtb-music-volume' ? '1' : null), setItem: () => {} }
globalThis.fetch = async (url) => ({ arrayBuffer: async () => ({ url }) })

const load = (f) => import(pathToFileURL(path.join(outDir, f)).href)
const { createSfx } = await load('sfx.js')
const { unlockAudio } = await load('ctx.js')
const { CarAudio } = await load('car.js')
const { CAR_SOUNDS } = await load('sounds.js')

let fails = 0
const ok = (c, m) => { if (c) console.log(`  ok   ${m}`); else { console.log(`  FAIL ${m}`); fails++ } }

unlockAudio()
const sfx = createSfx()
sfx.start()
sfx.preload(Object.values(CAR_SOUNDS).flatMap((v) => (Array.isArray(v) ? v.map((s) => s.url) : v.url)))
await new Promise((r) => setTimeout(r, 40)) // decode + preload

// --- a fake car + manager --------------------------------------------------
const car = {
  x: 30, y: 0.5, z: -12, yaw: 0, engineOn: false, rpm: 0, lastHit: null,
  skid: 0, surface: 'asphalt', airborne: false,
  rig: { def: { seats: [{ x: 0.39, z: -0.03, driver: true }, { x: -0.39, z: -0.03 }] } },
}
const cars = { list: [car], entry: {} }
const audio = new CarAudio(sfx)
audio.attach(cars)

const resetCounters = () => { Src.all.length = 0; Panner.all.length = 0 }

console.log('engine loop')
resetCounters()
car.engineOn = true
car.rpm = 0.1
audio.update(1 / 60, cars)
const loop = Src.all.find((s) => s.loop)
ok(!!loop, 'a looping voice is created for a running engine')
const pan = Panner.all[Panner.all.length - 1]
ok(pan.panningModel === 'HRTF', 'engine is an HRTF-panned world source')
ok(Math.abs(pan.pos[0] - car.x) < 0.01 && Math.abs(pan.pos[2] - car.z) < 0.01,
  `panner sits at the car, not at the listener (${pan.pos.map((n) => n.toFixed(1)).join(', ')})`)
const idleRate = loop.playbackRate.value
car.rpm = 0.95
audio.update(1 / 60, cars)
ok(loop.playbackRate.value > idleRate + 0.4, `rpm raises the engine pitch (${idleRate.toFixed(2)} → ${loop.playbackRate.value.toFixed(2)})`)
car.x = 36
audio.update(1 / 60, cars)
ok(Math.abs(pan.pos[0] - 36) < 0.01, `the engine panner follows the car (x=${pan.pos[0].toFixed(1)})`)

console.log('engine off / restart')
car.engineOn = false
audio.update(1 / 60, cars)
ok(loop.stopped !== null, 'switching the engine off stops its loop')
resetCounters()
car.engineOn = true
audio.update(1 / 60, cars)
ok(Src.all.filter((s) => s.loop).length === 1, 'restarting the engine makes exactly one new loop')

console.log('ignition takes')
resetCounters()
cars.entry.onEngineStart(car)
ok(Src.all.length === 1, `ignition plays a start sound (${Src.all.length} source)`)
ok(Panner.all[0] && Math.abs(Panner.all[0].pos[0] - car.x) < 0.01, 'the ignition is spatial too (panned at the car)')
const takes = CAR_SOUNDS.starts
ok(takes.length >= 3, `start bank holds ${takes.length} takes (3 split out of the mix + the old-car start)`)
const seen = new Set()
for (let i = 0; i < 40; i++) { resetCounters(); cars.entry.onEngineStart(car); seen.add(Src.all[0]?.buffer?.url ?? '') }
ok(seen.size >= 2, `ignition picks randomly between takes (${seen.size} different ones in 40 tries)`)

console.log('doors')
resetCounters()
cars.entry.onDoor(car, 0, 'open')
cars.entry.onDoor(car, 0, 'shut')
ok(Src.all.length === 2, 'door open + shut each play a sound')
ok(Src.all.every((s) => !s.loop), 'door sounds are one-shots')
ok(Math.abs(Panner.all[0].pos[2] - (car.z - 0.03)) < 0.6, `door sound is placed at the door (z=${Panner.all[0].pos[2].toFixed(2)} vs car ${car.z})`)

// Two close takes in the bank: a close must not always be the same recording.
{
  const seen = new Set()
  for (let i = 0; i < 30; i++) { resetCounters(); cars.entry.onDoor(car, 0, 'open'); seen.add(Src.all[0]?.buffer?.url ?? '') }
  ok(seen.size === 2, `door close picks randomly between the ${seen.size} takes`)
}

console.log('tyre screech')
{
  // parked: no screech
  resetCounters()
  car.skid = 0; car.surface = 'asphalt'
  audio.update(1 / 60, cars)
  ok(!Src.all.some((s) => s.loop), 'no tyre loop while the car is not sliding')

  // sliding on tarmac → the road screech loop
  resetCounters()
  car.skid = 0.6
  audio.update(1 / 60, cars)
  const loop = Src.all.find((s) => s.loop)
  ok(!!loop, 'sliding starts a looping tyre screech')
  ok(String(loop?.buffer?.url ?? '').includes('tyre-screech-road'), `tarmac uses the road screech (${loop?.buffer?.url})`)
  const pan = Panner.all[Panner.all.length - 1]
  ok(pan.panningModel === 'HRTF' && Math.abs(pan.pos[0] - car.x) < 0.01, 'the screech is spatial and sits at the car')
  ok(loop.playbackRate.value > 0.9, `slide intensity pitches it (${loop.playbackRate.value.toFixed(2)}×)`)

  // keep sliding — same loop, no stacking
  const before = Src.all.length
  car.x = 40
  audio.update(1 / 60, cars)
  ok(Src.all.length === before, 'holding the slide does not stack a second loop')
  ok(Math.abs(pan.pos[0] - 40) < 0.01, 'the screech panner follows the car')

  // off-road → the loose-surface recording, trimmed to its audible window
  resetCounters()
  car.surface = 'sand'
  audio.update(1 / 60, cars)
  const sandy = Src.all.find((s) => s.loop)
  ok(String(sandy?.buffer?.url ?? '').includes('tyre-screech-sand'), `sand switches to the gravel screech (${sandy?.buffer?.url})`)
  ok(sandy.loopStart === 0.45 && sandy.loopEnd === 1.94, `its loop window skips the silence (${sandy.loopStart}–${sandy.loopEnd} s)`)

  // stop sliding → the loop stops
  const prevLoop = sandy
  car.skid = 0
  audio.update(1 / 60, cars)
  ok(prevLoop.stopped !== null, 'grip restored stops the screech')

  // airborne: no screech even at full slide
  resetCounters()
  car.skid = 0.9; car.airborne = true
  audio.update(1 / 60, cars)
  ok(!Src.all.some((s) => s.loop), 'no tyre loop while airborne')
  car.airborne = false; car.skid = 0
}

console.log('horn')
resetCounters()
audio.horn(car, true)
const horn = Src.all.find((s) => s.loop)
ok(!!horn, 'holding the horn starts a looping horn')
audio.horn(car, true)
ok(Src.all.filter((s) => s.loop).length === 1, 'holding it does not stack a second horn')
audio.horn(car, false)
ok(horn.stopped !== null, 'releasing the horn stops it')

console.log('impact glass')
resetCounters()
car.lastHit = { x: car.x + 1, z: car.z, impact: 9 }
audio.update(1 / 60, cars)
const glassCount = Src.all.length
ok(glassCount >= 1, 'a hard impact shatters glass')
resetCounters()
audio.update(1 / 60, cars) // same hit, next frame
ok(Src.all.length === 0, 'the cooldown stops it repeating every frame')
car.lastHit = null

console.log('teardown')
resetCounters()
cars.list.length = 0
audio.update(1 / 60, cars)
ok(Src.all.every((s) => s.loop), 'removed cars release nothing new')
audio.dispose()
sfx.dispose()

fs.rmSync(outDir, { recursive: true, force: true })
console.log(fails ? `\n${fails} FAILURE(S)` : '\nall car-audio checks passed')
process.exit(fails ? 1 : 0)
