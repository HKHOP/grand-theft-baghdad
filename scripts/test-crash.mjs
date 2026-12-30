#!/usr/bin/env node
/**
 * Headless checks for crash damage + car deformation (no browser):
 *   1. the dent maths: vertices near the contact move inward, far ones do not,
 *      repeated hits stay inside the max-depth clamp
 *   2. a real crash into a wall sets car.crash with the impact speed AND
 *      dents the panel at the impact point (not the far side of the car)
 *   3. the driver takes health damage through the Cars manager, scaled by the
 *      impact speed — a nudge is free, a fast crash is fatal
 *   4. car-vs-car crumples both cars
 *
 * Run: node scripts/test-crash.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-crash')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    car: 'src/game/vehicle/Car.ts',
    cars: 'src/game/vehicle/Cars.ts',
    deform: 'src/game/vehicle/deform.ts',
    char: 'src/game/character/Character.ts',
    health: 'src/game/character/health.ts',
  },
  outdir: outDir,
  absWorkingDir: root,
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node20',
  external: ['three'],
  logLevel: 'error',
  outExtension: { '.js': '.cjs' },
  plugins: [{
    name: 'vite-url-stub',
    setup(b) {
      b.onResolve({ filter: /\?url$/ }, (a) => ({ path: a.path, namespace: 'url-stub' }))
      b.onLoad({ filter: /.*/, namespace: 'url-stub' }, () => ({ contents: 'export default "stub.glb"', loader: 'js' }))
    },
  }],
})

const require = createRequire(import.meta.url)
const THREE = require('three')
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const { Cars, resolveCarPair } = require(path.join(outDir, 'cars.cjs'))
const { makeDeformable, dentCar } = require(path.join(outDir, 'deform.cjs'))
const { Character } = require(path.join(outDir, 'char.cjs'))
const { crashDamageFor } = require(path.join(outDir, 'health.cjs'))
const { seatStandSpot } = require(path.join(outDir, 'cfg.cjs'))

const DT = 1 / 60
const flat = () => 0
const asphalt = () => 'asphalt'
const fmt = (n, d = 2) => Number(n).toFixed(d)
let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}

/** Mock rig with a real box panel on the body so dents can be measured. */
function mockRig(type, panelSize = [1.8, 1.0, 4.4]) {
  const root = new THREE.Group()
  const tilt = new THREE.Group()
  root.add(tilt)
  const body = new THREE.Mesh(new THREE.BoxGeometry(...panelSize, 6, 4, 6))
  tilt.add(body)
  const door = new THREE.Group()
  const steer = new THREE.Group()
  const seat = new THREE.Group()
  seat.name = 'car-seat-0' // the game parents a seated rider's rig here
  tilt.add(door, steer, seat)
  const rig = {
    root, tilt, doors: [], steer, seats: [seat], wheels: [],
    gripL: new THREE.Vector3(), gripR: new THREE.Vector3(), starter: new THREE.Vector3(),
    lights: { brake: [], head: [] },
    def: {
      glb: type, type,
      norm: { rotY: 0, scale: 1, x: 0, y: 0, z: 0 },
      wheels: { wheelBase: 3.04, track: 1.7, radius: 0.373 },
      seats: [{ x: 0.39, y: 0, z: 0, door: null, driver: true }],
      doors: [],
      steer: { x: 0, y: 0, z: 0 }, steerAxis: [0, 0, 1], steerRim: 0.17, gripL: 0, gripR: 0,
      starter: { x: 0, y: 0, z: 0 }, lamps: { brake: [], head: [] },
    },
    dispose() {},
  }
  rig.deform = makeDeformable(rig)
  return rig
}

const panelOf = (rig) => rig.deform[0]

