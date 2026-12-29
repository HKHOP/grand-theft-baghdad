#!/usr/bin/env node
/**
 * Headless verification for the GTA V-style vehicle physics (no browser).
 *
 * Compiles the REAL modules with esbuild and measures, for every vehicle
 * class in the game:
 *   1. launch / 0-100 / top speed / gearshifts (GTA handling profile numbers)
 *   2. braking distance from 100 km/h
 *   3. steady-state cornering lateral g vs the class traction curve
 *   4. handbrake drift, recovery and launch wheelspin
 *   5. surfaces: asphalt vs sand — grip, drag and top speed
 *   6. suspension: settles on flat ground, survives a curb, takes off a ramp
 *   7. collisions: wall (stops, takes damage, corner hit spins it), car vs car
 *   8. rollover + shove back onto wheels
 *
 * Run: node scripts/test-vehicle.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-vehicle')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    car: 'src/game/vehicle/Car.ts',
    types: 'src/game/vehicle/vehicleTypes.ts',
    handling: 'src/game/vehicle/handling.ts',
    surface: 'src/game/vehicle/surface.ts',
    cars: 'src/game/vehicle/Cars.ts',
  },
  outdir: outDir,
  plugins: [{
    name: 'vite-url-stub',
    setup(b) {
      b.onResolve({ filter: /\?url$/ }, (args) => ({ path: args.path, namespace: 'url-stub' }))
      b.onLoad({ filter: /.*/, namespace: 'url-stub' }, () => ({ contents: 'export default "stub.glb"', loader: 'js' }))
    },
  }],
  absWorkingDir: root,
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
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const { VEHICLE_TYPES } = require(path.join(outDir, 'types.cjs'))
const { SURFACES } = require(path.join(outDir, 'surface.cjs'))
const { resolveCarPair } = require(path.join(outDir, 'cars.cjs'))

const DT = 1 / 60
const flat = () => 0
const sand = () => 'sand'
const asphalt = () => 'asphalt'
const deg = (r) => (r * 180) / Math.PI
const fmt = (n, d = 2) => Number(n).toFixed(d)

let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}

/** Minimal stand-in for a CarRig: just enough for Car to build its physics. */
function mockRig(type, wheels = { wheelBase: 3.04, track: 1.7, radius: 0.373 }) {
  const root = new THREE.Group()
  const tilt = new THREE.Group()
  root.add(tilt)
  const door = new THREE.Group()
  const steer = new THREE.Group()
  const seat = new THREE.Group()
  tilt.add(door, steer, seat)
  return {
    root, tilt, doors: [], steer, seats: [seat], wheels: [],
    gripL: new THREE.Vector3(), gripR: new THREE.Vector3(), starter: new THREE.Vector3(),
    lights: { brake: [], head: [] },
    def: {
      glb: type, type,
      norm: { rotY: 0, scale: 1, x: 0, y: 0, z: 0 },
      wheels,
      seats: [{ x: 0.39, y: 0, z: 0, door: null, driver: true }],
      doors: [],
      steer: { x: 0, y: 0, z: 0 }, steerAxis: [0, 0, 1], steerRim: 0.17, gripL: 0, gripR: 0,
      starter: { x: 0, y: 0, z: 0 }, lamps: { brake: [], head: [] },
    },
    dispose() {},
  }
}

const mk = (type) => {
  const c = new Car(mockRig(type))
  c.placeAt(0, 0, 0, flat)
  c.engineOn = true
  return c
}

/** Run `seconds` of a fixed control input; returns measurements. */
function run(car, seconds, input, opts = {}) {
  const surf = opts.surface ?? asphalt
  const cols = opts.colliders ?? []
  const ground = opts.ground ?? flat
  const n = Math.round(seconds / DT)
  let peakSlip = 0, peakRoll = 0, topKmh = 0, latG = 0, wheelSpin = 0
  let airTime = 0
  for (let i = 0; i < n; i++) {
    car.step(DT, input, cols, ground, surf)
    peakSlip = Math.max(peakSlip, Math.abs(car.slipAngle))
    peakRoll = Math.max(peakRoll, Math.abs(car.rollAngle))
    topKmh = Math.max(topKmh, Math.abs(car.speed) * 3.6)
    latG = Math.max(latG, Math.abs(car.speed * (car.p.yawRate)) / 9.81)
    if (car.airborne) airTime += DT
    wheelSpin = Math.max(wheelSpin, ...car.wheelSkid)
    if (opts.until && opts.until(car)) break
  }
  return { peakSlip, peakRoll, topKmh, latG, wheelSpin, airTime }
}

