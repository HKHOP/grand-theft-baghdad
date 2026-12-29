#!/usr/bin/env node
/**
 * Headless verification for the vehicle feature (no browser, no rendering).
 *
 * Compiles the REAL modules with esbuild and measures:
 *   1. seating geometry  — does the seated rig actually sit in the seat, with
 *                          both hands on the steering rim, the right hand on
 *                          the START button when reaching, and the body inside
 *                          the cabin (no head through the roof, no feet
 *                          through the floor, no legs through the dash)?
 *   2. car physics       — 0→100 km/h, top speed, braking distance, turning
 *                          radius, and "engine off = it does not move".
 *   3. enter sequence    — runs the real CarEntry over the real Character and
 *                          asserts the beats happen in order and end with the
 *                          engine running, the door shut and the driver
 *                          seated, then drives it and checks it moves.
 *
 * Run: node scripts/test-car.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    rig: 'src/game/character/buildCharacter.ts',
    seat: 'src/game/character/seatPose.ts',
    char: 'src/game/character/Character.ts',
    car: 'src/game/vehicle/Car.ts',
    entry: 'src/game/vehicle/CarEntry.ts',
    model: 'src/game/vehicle/CarModel.ts',
  },
  outdir: outDir,
  // `import x from './charger.glb?url'` is a Vite asset URL — stub it so the
  // rig builder can be bundled for the headless checks.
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
const { buildCharacter } = require(path.join(outDir, 'rig.cjs'))
const { applySeatPose, makeSeatRig } = require(path.join(outDir, 'seat.cjs'))
const { Character } = require(path.join(outDir, 'char.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const { CarEntry } = require(path.join(outDir, 'entry.cjs'))
const { buildCarRig, cloneCarLights } = require(path.join(outDir, 'model.cjs'))
const { GLTFLoader } = require('three/examples/jsm/loaders/GLTFLoader.js')

const A = CONFIG.car.anchors
let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}
const fmt = (n, d = 3) => Number(n).toFixed(d)

/** A stand-in car rig: plain groups positioned exactly like the GLB's. */
function mockRig() {
  const root = new THREE.Group()
  const tilt = new THREE.Group()
  root.add(tilt)
  const door = new THREE.Group()
  door.position.set(A.doorHinge.x, 0, A.doorHinge.z)
  tilt.add(door)
  const steer = new THREE.Group()
  steer.position.set(A.steer.x, A.steer.y, A.steer.z)
  tilt.add(steer)
  const seat = new THREE.Group()
  seat.position.set(A.seat.x, A.seat.y, A.seat.z)
  tilt.add(seat)
  const wheels = [[0.85, 0.373, 1.517], [-0.85, 0.373, 1.517], [0.85, 0.373, -1.52], [-0.85, 0.373, -1.52]]
    .map((p, i) => {
      const pivot = new THREE.Group()
      pivot.position.set(p[0], p[1], p[2])
      const spin = new THREE.Group()
      pivot.add(spin)
      root.add(pivot)
      return { pivot, spin, front: i < 2 }
    })
  return {
    root, tilt, door, steer, seat, wheels,
    gripL: new THREE.Vector3(), gripR: new THREE.Vector3(),
    starter: new THREE.Vector3(A.starter.x, A.starter.y, A.starter.z),
    lights: { brake: [], head: [] },
    dispose() {},
  }
}

/** Put a rig in "car space": root → tilt → seat → character group. */
function seatedRig() {
  const rig = buildCharacter(0x2e7d6b)
  const carRoot = new THREE.Group()
  const tilt = new THREE.Group()
  carRoot.add(tilt)
  const seat = new THREE.Group()
  seat.position.set(A.seat.x, A.seat.y, A.seat.z)
  tilt.add(seat)
  seat.add(rig.group)
  rig.group.position.set(0, 0, 0)
  return { rig, carRoot }
}

function handWorld(rig, which) {
  const o = which === 'L' ? rig.handL : rig.handR
  return o.getWorldPosition(new THREE.Vector3())
}

