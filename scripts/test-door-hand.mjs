#!/usr/bin/env node
/**
 * Headless door-hand animation test (real Character + Car + CarEntry).
 *
 * The bar: the HAND must reach the ACTUAL door handle — the real door point
 * on the model — both from outside (pulling the door open / pushing it shut)
 * and from inside the seat, on every car model and on both sides.
 *
 * Measured, not eyeballed: the world distance between the rig's hand anchor
 * and the handle point at the door's current angle.
 *
 * Run: node scripts/test-door-hand.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-door')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    cars: 'src/game/vehicle/Cars.ts',
    car: 'src/game/vehicle/Car.ts',
    char: 'src/game/character/Character.ts',
    handle: 'src/game/vehicle/doorHandle.ts',
    pose: 'src/game/character/seatPose.ts',
  },
  outdir: outDir,
  plugins: [{
    name: 'vite-url-stub',
    setup(b) {
      b.onResolve({ filter: /\?url$/ }, (a) => ({ path: a.path, namespace: 'url-stub' }))
      b.onLoad({ filter: /.*/, namespace: 'url-stub' }, () => ({ contents: 'export default "stub.glb"', loader: 'js' }))
    },
  }],
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node20',
  external: ['three'],
  logLevel: 'error',
  outExtension: { '.js': '.cjs' },
})
const require = createRequire(import.meta.url)
const THREE = require('three')
const { CONFIG, CAR_SCALE, seatStandSpot } = require(path.join(outDir, 'cfg.cjs'))
const { Cars } = require(path.join(outDir, 'cars.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const { Character } = require(path.join(outDir, 'char.cjs'))
const { doorGripAt } = require(path.join(outDir, 'handle.cjs'))
const { makeSeatRig } = require(path.join(outDir, 'pose.cjs'))

const DT = 1 / 60
const fmt = (n, d = 3) => Number(n).toFixed(d)
let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}

/** Same hierarchy CarModel builds: seat anchors at the seats, doors at hinges. */
function mockRig(def) {
  const root = new THREE.Group()
  const tilt = new THREE.Group()
  root.add(tilt)
  const doors = def.doors.map((d) => {
    const g = new THREE.Group()
    g.position.set(d.hinge.x, 0, d.hinge.z)
    return g
  })
  const seats = def.seats.map((sd) => {
    const g = new THREE.Group()
    g.position.set(sd.x, sd.y, sd.z)
    return g
  })
  doors.forEach((d) => tilt.add(d))
  seats.forEach((s) => tilt.add(s))
  return {
    root, tilt, doors, steer: new THREE.Group(), seats, wheels: [],
    gripL: new THREE.Vector3(), gripR: new THREE.Vector3(), starter: new THREE.Vector3(),
    lights: { brake: [], head: [] },
    def, dispose() {},
  }
}

function world(type) {
  const def = CONFIG.car.models[type]
  const scene = new THREE.Scene()
  const cars = new Cars({ scene, colliders: [], ground: () => 0, surface: () => 'asphalt' })
  const car = new Car(mockRig(def))
  car.placeAt(0, 0, 0, () => 0)
  cars.list.push(car)
  const char = new Character('P', 0x2e7d6b, [], () => 0, null)
  return { scene, cars, car, char, def }
}

/** The door's grip point at its current angle, in world space. */
function gripWorld(car, def, seat, inside, out) {
  const h = doorGripAt(def, seat, car.doorsOpen[def.seats[seat].door], inside, out)
  if (!h) return null
  const cy = Math.cos(car.yaw), sy = Math.sin(car.yaw)
  return out.set(car.x + h.x * cy + h.z * sy, car.y + h.y, car.z - h.x * sy + h.z * cy)
}

/**
 * Distance from the closest HAND to the handle. The pose solver picks
 * whichever shoulder is nearer the handle (the side is not fixed once the
 * body leans), so the test takes the best of the two — a hand, either hand.
 */
function handTo(char, target) {
  char.group.updateMatrixWorld(true)
  const l = char.rig.handL.getWorldPosition(new THREE.Vector3()).distanceTo(target)
  const r = char.rig.handR.getWorldPosition(new THREE.Vector3()).distanceTo(target)
  return Math.min(l, r)
}

/**
 * Run one full get-in → get-out cycle and return the closest the hand ever
 * got to the real handle in each of the four door beats.
 */
/** Furthest the body (head / chest) reaches laterally, in the car frame. */
function bodyExtent(char) {
  char.group.updateMatrixWorld(true)
  const pts = [char.rig.head, char.rig.spine]
  let m = 0
  for (const o of pts) m = Math.max(m, Math.abs(o.getWorldPosition(new THREE.Vector3()).x))
  return m
}

function runCycle(type, seat) {
  const { cars, car, char, def } = world(type)
  const spot = seatStandSpot(def, seat)
  char.spawn(spot.x, spot.z, 0)
  cars.tryInteract(char, 'host')
  const keys = { moveX: 0, moveZ: 0, handbrake: false, run: false }
  const g = new THREE.Vector3()
  const best = { openOut: 9, pullIn: 9, closeIn: 9, shutOut: 9, reach: 0 }
  const skin = Math.abs(doorGripAt(def, seat, 0, false, new THREE.Vector3()).x) + 0.04
  const doors = def.seats[seat].door

  // --- getting in ---
  for (let i = 0; i < 1200 && cars.entry.phase !== 'ready'; i++) {
    cars.step(DT, char, keys, 'host')
    const p = cars.entry.phase
    if (!cars.entry.char) break
    const open = car.doorsOpen[doors]
    if (p === 'door' && open > 0.02 && open <= 0.15) {
      gripWorld(car, def, seat, false, g)
      best.openOut = Math.min(best.openOut, handTo(char, g))
    }
    if (p === 'close') {
      best.reach = Math.max(best.reach, bodyExtent(char) / skin)
      gripWorld(car, def, seat, true, g)
      best.closeIn = Math.min(best.closeIn, handTo(char, g))
    }
  }
  best.ready = cars.entry.phase === 'ready'

  // --- getting out ---
  cars.tryInteract(char, 'host')
  for (let i = 0; i < 1500; i++) {
    cars.step(DT, char, keys, 'host')
    const p = cars.entry.phase
    if (p === 'idle' || !cars.entry.char) break
    const open = car.doorsOpen[doors]
    if (p === 'openOut') {
      best.reach = Math.max(best.reach, bodyExtent(char) / skin)
      gripWorld(car, def, seat, true, g)
      best.pullIn = Math.min(best.pullIn, handTo(char, g))
    }
    if (p === 'shutOut' && open > 0.02 && open <= 0.15) {
      gripWorld(car, def, seat, false, g)
      best.shutOut = Math.min(best.shutOut, handTo(char, g))
    }
  }
  best.closed = Math.abs(car.doorsOpen[doors]) < 1e-6
  // The sequence must actually FINISH: an exit that never leaves 'shutOut'
  // leaves the player frozen with a hand on the door.
  best.exited = cars.entry.phase === 'idle'

  return best
}

// =========================================================================
console.log('\n1. every seat has a handle on its door')
// =========================================================================
{
  for (const [type, def] of Object.entries(CONFIG.car.models)) {
    let okAll = true
    const rows = []
    for (let i = 0; i < def.seats.length; i++) {
      const h = doorGripAt(def, i, 0, false)
      if (!h) { okAll = false; continue }
      const sd = def.seats[i]
      if (!(Math.abs(h.x) > Math.abs(sd.x) + 0.3 * CAR_SCALE && h.y > 0.55 * CAR_SCALE && h.y < 1.35 * CAR_SCALE)) okAll = false
      rows.push(`s${i}:(${fmt(h.x, 2)}, ${fmt(h.y, 2)}, ${fmt(h.z, 2)})`)
    }
    check(`${type} — ${def.seats.length} handles on the skin at sill height`, okAll, rows.join(' '))
  }
}

// =========================================================================
console.log('\n2. the hand reaches the REAL handle, outside and inside')
// =========================================================================
{
  const TOL = 0.05 // 5 cm — the hand is on the handle, not near it
  for (const type of Object.keys(CONFIG.car.models)) {
    const def = CONFIG.car.models[type]
    for (const seat of [0, def.seats.length - 1]) {
      const r = runCycle(type, seat)
      const worst = Math.max(r.openOut, r.pullIn, r.closeIn, r.shutOut)
      check(
        `${type} seat ${seat} — hand lands on the door handle in all four beats`,
        r.ready && r.closed && r.exited && worst < TOL,
        `outside pull ${fmt(r.openOut)} · inside open ${fmt(r.pullIn)} · ` +
        `inside shut ${fmt(r.closeIn)} · outside shut ${fmt(r.shutOut)} m · ` +
        `body ${(r.reach * 100).toFixed(0)}% to the door skin · exited ${r.exited}`,
      )
      check(`${type} seat ${seat} — body stays inside the cabin (no clipping through the door)`,
        r.reach < 0.97, `max lateral reach ${(r.reach * 100).toFixed(0)}% of the skin`)
    }
  }
}

// =========================================================================
console.log('\n3. nothing cuts: every beat is tweened')
// =========================================================================
{
  const { cars, car, char, def } = world('hilux')
  const spot = seatStandSpot(def, 0)
  char.spawn(spot.x, spot.z, 0)
  cars.tryInteract(char, 'host')
  const keys = { moveX: 0, moveZ: 0, handbrake: false, run: false }
  const p = (o) => o.getWorldPosition(new THREE.Vector3())
  let prevHand = null, prevRoot = null, prevRot = null
  let handStep = 0, rootStep = 0, rotStep = 0
  let handAt = '', rootAt = '', rotAt = ''
  for (let i = 0; i < 1400; i++) {
    const done = cars.entry.phase === 'ready' && i > 300
    cars.step(DT, char, keys, 'host')
    if (done) cars.tryInteract(char, 'host') // headed back out again
    if (!cars.entry.char) break
    char.group.updateMatrixWorld(true)
    const hand = p(char.rig.handL)
    const root = p(char.group)
    const rot = char.rig.armL.rotation.x + char.rig.armL.rotation.z + char.rig.foreL.rotation.x
    if (prevHand && i > 4) {
      const dh = hand.distanceTo(prevHand)
      const dr = root.distanceTo(prevRoot)
      const da = Math.abs(rot - prevRot)
      if (dh > handStep) { handStep = dh; handAt = `${i}:${cars.entry.phase}` }
      if (dr > rootStep) { rootStep = dr; rootAt = `${i}:${cars.entry.phase}` }
      if (da > rotStep) { rotStep = da; rotAt = `${i}:${cars.entry.phase}` }
    }
    prevHand = hand; prevRoot = root; prevRot = rot
  }
  check('the hand never teleports between frames', handStep < 0.55,
    `max ${fmt(handStep, 3)} m/frame (60 fps) at ${handAt}`)
  check('the body never teleports between frames', rootStep < 0.05,
    `max ${fmt(rootStep, 3)} m/frame at ${rootAt}`)
  check('the arm joints never snap', rotStep < 2.0,
    `max ${fmt(rotStep, 3)} rad/frame at ${rotAt}`)
}

// =========================================================================
console.log('\n3b. the door waits for the hand')
// =========================================================================
{
  const { cars, car, char, def } = world('hilux')
  const spot = seatStandSpot(def, 0)
  char.spawn(spot.x, spot.z, 0)
  cars.tryInteract(char, 'host')
  const keys = { moveX: 0, moveZ: 0, handbrake: false, run: false }
  const S = CONFIG.car.seq
  let openedAt = -1
  for (let i = 0; i < 240; i++) {
    cars.step(DT, char, keys, 'host')
    const open = car.doorsOpen[def.seats[0].door]
    if (openedAt < 0 && open > 0.02) openedAt = i * DT
  }
  check('the door only starts moving after the reach beat', openedAt > S.doorReach * 0.8,
    `started at ${fmt(openedAt, 2)} s (reach beat ${S.doorReach} s)`)
}

// =========================================================================
console.log('\n4. the seated driver still holds the steering rim')
// =========================================================================
{
  const { cars, char, def } = world('charger')
  const seat = 0
  const spot = seatStandSpot(def, seat)
  char.spawn(spot.x, spot.z, 0)
  cars.tryInteract(char, 'host')
  const keys = { moveX: 0, moveZ: 0, handbrake: false, run: false }
  for (let i = 0; i < 1200 && cars.entry.phase !== 'ready'; i++) cars.step(DT, char, keys, 'host')
  char.group.updateMatrixWorld(true)
  const rig = makeSeatRig(def)
  let worst = 0
  for (const [grip, hand] of [[rig.gripL, char.rig.handR], [rig.gripR, char.rig.handL]]) {
    const w = char.group.localToWorld(grip.clone())
    worst = Math.max(worst, w.distanceTo(hand.getWorldPosition(new THREE.Vector3())))
  }
  check('both hands are on the wheel rim', worst < 0.06, `worst ${fmt(worst)} m`)
}

fs.rmSync(outDir, { recursive: true, force: true })
console.log(failures === 0 ? '\nALL DOOR-HAND CHECKS PASSED' : `\n${failures} DOOR-HAND CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