console.log('\n1. dent maths (deform.ts)')
{
  const rig = mockRig('sports')
  const part = panelOf(rig)
  const before = new Float32Array(part.pos)
  const D = CONFIG.car.deform
  // Hit the +Z end: the metal is pushed along -Z.
  dentCar(rig.deform, 0, 0, 2.2, 0, 0, -1, D.radius, 0.2)
  let maxMove = 0, maxMoveZ = 0, farMove = 0
  for (let i = 0; i < part.pos.length; i += 3) {
    const dz = part.pos[i + 2] - before[i + 2]
    const d = Math.hypot(part.pos[i] - before[i], part.pos[i + 1] - before[i + 1], dz)
    if (Math.abs(before[i + 2] - 2.2) < 0.2) { maxMove = Math.max(maxMove, d); maxMoveZ = Math.min(maxMoveZ, dz) }
    if (before[i + 2] < 0) farMove = Math.max(farMove, d)
  }
  check('vertices at the impact point move inward', maxMove > 0.1 && maxMoveZ < -0.1,
    `moved ${fmt(maxMove, 3)} m (z ${fmt(maxMoveZ, 3)})`)
  check('the far side of the car is untouched', farMove < 1e-6, `${fmt(farMove, 5)} m`)
  // Dent repeatedly in the same place: it must stop at maxDepth.
  for (let i = 0; i < 20; i++) dentCar(rig.deform, 0, 0, 2.2, 0, 0, -1, D.radius, 0.3)
  let worst = 0
  for (let i = 0; i < part.pos.length; i += 3) {
    worst = Math.max(worst, Math.hypot(part.pos[i] - before[i], part.pos[i + 1] - before[i + 1], part.pos[i + 2] - before[i + 2]))
  }
  check('repeated hits never dent deeper than maxDepth', worst <= D.maxDepth + 1e-4,
    `${fmt(worst, 3)} m vs cap ${D.maxDepth} m`)
}

console.log('\n2. crashing into a wall')
{
  const rig = mockRig('sports')
  const car = new Car(rig)
  car.placeAt(0, 0, 0, flat) // +Z is forward
  car.engineOn = true
  car.speed = 14 // ~50 km/h
  const wall = { minX: -30, maxX: 30, minZ: 14, maxZ: 20, height: 3, base: 0 }
  const part = panelOf(rig)
  const before = new Float32Array(part.pos)
  let crash = null
  for (let i = 0; i < 60 * 3; i++) {
    car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [wall], flat, asphalt)
    if (car.crash && !crash) crash = car.crash
    if (car.z > 12) break
  }
  check('the wall crash is reported', !!crash, crash ? `impact ${fmt(crash.impact)} m/s` : 'no crash')
  check('the impact speed matches the hit', crash && crash.impact > 5, crash ? `${fmt(crash.impact, 1)} m/s` : '')
  // Front of the car (local +Z) dented, the rear untouched.
  let frontMove = 0, rearMove = 0
  for (let i = 0; i < part.pos.length; i += 3) {
    const d = Math.hypot(part.pos[i] - before[i], part.pos[i + 1] - before[i + 1], part.pos[i + 2] - before[i + 2])
    if (before[i + 2] > 1.2) frontMove = Math.max(frontMove, d)
    if (before[i + 2] < -1.2) rearMove = Math.max(rearMove, d)
  }
  check('the panel is dented at the impact (front)', frontMove > 0.05, `front moved ${fmt(frontMove, 3)} m`)
  check('the far end of the car is not dented', rearMove < 1e-6, `rear moved ${fmt(rearMove, 5)} m`)
  check('geometry normals were rebuilt', !!part.mesh.geometry.getAttribute('normal'))
}