// =========================================================================
// 1. SEATING GEOMETRY
// =========================================================================
console.log('\n1. seated driver geometry (measured against the GLB anchors)')
{
  const seatRig = makeSeatRig()
  const { rig, carRoot } = seatedRig()
  applySeatPose(rig, { blend: 1, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0.06 }, seatRig)
  carRoot.updateMatrixWorld(true)

  // Hands on the rim
  const hl = handWorld(rig, 'L')
  const hr = handWorld(rig, 'R')
  // The rig names limbs by X sign (armL is at −X = the driver's RIGHT hand).
  const rimMinusX = seatRig.gripR.clone().add(new THREE.Vector3(A.seat.x, A.seat.y, A.seat.z))
  const rimPlusX = seatRig.gripL.clone().add(new THREE.Vector3(A.seat.x, A.seat.y, A.seat.z))
  check('driver hand (right, −X) on the rim', hl.distanceTo(rimMinusX) < 0.03,
    `${fmt(hl.distanceTo(rimMinusX) * 100, 1)} cm from its grip`)
  check('driver hand (left, +X) on the rim', hr.distanceTo(rimPlusX) < 0.03,
    `${fmt(hr.distanceTo(rimPlusX) * 100, 1)} cm from its grip`)

  // Body fits the cabin
  const box = new THREE.Box3().setFromObject(rig.group)
  const size = box.getSize(new THREE.Vector3())
  check('head clears the roof', box.max.y < 1.36, `top of head at y=${fmt(box.max.y)} (roof 1.49, headliner ~1.38)`)
  check('feet above the floor', box.min.y > 0.08, `lowest point y=${fmt(box.min.y)}`)
  const hipsW = rig.hips.getWorldPosition(new THREE.Vector3())
  check('pelvis on the cushion', hipsW.y > 0.6 && hipsW.y < 0.68,
    `hip pivot y=${fmt(hipsW.y)} (cushion top 0.53 + thigh radius)`)
  check('knees stay behind the dash', box.max.z < 0.62, `front of body z=${fmt(box.max.z)} (dash 0.6)`)
  check('body inside the cabin width', box.min.x > 0.1 && box.max.x < 0.75,
    `x ${fmt(box.min.x)}..${fmt(box.max.x)}`)
  console.log(`       body box: x ${fmt(box.min.x)}..${fmt(box.max.x)}  y ${fmt(box.min.y)}..${fmt(box.max.y)}  z ${fmt(box.min.z)}..${fmt(box.max.z)}  (${fmt(size.y)} m tall seated)`)

  // Reach for the START button
  applySeatPose(rig, { blend: 1, tuck: 0, reach: 1, twist: 0, steer: 0, lean: 0.4 }, seatRig)
  carRoot.updateMatrixWorld(true)
  const hr2 = handWorld(rig, 'L')
  const btn = new THREE.Vector3(A.starter.x, A.starter.y, A.starter.z)
  const d = hr2.distanceTo(btn)
  check('right hand reaches the START button', d < 0.05, `${fmt(d * 100, 1)} cm from the button`)

  // The hands turn with the wheel (steer 90°): they must rotate about the axis.
  applySeatPose(rig, { blend: 1, tuck: 0, reach: 0, twist: 0, steer: 1.2, lean: 0.06 }, seatRig)
  carRoot.updateMatrixWorld(true)
  const hl3 = handWorld(rig, 'L')
  const centre = new THREE.Vector3(A.steer.x, A.steer.y, A.steer.z)
  const r0 = hl.distanceTo(centre)
  const r1 = hl3.distanceTo(centre)
  check('hands ride the rim while steering', Math.abs(r1 - r0) < 0.03 && hl3.distanceTo(hl) > 0.05,
    `rim distance ${fmt(r0)} → ${fmt(r1)}, hand moved ${fmt(hl3.distanceTo(hl) * 100, 1)} cm`)
}

// =========================================================================
// 2. CAR PHYSICS
// =========================================================================
console.log('\n2. car physics (1/60 s fixed steps, flat ground)')
{
  const flat = () => 0
  const mk = () => new Car(mockRig())
  const DT = 1 / 60

  const car = mk()
  car.placeAt(0, 0, 0, flat)
  // Engine off: full throttle must do nothing.
  for (let i = 0; i < 120; i++) car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat)
  check('engine off ignores the throttle', Math.abs(car.speed) < 1e-6 && car.z === 0, `speed ${fmt(car.speed)}`)

  car.engineOn = true
  let t100 = null
  for (let i = 0; i < 60 * 20; i++) {
    car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat)
    if (t100 === null && car.speed * 3.6 >= 100) t100 = (i + 1) * DT
  }
  console.log(`       0-100 km/h in ${t100 === null ? 'n/a' : fmt(t100, 2)} s, top speed ${fmt(car.speed * 3.6, 1)} km/h after 20 s`)
  check('accelerates to 100 km/h', t100 !== null && t100 < 12, `${fmt(t100, 2)} s`)
  check('top speed is capped at the config max', car.speed <= CONFIG.car.maxSpeed + 1e-6,
    `${fmt(car.speed * 3.6, 1)} km/h vs ${fmt(CONFIG.car.maxSpeed * 3.6, 1)} km/h cap`)

  // Braking from 100 km/h
  const brakeCar = mk()
  brakeCar.placeAt(0, 0, 0, flat)
  brakeCar.engineOn = true
  brakeCar.speed = 100 / 3.6
  const z0 = brakeCar.z
  let t = 0
  while (Math.abs(brakeCar.speed) > 0.2 && t < 20) {
    brakeCar.step(DT, { throttle: -1, steer: 0, handbrake: false }, [], flat)
    t += DT
  }
  const stopDist = brakeCar.z - z0
  console.log(`       100-0 km/h: ${fmt(t, 2)} s over ${fmt(stopDist, 1)} m`)
  check('brakes to a stop', t < 6 && stopDist > 3 && stopDist < 90, `${fmt(stopDist, 1)} m`)

  // Turning circle at 15 m/s with full lock
  const tc = mk()
  tc.placeAt(0, 0, 0, flat)
  tc.engineOn = true
  tc.speed = 15
  let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9
  for (let i = 0; i < 60 * 6; i++) {
    tc.step(DT, { throttle: 0, steer: 1, handbrake: false }, [], flat)
    minX = Math.min(minX, tc.x); maxX = Math.max(maxX, tc.x)
    minZ = Math.min(minZ, tc.z); maxZ = Math.max(maxZ, tc.z)
  }
  const diameter = Math.max(maxX - minX, maxZ - minZ)
  console.log(`       full-lock circle at 15 m/s: ~${fmt(diameter, 1)} m across`)
  check('steers in a sane turning circle', diameter > 8 && diameter < 45, `${fmt(diameter, 1)} m`)

  // Reverse
  const rc = mk()
  rc.placeAt(0, 0, 0, flat)
  rc.engineOn = true
  for (let i = 0; i < 60 * 5; i++) rc.step(DT, { throttle: -1, steer: 0, handbrake: false }, [], flat)
  check('reverses', rc.speed < -2 && rc.z < -1, `speed ${fmt(rc.speed, 1)} m/s, z ${fmt(rc.z, 1)}`)

  // Parked, with its OWN pedestrian-blocking boxes in the shared collider
  // list (that is exactly how Cars.step() runs it in game). It must not
  // move a millimetre: resolving against its own footprint box shoved it
  // out of one box and into the next, every frame — a two-position flicker.
  const pc = mk()
  pc.placeAt(0, 0, 0, flat)
  const shared = []
  let drift = 0, yDrift = 0
  for (let i = 0; i < 60 * 3; i++) {
    pc.step(DT, { throttle: 0, steer: 0, handbrake: true }, shared, flat)
    // mimic Cars.attachFootBoxes(): same box objects live in the colliders list
    const boxes = pc.updateFootBoxes()
    if (shared.length < boxes.length || shared[shared.length - boxes.length] !== boxes[0]) shared.push(...boxes)
    drift = Math.max(drift, Math.hypot(pc.x, pc.z))
    yDrift = Math.max(yDrift, Math.abs(pc.y))
  }
  check('parked car ignores its own foot boxes (no self-jitter)', drift < 1e-9 && yDrift < 1e-9,
    `drift ${fmt(drift * 1000, 4)} mm over 3 s with ${shared.length} shared colliders`)

  // Collision: a building box dead ahead must stop it
  const cc = mk()
  cc.placeAt(0, 0, 0, flat)
  cc.engineOn = true
  const wall = { minX: -5, maxX: 5, minZ: 8, maxZ: 12, height: 10 }
  for (let i = 0; i < 60 * 6; i++) cc.step(DT, { throttle: 1, steer: 0, handbrake: false }, [wall], flat)
  check('stops at a wall instead of driving through it', cc.z < 8 - CONFIG.car.bodyRadius + 0.05 && Math.abs(cc.speed) < 3,
    `stopped at z=${fmt(cc.z)} (wall at 8), speed ${fmt(cc.speed, 1)} m/s`)
}