const H = (type) => VEHICLE_TYPES[type].handling

// =========================================================================
console.log('\n1. GTA V handling profiles: launch, top speed, gearshifts')
// =========================================================================
for (const type of ['muscle', 'sports', 'pickup', 'super', 'sedan', 'suv', 'offroad', 'police']) {
  const h = H(type)
  const car = mk(type)
  let t100 = null, shifts = 0, lastGear = 1
  let topKmh = 0
  for (let i = 0; i < 60 * 40; i++) {
    car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
    if (car.gear !== lastGear) { shifts++; lastGear = car.gear }
    if (t100 === null && car.speed * 3.6 >= 100) t100 = (i + 1) * DT
    topKmh = Math.max(topKmh, car.speed * 3.6)
  }
  const gearsUsed = new Set()
  // rerun a short log for gears used
  const c2 = mk(type)
  for (let i = 0; i < 60 * 40; i++) {
    c2.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
    gearsUsed.add(c2.gear)
  }
  // GTA flat-vel is the gearing top speed; drag pulls the real top speed a
  // little under it, exactly like the game (~85-95 % of flat-vel).
  const flatKmh = h.maxFlatVel
  console.log(`       ${type.padEnd(8)} 0-100 ${t100 === null ? ' n/a ' : fmt(t100) + ' s'}  top ${fmt(topKmh, 0)} km/h (gearing ${flatKmh})  gears ${[...gearsUsed].sort((a, b) => a - b).join(',')}`)
  check(`${type}: reaches 100 km/h`, t100 !== null && t100 < 17, t100 ? `${fmt(t100)} s` : 'never')
  check(`${type}: top speed near gearing (75-100 % of flat-vel)`,
    topKmh > flatKmh * 0.75 && topKmh <= flatKmh + 2, `${fmt(topKmh, 0)} vs ${flatKmh}`)
  check(`${type}: uses its gearbox`, shifts >= Math.min(2, h.gears - 1), `${shifts} shifts`)
  check(`${type}: stays on its wheels at top speed`, !car.flipped)
}

// =========================================================================
console.log('\n2. braking (100 → 0 km/h), steering and steady-state cornering')
// =========================================================================
for (const type of ['muscle', 'sports', 'pickup', 'super', 'suv']) {
  const h = H(type)
  const car = mk(type)
  car.speed = 100 / 3.6
  const z0 = car.z
  let t = 0
  while (Math.abs(car.speed) > 0.2 && t < 20) {
    car.step(DT, { throttle: -1, steer: 0, handbrake: false }, [], flat, asphalt)
    t += DT
  }
  const dist = car.z - z0
  console.log(`       ${type.padEnd(8)} 100-0: ${fmt(t)} s over ${fmt(dist, 1)} m`)
  check(`${type}: brakes to a stop in a sane distance`, t < 9 && dist > 15 && dist < 120, `${fmt(dist, 1)} m`)

  // Steady-state cornering: hold a long right-hand circle at a constant
  // throttle and read the lateral acceleration the tyres actually hold.
  const cc = mk(type)
  cc.speed = 0
  // build up speed first
  for (let i = 0; i < 60 * 4; i++) cc.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
  let latG = 0
  for (let i = 0; i < 60 * 4; i++) {
    cc.step(DT, { throttle: 0.35, steer: 1, handbrake: false }, [], flat, asphalt)
    if (i > 60) latG = Math.max(latG, Math.abs(cc.speed * cc.p.yawRate) / 9.81)
  }
  console.log(`       ${type.padEnd(8)} cornering peak ${fmt(latG)} g at ${fmt(Math.abs(cc.speed) * 3.6, 0)} km/h (traction curve max ${h.tractionCurveMax} g)`)
  check(`${type}: corners inside its traction curve`,
    latG > 0.7 && latG <= h.tractionCurveMax * 1.1, `${fmt(latG)} g vs ${h.tractionCurveMax} g`)
  check(`${type}: a hard corner leans but does not flip`, !cc.flipped && Math.abs(cc.rollAngle) < CONFIG.car.physics.tipAngle,
    `lean ${fmt(deg(Math.abs(cc.rollAngle)), 1)}°`)
}