console.log('\n3. the driver gets hurt, scaled by the impact')
{
  const D = CONFIG.health
  check('no damage below the safe crash speed', crashDamageFor(D.crashSafeSpeed) === 0)
  check('a lethal crash takes the whole bar', crashDamageFor(D.crashLethalSpeed) === D.max)
  const mid = crashDamageFor((D.crashSafeSpeed + D.crashLethalSpeed) / 2)
  check('halfway between is half the bar', Math.abs(mid - D.max / 2) < 0.01, `${fmt(mid, 1)} hp`)

  // Through the real Cars manager: driver = 'host'.
  let reported = null
  const wall = { minX: -30, maxX: 30, minZ: 12, maxZ: 18, height: 3, base: 0 }
  const cars = new Cars({
    scene: new THREE.Scene(), colliders: [wall], ground: flat, surface: asphalt,
    onCrash: (id, impact) => { reported = { id, impact } },
  })
  const rig = mockRig('sports')
  const car = new Car(rig)
  car.placeAt(0, 0, 0, flat)
  cars.list.push(car)
  const char = new Character('Driver', 0x2e7d6b, [], flat, null)
  // Sit the driver in properly (the get-in choreography, as the game does).
  const spot = seatStandSpot(car.rig.def, 0)
  char.spawn(spot.x, spot.z, 0)
  cars.tryInteract(char, 'host')
  for (let i = 0; i < 60 * 8 && !cars.entry.driving; i++) {
    cars.step(DT, char, { moveX: 0, moveZ: 0, handbrake: false, run: false }, 'host')
  }
  check('the driver gets seated', cars.entry.driving && cars.driving === car)
  car.engineOn = true
  car.placeAt(0, 0, 0, flat)
  car.speed = 16
  for (let i = 0; i < 60 * 3; i++) {
    cars.step(DT, char, { moveX: 0, moveZ: -1, handbrake: false, run: false }, 'host')
    if (reported) break
  }
  check('Cars reports the crash for the driver id', !!reported && reported.id === 'host',
    reported ? `${reported.id} @ ${fmt(reported.impact, 1)} m/s` : 'no report')
  if (reported) {
    const hp = char.health.damageCrash(reported.impact)
    check('the driver loses health from it', hp > 0 && char.health.hp < char.health.max,
      `−${fmt(hp, 1)} hp at ${fmt(reported.impact, 1)} m/s`)
  }
}

console.log('\n4. car-vs-car crumples both shells')
{
  const ra = mockRig('sports')
  const rb = mockRig('sports')
  const a = new Car(ra), b = new Car(rb)
  a.placeAt(0, 0, 0, flat)
  b.placeAt(0, 5, 0, flat)
  a.speed = 12; b.speed = -12
  const beforeA = new Float32Array(panelOf(ra).pos)
  const beforeB = new Float32Array(panelOf(rb).pos)
  for (let i = 0; i < 30; i++) {
    a.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
    b.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
    resolveCarPair(a, b)
    if (a.crash) break
  }
  const moved = (part, before) => {
    let m = 0
    for (let i = 0; i < part.pos.length; i += 3) {
      m = Math.max(m, Math.hypot(part.pos[i] - before[i], part.pos[i + 1] - before[i + 1], part.pos[i + 2] - before[i + 2]))
    }
    return m
  }
  check('both cars are dented by the collision',
    moved(panelOf(ra), beforeA) > 0.02 && moved(panelOf(rb), beforeB) > 0.02,
    `A ${fmt(moved(panelOf(ra), beforeA), 3)} m · B ${fmt(moved(panelOf(rb), beforeB), 3)} m`)
}

console.log('\n5. a blown-up car cannot be driven')
{
  const rig = mockRig('sports')
  const car = new Car(rig)
  car.placeAt(0, 0, 0, flat)
  car.engineOn = true
  // Healthy: full throttle moves it (sanity check for the test itself).
  for (let i = 0; i < 60; i++) car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
  const healthyZ = car.z
  // Blow it up, then hold the throttle down for two seconds.
  car.health.crash(160, () => 0)
  check('the car is wrecked', car.health.exploded && !car.health.canRun)
  // Bring the wreck to rest, then hold the throttle: no drive force is left.
  car.p.vx = 0; car.p.vz = 0; car.p.yawRate = 0; car.speed = 0
  const z0 = car.z
  for (let i = 0; i < 120; i++) {
    car.step(DT, { throttle: 1, steer: 0, handbrake: false }, [], flat, asphalt)
  }
  const rolled = Math.abs(car.z - z0)
  check('a healthy car drives off with the throttle held', healthyZ > 3, `${fmt(healthyZ, 1)} m`)
  check('a blown-up car does not move under full throttle', rolled < 0.5,
    `rolled ${fmt(rolled, 2)} m in 2 s (power ${car.health.power})`)
}