// =========================================================================
// 2b. HANDLING: grip-limited steering, drift entry and recovery
// =========================================================================
console.log('\n2b. handling (does it behave like a car you can lose?)')
{
  const DT = 1 / 60
  const flat = () => 0
  const deg = (r) => (r * 180) / Math.PI
  const mkCar = (speed) => {
    const c = new Car(mockRig())
    c.placeAt(0, 0, 0, flat)
    c.engineOn = true
    c.speed = speed
    c.travelYaw = 0
    return c
  }
  /** Hold an input for `t` seconds; return the path bbox + peak slip. */
  const run = (car, t, inp) => {
    let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9, peakSlip = 0
    const n = Math.round(t / DT)
    for (let i = 0; i < n; i++) {
      car.step(DT, inp, [], flat)
      minX = Math.min(minX, car.x); maxX = Math.max(maxX, car.x)
      minZ = Math.min(minZ, car.z); maxZ = Math.max(maxZ, car.z)
      peakSlip = Math.max(peakSlip, Math.abs(car.slipAngle))
    }
    return { minX, maxX, minZ, maxZ, peakSlip, width: Math.max(maxX - minX, maxZ - minZ) }
  }

  // --- steering lock vs speed: the faster you go, the wider it turns -----
  const slow = mkCar(12)
  const slowR = run(slow, 5, { throttle: 0, steer: 1, handbrake: false })
  const fast = mkCar(32)
  const fastR = run(fast, 5, { throttle: 0, steer: 1, handbrake: false })
  console.log(`       full lock: 12 m/s → ${fmt(slowR.width, 1)} m across · 32 m/s → ${fmt(fastR.width, 1)} m across`)
  check('high speed turns much wider than low speed (not instant)', fastR.width > slowR.width * 1.8,
    `${fmt(fastR.width, 1)} m vs ${fmt(slowR.width, 1)} m`)

  // --- the wheels take time to move: no snap left-right ------------------
  const snapCar = mkCar(8)
  let yaw0 = snapCar.yaw
  run(snapCar, 0.05, { throttle: 0, steer: 1, handbrake: false })
  const early = Math.abs(snapCar.yaw - yaw0) / 0.05
  const steadyCar = mkCar(8)
  run(steadyCar, 0.8, { throttle: 0, steer: 1, handbrake: false })
  const y1 = steadyCar.yaw
  run(steadyCar, 0.05, { throttle: 0, steer: 1, handbrake: false })
  const steady = Math.abs(steadyCar.yaw - y1) / 0.05
  console.log(`       yaw rate 50 ms after a full-lock input: ${fmt(deg(early), 1)}°/s vs ${fmt(deg(steady), 1)}°/s settled`)
  check('steering ramps in, it does not snap', early < steady * 0.7, `${fmt(deg(early), 1)}°/s vs ${fmt(deg(steady), 1)}°/s`)

  // --- yaw rate is capped by grip (v × yawRate ≤ gripLat) ---------------
  const capCar = mkCar(40)
  run(capCar, 0.6, { throttle: 0, steer: 1, handbrake: false })
  const cy = capCar.yaw
  run(capCar, 0.05, { throttle: 0, steer: 1, handbrake: false })
  const latAcc = Math.abs(capCar.yaw - cy) / 0.05 * Math.abs(capCar.speed)
  console.log(`       lateral acceleration at 40 m/s full lock: ${fmt(latAcc, 1)} m/s² (grip limit ${CONFIG.car.gripLat})`)
  check('lateral acceleration is capped by the tyres', latAcc < CONFIG.car.gripLat * 1.15,
    `${fmt(latAcc, 1)} vs ${CONFIG.car.gripLat} m/s²`)

  // --- planted grip turn: almost no slip --------------------------------
  const planted = mkCar(25)
  const pR = run(planted, 2, { throttle: 0.4, steer: 1, handbrake: false })
  check('a normal corner stays planted', deg(pR.peakSlip) < 9, `peak slip ${fmt(deg(pR.peakSlip), 1)}°`)

  // --- handbrake drift: the tail comes out ------------------------------
  const drift = mkCar(25)
  run(drift, 0.6, { throttle: 0, steer: 1, handbrake: false }) // get the wheels turned in
  const dR = run(drift, 1.0, { throttle: 0.3, steer: 1, handbrake: true })
  console.log(`       handbrake entry: peak slip ${fmt(deg(dR.peakSlip), 1)}°, sliding at ${fmt(deg(Math.abs(drift.slipAngle)), 1)}°, speed ${fmt(drift.speed * 3.6, 0)} km/h`)
  check('handbrake breaks the rear loose into a slide', dR.peakSlip > 0.3, `peak slip ${fmt(deg(dR.peakSlip), 1)}°`)

  // --- and it can be caught: lift off, straighten, grip returns ----------
  const recover = mkCar(25)
  run(recover, 0.6, { throttle: 0, steer: 1, handbrake: false })
  run(recover, 1.0, { throttle: 0.3, steer: 1, handbrake: true })
  const slipAtRelease = Math.abs(recover.slipAngle)
  run(recover, 2.0, { throttle: 0, steer: 0, handbrake: false })
  console.log(`       after releasing: slip ${fmt(deg(slipAtRelease), 1)}° → ${fmt(deg(Math.abs(recover.slipAngle)), 1)}° in 2 s`)
  check('a slide is recoverable by lifting off', Math.abs(recover.slipAngle) < slipAtRelease * 0.35 && Math.abs(recover.slipAngle) < 0.12,
    `${fmt(deg(Math.abs(recover.slipAngle)), 1)}° left`)

  // --- power slide: booting it mid-corner loosens the rear a little ------
  const power = mkCar(25)
  run(power, 0.6, { throttle: 0, steer: 1, handbrake: false })
  const pw = run(power, 1.5, { throttle: 1, steer: 1, handbrake: false })
  console.log(`       full throttle mid-corner: peak slip ${fmt(deg(pw.peakSlip), 1)}°`)
  check('full throttle mid-corner loosens the rear (power slide)', pw.peakSlip > 0.12 && pw.peakSlip < 0.9,
    `peak slip ${fmt(deg(pw.peakSlip), 1)}°`)
}