// =========================================================================
console.log('\n3. wheelspin, handbrake drift and recovery')
// =========================================================================
{
  // RWD muscle car: full throttle off the line spins the rear tyres.
  const muscle = mk('muscle')
  let maxSlipRatio = 0
  for (let i = 0; i < 60; i++) {
    muscle.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
    maxSlipRatio = Math.max(maxSlipRatio, ...muscle.p.wheelStates.map((w) => Math.abs(w.slipRatio)))
  }
  check('muscle car spins its rear tyres at launch', maxSlipRatio > 0.2, `peak slip ratio ${fmt(maxSlipRatio)}`)

  // Handbrake turns the car in: the tail steps out (slip angle opens up).
  const drift = mk('sports')
  drift.speed = 22
  for (let i = 0; i < 40; i++) drift.step(DT, { throttle: 0.2, steer: 1, handbrake: false }, [], flat, asphalt)
  const r = run(drift, 1.0, { throttle: 0.2, steer: 1, handbrake: true })
  console.log(`       handbrake: peak slip ${fmt(deg(r.peakSlip), 1)}°, still sliding ${fmt(deg(Math.abs(drift.slipAngle)), 1)}°`)
  check('handbrake breaks the rear loose into a slide', r.peakSlip > 0.22, `peak slip ${fmt(deg(r.peakSlip), 1)}°`)

  const slipAtRelease = Math.abs(drift.slipAngle)
  run(drift, 2.2, { throttle: 0, steer: 0, handbrake: false })
  console.log(`       released: slip ${fmt(deg(slipAtRelease), 1)}° → ${fmt(deg(Math.abs(drift.slipAngle)), 1)}° in 2.2 s`)
  check('the slide is recoverable by lifting off', Math.abs(drift.slipAngle) < Math.max(0.12, slipAtRelease * 0.4),
    `${fmt(deg(Math.abs(drift.slipAngle)), 1)}° left`)

  // Steering input is rate-limited (no snap left/right): the yaw response in
  // the first 0.1 s must be well under the settled yaw rate.
  const s = mk('sports')
  s.speed = 10
  let early = 0
  for (let i = 0; i < 6; i++) {
    s.step(DT, { throttle: 0, steer: 1, handbrake: false }, [], flat, asphalt)
    early = Math.max(early, Math.abs(s.yawRate))
  }
  let settled = 0
  for (let i = 0; i < 60; i++) {
    s.step(DT, { throttle: 0, steer: 1, handbrake: false }, [], flat, asphalt)
    if (i > 40) settled = Math.max(settled, Math.abs(s.yawRate))
  }
  check('the wheels take time to steer in (no snap)', early < settled * 0.8,
    `yaw rate ${fmt(early)} rad/s at 0.1 s vs ${fmt(settled)} settled`)
}