console.log('\n6. a fast crash throws the driver through the windscreen')
{
  const makeRigged = (wallZ) => {
    const wall = { minX: -30, maxX: 30, minZ: wallZ, maxZ: wallZ + 6, height: 3, base: 0 }
    const ejected = []
    const cars = new Cars({
      scene: new THREE.Scene(), colliders: [wall], ground: flat, surface: asphalt,
      onEject: (id, vx, vy, vz, x, y, z) => ejected.push({ id, vx, vy, vz, x, y, z }),
    })
    const car = new Car(mockRig('sports'))
    car.placeAt(0, 0, 0, flat)
    cars.list.push(car)
    const char = new Character('Driver', 0x2e7d6b, [], flat, null)
    const spot = seatStandSpot(car.rig.def, 0)
    char.spawn(spot.x, spot.z, 0)
    cars.tryInteract(char, 'host')
    for (let i = 0; i < 60 * 8 && !cars.entry.driving; i++) {
      cars.step(DT, char, { moveX: 0, moveZ: 0, handbrake: false, run: false }, 'host')
    }
    return { cars, car, char, ejected }
  }
  // Deterministic rolls: always eject, then never eject.
  const realRandom = Math.random
  try {
    Math.random = () => 0
    const fast = makeRigged(20)
    fast.car.engineOn = true
    fast.car.placeAt(0, 0, 0, flat)
    fast.car.speed = 21 // ~76 km/h
    for (let i = 0; i < 60 * 3 && !fast.ejected.length; i++) {
      fast.cars.step(DT, fast.char, { moveX: 0, moveZ: -1, handbrake: false, run: false }, 'host')
    }
    check('a 76 km/h crash ejects the driver', fast.ejected.length === 1, `${fast.ejected.length} ejected`)
    const e = fast.ejected[0]
    const launch = e ? Math.hypot(e.vx, e.vz) : 0
    check('the driver is thrown out but not fired like a bullet',
      e && launch > 3 && launch <= 6 && e.vy > 2,
      e ? `${fmt(launch, 1)} m/s forward, ${fmt(e.vy, 1)} up` : 'none')
    // It has to read as a violent throw, not a moon launch (measured 14.9 m/s
    // at this speed before the ejection push was cut back).
    check('the launch stays in a sane band', launch <= 12, `${fmt(launch, 1)} m/s (was 14.9 m/s)`)
    check('the seat is freed and the player is no longer driving',
      fast.cars.driving === null && fast.cars.occ[0][0] === '',
      `driving=${fast.cars.driving}, seat=[${fast.cars.occ[0]}]`)

    Math.random = () => 0.999 // a lucky roll
    const lucky = makeRigged(20)
    lucky.car.engineOn = true
    lucky.car.placeAt(0, 0, 0, flat)
    lucky.car.speed = 21
    for (let i = 0; i < 60 * 3 && !lucky.ejected.length; i++) {
      lucky.cars.step(DT, lucky.char, { moveX: 0, moveZ: -1, handbrake: false, run: false }, 'host')
    }
    check('a good roll keeps the driver inside', lucky.ejected.length === 0, 'chance is high, not certain')

    Math.random = () => 0
    const slow = makeRigged(20)
    slow.car.engineOn = true
    slow.car.placeAt(0, 0, 0, flat)
    slow.car.speed = 9 // ~32 km/h
    for (let i = 0; i < 60 * 4 && !slow.ejected.length; i++) {
      slow.cars.step(DT, slow.char, { moveX: 0, moveZ: -1, handbrake: false, run: false }, 'host')
    }
    check('under 60 km/h nobody is thrown out', slow.ejected.length === 0, `${slow.ejected.length} ejected`)
  } finally {
    Math.random = realRandom
  }
}