// =========================================================================
// 2c. RAMPS, BRIDGE DECKS AND AIR
// =========================================================================
console.log('\n2c. ramps / bridge decks (momentum must survive, and it can fly)')
{
  const DT = 1 / 60
  const mk = () => new Car(mockRig())

  // A bridge approach: 40 m ramp up to a 6 m deck. A pier box sits under the
  // ramp with its top 0.85 m below the deck — exactly like the real bridges
  // (DECK_SKIRT). It used to read as a wall and stop the car dead.
  const rampGround = (x, z) => (z < 0 ? 0 : z < 40 ? (z / 40) * 6 : 6)
  const car = mk()
  car.placeAt(0, -40, 0, rampGround)
  car.engineOn = true
  car.speed = 25
  // A pier at z = 10: its top is DECK_SKIRT (0.85 m) under the deck there.
  const pier = { minX: -6, maxX: 6, minZ: 8, maxZ: 12, height: rampGround(0, 10) - 0.85, base: 0, kind: 'bridge' }
  let minV = 99
  for (let i = 0; i < 60 * 4; i++) {
    car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [pier], rampGround)
    if (car.z > 0) minV = Math.min(minV, car.speed)
  }
  check('bridge pier hidden under the deck does not stop the car', minV > 20 && car.z > 40,
    `lowest speed on the way up ${fmt(minV * 3.6, 0)} km/h, reached z=${fmt(car.z, 0)} y=${fmt(car.y, 2)}`)
  check('drives up onto the deck', Math.abs(car.y - 6) < 0.3, `y=${fmt(car.y, 2)} vs deck 6.00`)

  // A ramp that ends in a drop: the car must leave the ground and fly.
  const cliff = (x, z) => (z < 0 ? 0 : z < 30 ? (z / 30) * 4 : 0)
  const flyer = mk()
  flyer.placeAt(0, -20, 0, cliff)
  flyer.engineOn = true
  flyer.speed = 32
  let airTime = 0, peakAir = 0, landed = false
  for (let i = 0; i < 60 * 6; i++) {
    flyer.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], cliff)
    if (flyer.airborne) {
      airTime += DT
      peakAir = Math.max(peakAir, flyer.y - cliff(flyer.x, flyer.z))
    } else if (airTime > 0) { landed = true; break }
  }
  console.log(`       ramp launch at 115 km/h: ${fmt(airTime, 2)} s of air, peak ${fmt(peakAir, 2)} m above the ground`)
  check('takes off off the end of a ramp and lands', airTime > 0.35 && landed, `${fmt(airTime, 2)} s airborne`)
  check('lands back on the ground', landed && !flyer.airborne && Math.abs(flyer.y - cliff(flyer.x, flyer.z)) < 0.1)

  // Driving UNDER a bridge: the deck is 8 m up. World.ground only hands
  // back a deck when you are at deck level (refY), so the car must stay on
  // the road below it — it used to be flung up on top of the deck.
  const under = (x, z, refY = Infinity) => {
    const base = 0
    const deck = Math.abs(x) < 8 && Math.abs(z) < 60 ? 8 : -Infinity
    return deck > base && refY >= deck - 0.6 ? deck : base
  }
  const tunneler = mk()
  tunneler.placeAt(0, -50, 0, (x, z) => under(x, z, 0))
  tunneler.engineOn = true
  tunneler.speed = 25
  let maxY = 0
  for (let i = 0; i < 60 * 4; i++) {
    // replicate World.ground's refY rule by passing the car's own height
    const g = (x, z, refY = Infinity) => under(x, z, refY)
    tunneler.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], g)
    maxY = Math.max(maxY, tunneler.y)
  }
  check('driving under a bridge does not launch it onto the deck', maxY < 1.0 && tunneler.z > -20,
    `peak y=${fmt(maxY, 2)} (deck is 8 m up), reached z=${fmt(tunneler.z, 0)}`)

  // ...and flat road never launches it (no phantom hops).
  const flatCar = mk()
  flatCar.placeAt(0, 0, 0, () => 0)
  flatCar.engineOn = true
  flatCar.speed = 40
  let hops = 0
  for (let i = 0; i < 60 * 3; i++) {
    flatCar.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], () => 0)
    if (flatCar.airborne) hops++
  }
  check('stays glued to flat road at 144 km/h', hops === 0, `${hops} airborne frames`)
}