// =========================================================================
console.log('\n4. surfaces: asphalt vs sand (GTA materials.dat behaviour)')
// =========================================================================
{
  const roadTop = (() => {
    const c = mk('sports')
    for (let i = 0; i < 60 * 25; i++) c.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
    return c.speed * 3.6
  })()
  const sandTop = (() => {
    const c = mk('sports')
    for (let i = 0; i < 60 * 25; i++) c.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, sand)
    return c.speed * 3.6
  })()
  console.log(`       sports car top speed: asphalt ${fmt(roadTop, 0)} km/h · sand ${fmt(sandTop, 0)} km/h`)
  check('sand lowers the top speed', sandTop < roadTop * 0.95, `${fmt(sandTop, 0)} vs ${fmt(roadTop, 0)} km/h`)

  // Off-road class loses much less on sand than a sports car (tractionLossMult).
  const pickupSand = (() => {
    const c = mk('pickup')
    for (let i = 0; i < 60 * 25; i++) c.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, sand)
    return c.speed * 3.6
  })()
  const pickupRoad = (() => {
    const c = mk('pickup')
    for (let i = 0; i < 60 * 25; i++) c.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
    return c.speed * 3.6
  })()
  console.log(`       pickup top speed: asphalt ${fmt(pickupRoad, 0)} · sand ${fmt(pickupSand, 0)} km/h`)
  check('off-road pickup keeps more speed on sand than the sports car',
    pickupSand / pickupRoad > sandTop / roadTop, `${fmt((pickupSand / pickupRoad) * 100, 0)} % vs ${fmt((sandTop / roadTop) * 100, 0)} %`)

  // Grip on sand is lower: harder to pull lateral g.
  const cornerG = (surf) => {
    const c = mk('sports')
    for (let i = 0; i < 60 * 3; i++) c.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, surf)
    let g = 0
    for (let i = 0; i < 60 * 3; i++) {
      c.step(DT, { throttle: 0.35, steer: 1, handbrake: false }, [], flat, surf)
      g = Math.max(g, Math.abs(c.speed * c.p.yawRate) / 9.81)
    }
    return g
  }
  const gRoad = cornerG(asphalt), gSand = cornerG(sand)
  console.log(`       cornering grip: asphalt ${fmt(gRoad)} g · sand ${fmt(gSand)} g (table grip x${SURFACES.sand.grip})`)
  check('sand has less cornering grip than asphalt', gSand < gRoad * 0.92, `${fmt(gSand)} g vs ${fmt(gRoad)} g`)

  // Water bogs a car down almost immediately.
  const wet = mk('sports')
  wet.speed = 15
  const v0 = wet.speed
  run(wet, 2, { throttle: 0, steer: 0, handbrake: false }, { surface: () => 'water' })
  console.log(`       water: 54 km/h → ${fmt(wet.speed * 3.6, 0)} km/h in 2 s`)
  check('water drags a car to a crawl', wet.speed < v0 * 0.5, `${fmt(wet.speed * 3.6, 0)} km/h`)
}

// =========================================================================
console.log('\n5. suspension + ground handling')
// =========================================================================
{
  const car = mk('muscle')
  let yMin = 1e9, yMax = -1e9
  for (let i = 0; i < 60 * 3; i++) {
    car.step(DT, { throttle: 0, steer: 0, handbrake: true }, [], flat, asphalt)
    yMin = Math.min(yMin, car.y); yMax = Math.max(yMax, car.y)
  }
  check('parked car settles on its springs (no float/sink)', Math.abs(yMin) < 0.05 && Math.abs(yMax) < 0.05,
    `y ${fmt(yMin, 3)}..${fmt(yMax, 3)}`)

  // Parked with its own foot boxes in the shared collider list: no jitter.
  const pc = mk('pickup')
  const shared = []
  let drift = 0
  for (let i = 0; i < 60 * 3; i++) {
    pc.step(DT, { throttle: 0, steer: 0, handbrake: true }, shared, flat, asphalt)
    const boxes = pc.updateFootBoxes()
    if (shared.length < boxes.length || shared[shared.length - boxes.length] !== boxes[0]) shared.push(...boxes)
    drift = Math.max(drift, Math.hypot(pc.x, pc.z))
  }
  check('parked car ignores its own foot boxes (no self-jitter)', drift < 1e-9, `${fmt(drift * 1000, 5)} mm`)

  // Driving over a kerb: the suspension absorbs it and it keeps going.
  const kerb = (x, z) => (z > 20 && z < 26 ? 0.18 : 0)
  const kb = mk('suv')
  kb.placeAt(0, 0, 0, kerb)
  kb.engineOn = true
  let maxRoll = 0
  for (let i = 0; i < 60 * 5; i++) {
    kb.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], kerb, asphalt)
    maxRoll = Math.max(maxRoll, Math.abs(kb.rollAngle))
  }
  check('drives over a kerb without leaving the ground', kb.z > 30 && !kb.flipped && maxRoll < 0.5,
    `reached z=${fmt(kb.z, 0)}, peak roll ${fmt(deg(maxRoll), 1)}°`)

  // Ramp launch: leaves the ground and lands.
  const cliff = (x, z) => (z < 0 ? 0 : z < 30 ? (z / 30) * 4 : 0)
  const fl = mk('sports')
  fl.placeAt(0, -20, 0, cliff)
  fl.engineOn = true
  fl.speed = 32
  let air = 0, landed = false
  for (let i = 0; i < 60 * 6; i++) {
    fl.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], cliff, asphalt)
    if (fl.airborne) air += DT
    else if (air > 0) { landed = true; break }
  }
  console.log(`       ramp at 115 km/h: ${fmt(air)} s of air`)
  check('takes off off a ramp and lands', air > 0.3 && landed, `${fmt(air)} s airborne`)
}