console.log('\n7. an exploded car turns to soot')
{
  const rig = mockRig('sports')
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.8, 0.1, 0.1) })
  rig.tilt.traverse((o) => { if (o.isMesh) o.material = mat })
  const car = new Car(rig)
  car.placeAt(0, 0, 0, flat)
  const before = mat.color.r
  car.scorch()
  let r = 0, cloned = false
  rig.tilt.traverse((o) => {
    if (!o.isMesh) return
    if (o.material !== mat) cloned = true
    r = o.material.color.r
  })
  const k = CONFIG.car.scorch
  check('the body material is a per-car copy after scorching', cloned)
  check('the body turns dark (soot)', r < before * 0.3 && r > 0, `r ${before.toFixed(2)} → ${r.toFixed(2)} (×${k})`)
  check('the shared original material is untouched', Math.abs(mat.color.r - before) < 1e-9)

  // A rider seated in the car must NOT be scorched with it (the character rig
  // is parented to the seat anchor inside the car's tree).
  const rig2 = mockRig('sports')
  const riderMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.2, 0.6, 0.45) })
  const rider = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.6, 0.3), riderMat)
  rig2.seats[0].add(rider)
  const car2 = new Car(rig2)
  car2.placeAt(0, 0, 0, flat)
  car2.scorch()
  check('a seated rider keeps their own colours', rider.material === riderMat && riderMat.color.g === 0.6,
    `rider material ${rider.material === riderMat ? 'untouched' : 'replaced'}, g=${riderMat.color.g.toFixed(2)}`)
}

console.log('\n8. an explosion chains down the parked cars')
{
  const scene = new THREE.Scene()
  const explodedAt = []
  const fires = []
  const cars = new Cars({
    scene, colliders: [], ground: flat, surface: asphalt,
    onExplode: (x, y, z) => explodedAt.push({ x, z }),
    onFire: (x, y, z) => fires.push({ x, z }),
  })
  // Three cars in a row: 0 - 6 m - 6 m, plus one far away (25 m).
  const xs = [0, 6, 12, 40]
  for (const x of xs) {
    const car = new Car(mockRig('sports'))
    car.placeAt(x, 0, 0, flat)
    cars.list.push(car)
  }
  const char = new Character('P', 0x2e7d6b, [], flat, null)
  char.spawn(0, 0, 0)
  // Blow up the first car.
  cars.list[0].health.crash(160, () => 0)
  check('the first car exploded on its hit', cars.list[0].health.exploded)
  // Step the sim: the two neighbours should catch fire with a short fuse.
  let chainBooms = 0
  for (let i = 0; i < 60 * 6; i++) {
    cars.step(DT, char, { moveX: 0, moveZ: 0, handbrake: false, run: false }, 'host')
    if (i === 30) {
      check('the neighbours are lit by the blast', cars.list[1].health.burning && cars.list[2].health.burning,
        `car1 fuse ${fmt(cars.list[1].health.fuse, 2)} s, car2 ${fmt(cars.list[2].health.fuse, 2)} s`)
      check('the car far away is untouched', cars.list[3].health.stage === 'ok', cars.list[3].health.stage)
    }
    chainBooms = cars.list.filter((c) => c.health.exploded).length
  }
  check('every car in the chain ended up exploding', chainBooms === 3, `${chainBooms} of 3 exploded`)
  check('the far car still never blew up', !cars.list[3].health.exploded && cars.list[3].health.stage === 'ok',
    cars.list[3].health.stage)
  check('each blast reported (a chain means several booms)', explodedAt.length >= 3, `${explodedAt.length} explosions`)
  check('the fires were announced (the pop sound)', fires.length >= 2, `${fires.length} fires`)
}

console.log(failures === 0 ? '\nALL CRASH CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