// =========================================================================
// 2d. ROLLOVER: it can flip, and a shove puts it back on its wheels
// =========================================================================
console.log('\n2d. rollover')
{
  const DT = 1 / 60
  const flat = () => 0
  const mk = () => new Car(mockRig())

  // Hard cornering at the grip limit must NOT flip it (lean only).
  const corner = mk()
  corner.placeAt(0, 0, 0, flat)
  corner.engineOn = true
  corner.speed = 25
  let peakRoll = 0
  for (let i = 0; i < 60 * 3; i++) {
    corner.step(DT, { throttle: 0, steer: 1, handbrake: false }, [], flat)
    peakRoll = Math.max(peakRoll, Math.abs(corner.roll))
  }
  check('a hard corner leans but does not flip', !corner.flipped && peakRoll < CONFIG.car.tipAngle,
    `peak lean ${fmt((peakRoll * 180) / Math.PI, 1)}° (tip at ${fmt((CONFIG.car.tipAngle * 180) / Math.PI, 0)}°)`)

  // A sideways hit at speed trips it over.
  const hitCar = mk()
  hitCar.placeAt(0, 0, 0, flat)
  hitCar.engineOn = true
  hitCar.speed = 26
  // Wall clipping the car's right side, 12 m ahead.
  const kerb = { minX: 0.55, maxX: 4, minZ: 12, maxZ: 16, height: 1.4, base: 0 }
  for (let i = 0; i < 60 * 3 && !hitCar.flipped; i++) {
    hitCar.step(DT, { throttle: 1, steer: 0, handbrake: false }, [kerb], flat)
  }
  check('a sideways hit at speed flips the car over', hitCar.flipped,
    `rolled ${fmt((Math.abs(hitCar.roll) * 180) / Math.PI, 0)}°`)

  // Upside down: the throttle does nothing, and the body sits on its roof.
  const beforeSpeed = hitCar.speed
  for (let i = 0; i < 120; i++) hitCar.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat)
  check('a car on its roof cannot be driven', Math.abs(hitCar.speed) < 1e-6,
    `speed ${fmt(beforeSpeed * 3.6, 0)} → ${fmt(hitCar.speed * 3.6, 0)} km/h`)
  check('the flipped body rides up on its side/roof', hitCar.y > 0.6 && hitCar.y <= CONFIG.car.roofHeight + 0.1,
    `y=${fmt(hitCar.y, 2)} m (roof height ${CONFIG.car.roofHeight})`)

  // Shoving it: usually takes more than one go, and it succeeds in the end.
  let tries = 0
  let ok = false
  while (tries < 40 && !ok) { tries++; ok = hitCar.tryRightUp() }
  check('it takes a shove (often more than one) to right it', ok && tries >= 1,
    `${tries} tr(ies) at ${CONFIG.car.flipBackChance * 100}% each`)
  for (let i = 0; i < 90; i++) hitCar.step(DT, { throttle: 0, steer: 0, handbrake: false }, [], flat)
  check('the shove puts it back on its wheels', !hitCar.flipped && Math.abs(hitCar.roll) < 0.1,
    `roll ${fmt((hitCar.roll * 180) / Math.PI, 1)}°`)
  for (let i = 0; i < 120; i++) hitCar.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat)
  check('...and it drives again', hitCar.speed > 8, `${fmt(hitCar.speed * 3.6, 0)} km/h after 2 s`)

  // Failed shoves rock it back onto the roof instead of half-righting it.
  const stuck = mk()
  stuck.placeAt(0, 0, 0, flat)
  stuck.engineOn = true
  stuck.speed = 26
  for (let i = 0; i < 60 * 3 && !stuck.flipped; i++) {
    stuck.step(DT, { throttle: 1, steer: 0, handbrake: false }, [kerb], flat)
  }
  // Force a failed attempt (Math.random high), then let it settle.
  const rnd = Math.random
  Math.random = () => 0.99
  const failed = stuck.tryRightUp()
  Math.random = rnd
  for (let i = 0; i < 120; i++) stuck.step(DT, { throttle: 0, steer: 0, handbrake: false }, [], flat)
  // A flipped car must REST on whatever it is sitting on — including a
  // bridge deck 8 m up. The roll-lift used to be read as "airborne", so the
  // car fell, re-lifted and looped forever.
  const deckCar = mk()
  const deckGround = (x, z, refY = Infinity) => (refY >= 8 - 0.6 ? 8 : 0)
  deckCar.placeAt(0, 0, 0, (x, z) => deckGround(x, z, 8))
  deckCar.engineOn = true
  deckCar.speed = 26
  const deckWall = { minX: 0.55, maxX: 4, minZ: 12, maxZ: 16, height: 9.4, base: 7 }
  for (let i = 0; i < 60 * 3 && !deckCar.flipped; i++) {
    deckCar.step(DT, { throttle: 1, steer: 0, handbrake: false }, [deckWall], (x, z) => deckGround(x, z, deckCar.y))
  }
  let minY = 1e9, maxY = -1e9, flips = 0
  let wasAir = false
  for (let i = 0; i < 60 * 4; i++) {
    deckCar.step(DT, { throttle: 0, steer: 0, handbrake: false }, [], (x, z) => deckGround(x, z, deckCar.y))
    minY = Math.min(minY, deckCar.y); maxY = Math.max(maxY, deckCar.y)
    if (deckCar.airborne && !wasAir) flips++
    wasAir = deckCar.airborne
  }
  check('a flipped car rests on a bridge deck (no fall/teleport loop)',
    deckCar.flipped && maxY - minY < 0.05 && flips === 0,
    `y ${fmt(minY, 2)}..${fmt(maxY, 2)} m over 4 s, ${flips} take-offs`)

  check('a failed shove leaves it on its roof', !failed && stuck.flipped,
    `roll ${fmt((Math.abs(stuck.roll) * 180) / Math.PI, 0)}°`)
}