// =========================================================================
console.log('\n5b. bridges: decks, piers and driving underneath')
// =========================================================================
{
  const rampGround = (x, z) => (z < 0 ? 0 : z < 40 ? (z / 40) * 6 : 6)
  const car = new Car(mockRig('sports'))
  car.placeAt(0, -40, 0, rampGround)
  car.engineOn = true
  car.speed = 25
  // A pier box whose top sits 0.85 m under the deck: road, not a wall.
  const pier = { minX: -6, maxX: 6, minZ: 8, maxZ: 12, height: rampGround(0, 10) - 0.85, base: 0, kind: 'bridge' }
  let minV = 99
  for (let i = 0; i < 60 * 4; i++) {
    car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [pier], rampGround, asphalt)
    if (car.z > 0) minV = Math.min(minV, car.speed)
  }
  check('a bridge pier hidden under the deck does not stop the car', minV > 20 && car.z > 40,
    `lowest speed on the ramp ${fmt(minV * 3.6, 0)} km/h, reached z=${fmt(car.z, 0)}`)
  check('drives up onto the deck', Math.abs(car.y - 6) < 0.35, `y=${fmt(car.y)} vs deck 6.00`)

  // Under a bridge: World.ground only returns a deck when refY is at deck
  // level, so a car driving below stays on the road.
  const under = (x, z, refY = Infinity) => {
    const deck = Math.abs(x) < 8 && Math.abs(z) < 60 ? 8 : -Infinity
    return deck > 0 && refY >= deck - 0.6 ? deck : 0
  }
  const t = new Car(mockRig('sports'))
  t.placeAt(0, -50, 0, (x, z) => under(x, z, 0))
  t.engineOn = true
  t.speed = 25
  let maxY = 0
  for (let i = 0; i < 60 * 4; i++) {
    t.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], (x, z, refY) => under(x, z, refY), asphalt)
    maxY = Math.max(maxY, t.y)
  }
  check('driving under a bridge does not launch it onto the deck', maxY < 1.0 && t.z > -20,
    `peak y=${fmt(maxY)} (deck is 8 m up)`)

  // Flat road at speed never launches it.
  const f = new Car(mockRig('muscle'))
  f.placeAt(0, 0, 0, flat)
  f.engineOn = true
  f.speed = 40
  let hops = 0
  for (let i = 0; i < 60 * 3; i++) {
    f.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
    if (f.airborne) hops++
  }
  check('stays glued to flat road at 144 km/h', hops === 0, `${hops} airborne frames`)
}