// =========================================================================
// 3. ENTER SEQUENCE
// =========================================================================
console.log('\n3. get-in choreography (real CarEntry + real Character)')
{
  const DT = 1 / 60
  const flat = () => 0
  const cols = []
  const char = new Character('Driver', 0x2e7d6b, cols, flat, null)
  const rig = mockRig()
  const car = new Car(rig)
  const scene = new THREE.Scene()
  car.placeAt(0, 0, 0, flat)
  scene.add(rig.root)
  scene.add(char.group)

  // Start 2 m away from the driver's door, on the kerb side.
  char.spawn(A.seat.x + 3.4, A.seat.z, Math.PI)

  const entry = new CarEntry()
  const seen = []
  let engineAt = null
  entry.onEngineStart = () => { engineAt = t }
  entry.startEnter({ car, char, scene, ground: flat })

  let t = 0
  let drivingAt = null
  let peakTop = -9
  let peakZ = -9
  const _bb = new THREE.Box3()
  for (let i = 0; i < 60 * 12; i++) {
    entry.update(DT, { steer: 0 })
    car.step(DT, { throttle: 0, steer: 0, handbrake: true }, cols, flat)
    t += DT
    // Clearance through the whole climb: nothing may go through the roof
    // (headliner ~1.38) or the dash (z = 0.6) while getting in.
    if (entry.phase === 'climb' || entry.phase === 'settle') {
      rig.root.updateMatrixWorld(true)
      _bb.setFromObject(char.group)
      // Only where the cabin actually is: outside the sill (x > 0.6) the
      // character is in the open doorway, with no roof or dash overhead.
      const rootX = char.group.position.x + A.seat.x
      if (rootX < 0.62) {
        if (_bb.max.z > peakZ) {
          peakZ = _bb.max.z
          if (process.env.TRACE) {
            const parts = ['head', 'chest', 'handL', 'handR', 'footL', 'footR', 'shinL', 'shinR', 'legL', 'legR']
            const off = parts.map((k) => `${k} z=${fmt(char.rig[k].getWorldPosition(new THREE.Vector3()).z, 2)} y=${fmt(char.rig[k].getWorldPosition(new THREE.Vector3()).y, 2)}`).join(' | ')
            console.log(`        z peak ${fmt(_bb.max.z)} at t=${fmt(t, 2)} rootX=${fmt(rootX, 2)} rootZ=${fmt(char.group.position.z, 2)} tuck=${fmt(entry.poseParams.tuck, 2)}\n        ${off}`)
            const tp = new THREE.Vector3(0.158, 0.977, 0.3665)
            char.group.localToWorld(tp)
            console.log('        target world', tp.x.toFixed(2), tp.y.toFixed(2), tp.z.toFixed(2),
              ' shoulderR', char.rig.armR.getWorldPosition(new THREE.Vector3()).toArray().map((n) => n.toFixed(2)).join(','),
              ' blend', entry.poseParams.blend.toFixed(2))
          }
        }
        peakTop = Math.max(peakTop, _bb.max.y - car.y)
      }
    }
    if (seen[seen.length - 1] !== entry.phase) seen.push(entry.phase)
    if (entry.driving && drivingAt === null) drivingAt = t
    if (entry.phase === 'ready' && t > drivingAt + 0.2) break
  }
  console.log('       phases: ' + seen.join(' → '))
  check('plays every beat in order',
    seen.join(',') === 'door,climb,settle,close,reach,twist,wheel,ready', seen.join(' → '))
  check('engine starts during the key twist', engineAt !== null && engineAt < drivingAt,
    `engine at ${fmt(engineAt, 2)} s, ready at ${fmt(drivingAt, 2)} s`)
  check('whole sequence under 5 s', drivingAt !== null && drivingAt < 5, `${fmt(drivingAt, 2)} s`)
  check('door is shut when driving starts', Math.abs(car.doorOpen) < 1e-6, `door ${fmt(car.doorOpen)}`)
  check('driver is parented to the seat', char.group.parent === rig.seat,
    `parent=${char.group.parent === rig.seat ? 'seat' : 'not seat'}`)
  check('rig is in the seated pose', entry.poseParams.blend > 0.99, `blend ${fmt(entry.poseParams.blend, 2)}`)
  check('head clears the roof while climbing in', peakTop < 1.38, `peak body top y=${fmt(peakTop)} (headliner 1.38)`)
  check('nothing pokes past the dashboard while climbing in', peakZ < 0.62, `peak z=${fmt(peakZ)} (dash 0.6)`)

  // Where is the character now, in world space, vs the driver's seat?
  char.group.updateWorldMatrix(true, false)
  const seatWorld = rig.seat.getWorldPosition(new THREE.Vector3())
  const charWorld = char.group.getWorldPosition(new THREE.Vector3())
  check('sits at the seat anchor', seatWorld.distanceTo(charWorld) < 1e-6,
    `${fmt(seatWorld.distanceTo(charWorld) * 100, 3)} cm off`)

  // Now drive: full throttle for 3 s and check the car + the driver move.
  const startZ = car.z
  for (let i = 0; i < 60 * 3; i++) {
    entry.update(DT, { steer: 0 })
    car.step(DT, { throttle: 1, steer: 0, handbrake: false }, cols, flat)
  }
  char.group.updateWorldMatrix(true, false)
  const drove = car.z - startZ
  check('driving moves the car', drove > 10, `${fmt(drove, 1)} m in 3 s, ${fmt(car.speed * 3.6, 1)} km/h`)
  const seatAfter = rig.seat.getWorldPosition(new THREE.Vector3())
  const charAfter = char.group.getWorldPosition(new THREE.Vector3())
  check('driver rides along with the car', seatAfter.distanceTo(charAfter) < 1e-6)

  // --- and back out ---
  const back = []
  entry.startExit({ car, char, scene, ground: flat })
  let t2 = 0
  let outAt = null // the car keeps rolling after the driver is out
  for (let i = 0; i < 60 * 8; i++) {
    entry.update(DT, { steer: 0 })
    car.step(DT, { throttle: 0, steer: 0, handbrake: true }, cols, flat)
    t2 += DT
    if (back[back.length - 1] !== entry.phase) back.push(entry.phase)
    if (entry.phase === 'shutOut' && !outAt) outAt = { x: car.x, z: car.z, yaw: car.yaw }
    if (entry.phase === 'idle') break
  }
  console.log('       exit phases: ' + back.join(' → '))
  check('exit ends standing on the kerb',
    entry.phase === 'idle' && char.group.parent === scene && !char.scripted, `phase ${entry.phase}`)
  const wantX = outAt.x + CONFIG.car.standSpot.x * Math.cos(outAt.yaw) + CONFIG.car.standSpot.z * Math.sin(outAt.yaw)
  const wantZ = outAt.z - CONFIG.car.standSpot.x * Math.sin(outAt.yaw) + CONFIG.car.standSpot.z * Math.cos(outAt.yaw)
  const dx = Math.hypot(char.group.position.x - wantX, char.group.position.z - wantZ)
  check('lands at the standing spot', dx < 0.15, `${fmt(dx * 100, 1)} cm off`)
  check('seat pose fully released', entry.poseParams.blend < 0.001, `blend ${fmt(entry.poseParams.blend, 3)}`)
  check('engine is off after getting out', !car.engineOn)
}

// =========================================================================
// 4. THE GLB RIG ITSELF (parsed for real, pivots checked)
// =========================================================================
console.log('\n4. charger.glb rig (real GLB, real pivots)')
let glbBuilt = null
{
  globalThis.self = globalThis
  globalThis.createImageBitmap = async () => ({ width: 1, height: 1, close() {} })
  const file = fs.readFileSync(path.join(root, 'src/game/assets/car/charger.glb'))
  const ab = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength)
  const gltf = await new Promise((res, rej) => new GLTFLoader().parse(ab, '', res, rej))
  const built = buildCarRig(gltf.scene, CONFIG.car.models.charger)
  glbBuilt = built
  const rig = built.rig
  rig.root.updateMatrixWorld(true)

  const box = new THREE.Box3().setFromObject(rig.root)
  const size = box.getSize(new THREE.Vector3())
  console.log(`       car box: ${fmt(size.x, 2)} wide × ${fmt(size.y, 2)} tall × ${fmt(size.z, 2)} long (${built.geometries.length} geometries, ${built.materials.length} materials)`)
  check('car is real Charger sized', size.x > 1.9 && size.x < 2.3 && size.z > 4.8 && size.z < 5.4 && size.y > 1.3 && size.y < 1.6,
    `${fmt(size.x, 2)} × ${fmt(size.y, 2)} × ${fmt(size.z, 2)} m`)
  check('sits on the ground plane', Math.abs(box.min.y) < 0.05, `lowest point y=${fmt(box.min.y)}`)
  check('every part casts + receives shadows',
    rig.root.getObjectsByProperty('castShadow', false).filter((o) => o.isMesh).length === 0)

  // Door: opening must swing the rear edge OUTWARD (+X), not into the cabin.
  const doorRear = () => {
    rig.root.updateMatrixWorld(true)
    const b = new THREE.Box3().setFromObject(rig.door)
    return b
  }
  rig.door.rotation.y = 0
  const shut = doorRear()
  rig.door.rotation.y = CONFIG.car.anchors.doorOpen
  const open = doorRear()
  check('door opens outward', open.max.x > shut.max.x + 0.25,
    `rear edge x ${fmt(shut.max.x)} → ${fmt(open.max.x)} at ${fmt(Math.abs(CONFIG.car.anchors.doorOpen) * 180 / Math.PI, 0)}°`)

  // Steering: the wheel must spin about its own (tilted) axis, not orbit.
  rig.door.rotation.y = 0
  const steerCentre = new THREE.Vector3(CONFIG.car.anchors.steer.x, CONFIG.car.anchors.steer.y, CONFIG.car.anchors.steer.z)
  const wheelBox = () => {
    rig.root.updateMatrixWorld(true)
    return new THREE.Box3().setFromObject(rig.steer.parent)
  }
  rig.steer.rotation.z = 0
  const before = wheelBox().getCenter(new THREE.Vector3())
  rig.steer.rotation.z = 1.0
  const after = wheelBox().getCenter(new THREE.Vector3())
  check('steering wheel spins in place', before.distanceTo(steerCentre) < 0.06 && after.distanceTo(steerCentre) < 0.06,
    `centre drift ${fmt(before.distanceTo(steerCentre) * 100, 1)} cm / ${fmt(after.distanceTo(steerCentre) * 100, 1)} cm`)
  rig.steer.rotation.z = 0

  // Wheels: each pivot sits at its own tyre centre (so spin/steer look right).
  const wbox = (w) => { rig.root.updateMatrixWorld(true); return new THREE.Box3().setFromObject(w.pivot) }
  const w0 = rig.wheels[0]
  const wc = wbox(w0).getCenter(new THREE.Vector3())
  check('wheel pivot at the tyre centre', wc.distanceTo(w0.pivot.position) < 0.02,
    `${fmt(wc.distanceTo(w0.pivot.position) * 100, 1)} cm off`)
  check('four wheels, two of them steering', rig.wheels.length === 4 && rig.wheels.filter((w) => w.front).length === 2)
  const spinBox = (a) => { w0.spin.rotation.x = a; rig.root.updateMatrixWorld(true); return new THREE.Box3().setFromObject(w0.pivot) }
  const s0 = spinBox(0), s1 = spinBox(0.6)
  check('wheel spins about its axle', s0.getCenter(new THREE.Vector3()).distanceTo(s1.getCenter(new THREE.Vector3())) < 0.02)

  // Hand grips: on the rim, above the hub (10-and-2), not inside the wheel.
  const gl = rig.gripL.distanceTo(steerCentre)
  const gr = rig.gripR.distanceTo(steerCentre)
  check('grips are on the rim radius', Math.abs(gl - CONFIG.car.anchors.steerRim) < 0.01 && Math.abs(gr - CONFIG.car.anchors.steerRim) < 0.01,
    `L ${fmt(gl)} m, R ${fmt(gr)} m vs rim ${CONFIG.car.anchors.steerRim}`)
  check('grips are above the hub (10-and-2)', rig.gripL.y > CONFIG.car.anchors.steer.y + 0.03 && rig.gripR.y > CONFIG.car.anchors.steer.y + 0.03,
    `y ${fmt(rig.gripL.y)} / ${fmt(rig.gripR.y)} vs hub ${CONFIG.car.anchors.steer.y}`)
}