// =========================================================================
console.log('\n6. collisions')
// =========================================================================
{
  // A wall dead ahead: stop, take damage.
  const car = mk('muscle')
  const wall = { minX: -5, maxX: 5, minZ: 8, maxZ: 12, height: 10 }
  for (let i = 0; i < 60 * 5; i++) car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [wall], flat, asphalt)
  check('stops at a wall instead of driving through',
    car.z < 8 - car.p.bodyWidth * 0.5 + 0.1 && Math.abs(car.speed) < 4,
    `z=${fmt(car.z)} (wall 8), speed ${fmt(car.speed * 3.6, 0)} km/h`)
  check('a hard wall hit damages the car', car.damaged > 0.02, `damage ${fmt(car.damaged)}`)

  // Clip a wall with the front corner at speed: the tail swings round.
  const clip = mk('muscle')
  const corner = { minX: 0.75, maxX: 6, minZ: 10, maxZ: 14, height: 2 }
  let yawPeak = 0, yawBefore = 0
  for (let i = 0; i < 60 * 4; i++) {
    clip.step(DT, { throttle: 0.6, steer: 0.15, handbrake: false }, [corner], flat, asphalt)
    yawBefore = clip.yaw
    yawPeak = Math.max(yawPeak, Math.abs(clip.p.yawRate))
  }
  check('a corner hit spins the car (off-centre impulse)', yawPeak > 0.4, `peak yaw rate ${fmt(yawPeak)} rad/s`)

  // Car vs car: the pickup rams the lighter sports car.
  const a = mk('pickup') // 2400 kg
  const b = mk('sports') // 1400 kg
  a.placeAt(0, 0, 0, flat)
  b.placeAt(0, 4.0, 0, flat)
  a.speed = 14
  const impulse = resolveCarPair(a, b)
  check('car-vs-car collision resolves with an impulse', impulse > 1000, `${fmt(impulse, 0)} N·s`)
  check('the heavy pickup loses less speed than the light sports car',
    b.p.vz > a.p.vz, `pickup ${fmt(a.p.vz, 1)} m/s, sports ${fmt(b.p.vz, 1)} m/s`)
  check('both cars take collision damage', a.damaged > 0 && b.damaged > 0.1,
    `${fmt(a.damaged)} / ${fmt(b.damaged)}`)
  check('car-vs-car separates the bodies', Math.hypot(a.x - b.x, a.z - b.z) > 3.2,
    `${fmt(Math.hypot(a.x - b.x, a.z - b.z))} m apart`)
}

// =========================================================================
console.log('\n7. rollover + righting')
// =========================================================================
{
  const car = mk('suv')
  car.placeAt(0, 0, 0, flat)
  car.engineOn = true
  car.speed = 26
  const kerb = { minX: 0.55, maxX: 4, minZ: 12, maxZ: 16, height: 1.4, base: 0 }
  for (let i = 0; i < 60 * 3 && !car.flipped; i++) {
    car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [kerb], flat, asphalt)
  }
  check('a sideways hit at speed can roll it over', car.flipped, `rolled ${fmt(deg(Math.abs(car.rollAngle)), 0)}°`)
  const before = car.speed
  for (let i = 0; i < 120; i++) car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
  check('a car on its roof cannot be driven', Math.abs(car.speed) < 0.2, `${fmt(before * 3.6, 0)} → ${fmt(car.speed * 3.6, 0)} km/h`)
  let tries = 0, ok = false
  while (tries < 40 && !ok) { tries++; ok = car.tryRightUp() }
  check('shoving rights it (often takes more than one go)', ok, `${tries} tries`)
  for (let i = 0; i < 90; i++) car.step(DT, { throttle: 0, steer: 0, handbrake: false }, [], flat, asphalt)
  check('the shove puts it back on its wheels', !car.flipped && Math.abs(car.rollAngle) < 0.15,
    `roll ${fmt(deg(car.rollAngle), 1)}°`)
  for (let i = 0; i < 120; i++) car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
  check('...and it drives again', car.speed > 5, `${fmt(car.speed * 3.6, 0)} km/h`)
}

// =========================================================================
console.log('\n8. network state round-trip (client adopts the host car)')
// =========================================================================
{
  const host = mk('muscle')
  host.speed = 20
  run(host, 0.5, { throttle: 1, steer: 0.4, handbrake: false })
  const client = new Car(mockRig('muscle'))
  client.placeAt(0, 0, 0, flat)
  client.setNetState(host.x, host.y, host.z, host.yaw, host.speed)
  client.setRoll(host.rollAngle, host.pitchAngle)
  client.setDrive(host.gear, host.rpm, host.steerAngle)
  client.setLampLevels(host.brakeLamps, host.headlights)
  client.syncRig()
  check('client car adopts position, heading, attitude and drivetrain',
    Math.abs(client.x - host.x) < 1e-9 && Math.abs(client.z - host.z) < 1e-9 &&
    Math.abs(client.yaw - host.yaw) < 1e-9 && Math.abs(client.rollAngle - host.rollAngle) < 1e-9 &&
    client.gear === host.gear,
    `x ${fmt(client.x)}, yaw ${fmt(client.yaw)}, gear ${client.gear}`)
}

console.log(failures === 0 ? '\nALL VEHICLE PHYSICS CHECKS PASSED' : `\n${failures} VEHICLE CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