// =========================================================================
// 5. LAMPS (real GLB lamp materials, driven by the sim)
// =========================================================================
console.log('\n5. lamps (brake lights live, headlights wired but off)')
{
  const DT = 1 / 60
  const flat = () => 0
  const rig = glbBuilt.rig
  const car = new Car(rig)
  car.placeAt(0, 0, 0, flat)
  const brakeM = rig.lights.brake
  const headM = rig.lights.head
  const glow = (ms) => ms.map((m) => m.emissiveIntensity)
  const maxGlow = (ms) => Math.max(0, ...glow(ms))
  console.log(`       brake lamp materials: ${brakeM.length} (${brakeM.map((m) => m.name).join(', ')})`)
  console.log(`       head lamp materials:  ${headM.length} (${headM.map((m) => m.name).join(', ')})`)
  check('lamp materials found in the GLB', brakeM.length >= 2 && headM.length >= 1)
  check('lamp emissive is red at the back, warm white up front',
    brakeM.every((m) => m.emissive.r > 0.8 && m.emissive.g < 0.2) && headM.every((m) => m.emissive.r > 0.8 && m.emissive.g > 0.8),
    `brake rgb ${brakeM[0].emissive.toArray().map((v) => fmt(v, 2)).join(',')} · head rgb ${headM[0].emissive.toArray().map((v) => fmt(v, 2)).join(',')}`)

  // Engine off → everything dark.
  car.syncRig()
  check('lamps are dark with the engine off', maxGlow(brakeM) < 1e-6 && maxGlow(headM) < 1e-6)

  // Engine on, coasting → tail lamps on.
  car.engineOn = true
  for (let i = 0; i < 30; i++) car.step(DT, { throttle: 0, steer: 0, handbrake: false }, [], flat)
  const tail = maxGlow(brakeM)
  check('tail lamps glow as soon as the engine runs', tail > 0.2 && tail < CONFIG.car.lights.brakeGlow * 0.8, `emissive ${fmt(tail, 2)}`)

  // Accelerate, then stamp on the brake → full red.
  for (let i = 0; i < 120; i++) car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat)
  const beforeBrake = maxGlow(brakeM)
  for (let i = 0; i < 12; i++) car.step(DT, { throttle: -1, steer: 0, handbrake: false }, [], flat)
  const braking = maxGlow(brakeM)
  check('brake lights come on under the pedal', braking > beforeBrake * 2.5 && Math.abs(braking - CONFIG.car.lights.brakeGlow) < 0.4,
    `${fmt(beforeBrake, 2)} → ${fmt(braking, 2)} (target ${CONFIG.car.lights.brakeGlow})`)

  // Off the pedal again → back to tail glow.
  for (let i = 0; i < 20; i++) car.step(DT, { throttle: 0, steer: 0, handbrake: false }, [], flat)
  const released = maxGlow(brakeM)
  check('brake lights release', Math.abs(released - CONFIG.car.lights.tailGlow) < 0.1, `emissive ${fmt(released, 2)}`)

  // Handbrake also lights them (that is the parked/stopped signal).
  for (let i = 0; i < 12; i++) car.step(DT, { throttle: 0, steer: 0, handbrake: true }, [], flat)
  check('handbrake lights the brakes too', maxGlow(brakeM) > CONFIG.car.lights.tailGlow * 2, `emissive ${fmt(maxGlow(brakeM), 2)}`)

  // Headlights: wired, but off until a day/night cycle turns them on.
  check('headlights are OFF by default (daytime)', maxGlow(headM) < 1e-6 && car.headlights === 0)
  car.headlights = 1
  car.syncRig()
  check('headlights switch on when the cycle asks', Math.abs(maxGlow(headM) - CONFIG.car.lights.headGlow) < 1e-6,
    `emissive ${fmt(maxGlow(headM), 2)} at headlights=1`)
  car.headlights = 0
  car.syncRig()

  // Per-car materials: a cloned car must get its OWN lamp materials, or
  // one car's brake lights would light up every other car's too.
  const root2 = rig.root.clone(true)
  const lights2 = cloneCarLights(root2, CONFIG.car.models.charger)
  check('a cloned car gets its own lamp materials',
    lights2.brake.length === brakeM.length && lights2.brake.every((m, i) => m !== brakeM[i]),
    `${lights2.brake.length} private copies`)
}

console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : failures + ' CHECK(S) FAILED'}`)
process.exit(failures === 0 ? 0 : 1)
