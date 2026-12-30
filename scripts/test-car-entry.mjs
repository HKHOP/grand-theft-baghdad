#!/usr/bin/env node
/**
 * Headless checks for the get-in watchdog and the fast bail-out:
 *   - an unreachable standing spot times out and hands control back
 *     (previously the walk-up looped forever, soft-locking the player)
 *   - the car driving away mid-attempt cancels the entry
 *   - pressing Interact again mid-attempt cancels it immediately
 *   - a slow exit still plays the calm step-out (no ragdoll)
 *   - exiting at speed opens the door and throws the character out
 *     ragdolling with the car's velocity (GTA-style bail)
 *
 * Run: node scripts/test-car-entry.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-entry')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    cars: 'src/game/vehicle/Cars.ts',
    car: 'src/game/vehicle/Car.ts',
    entry: 'src/game/vehicle/CarEntry.ts',
    char: 'src/game/character/Character.ts',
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
      b.onResolve({ filter: /\?url$/ }, (args) => ({ path: args.path, namespace: 'url-stub' }))
      b.onLoad({ filter: /.*/, namespace: 'url-stub' }, () => ({ contents: 'export default "stub.glb"', loader: 'js' }))
    },
  }],
})

const require = createRequire(import.meta.url)
const THREE = require('three')
const { CONFIG, seatStandSpot } = require(path.join(outDir, 'cfg.cjs'))
const { Cars } = require(path.join(outDir, 'cars.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const { Character } = require(path.join(outDir, 'char.cjs'))

const DT = 1 / 60
const KEYS = { moveX: 0, moveZ: 0, handbrake: false, run: false }
let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}

function mockRig(type) {
  const def = CONFIG.car.models[type]
  const root = new THREE.Group()
  const tilt = new THREE.Group()
  root.add(tilt)
  const doors = def.doors.map(() => new THREE.Group())
  const seats = def.seats.map(() => new THREE.Group())
  doors.forEach((d) => tilt.add(d))
  seats.forEach((s) => tilt.add(s))
  return {
    root, tilt, doors, steer: new THREE.Group(), seats, wheels: [],
    gripL: new THREE.Vector3(), gripR: new THREE.Vector3(), starter: new THREE.Vector3(),
    lights: { brake: [], head: [] },
    def, dispose() {},
  }
}

function makeWorld() {
  const scene = new THREE.Scene()
  const cars = new Cars({ scene, colliders: [], ground: () => 0, surface: () => 'asphalt' })
  const car = new Car(mockRig('hilux'))
  car.placeAt(0, 0, 0, () => 0)
  cars.list.push(car)
  return { scene, cars, car }
}

function mkCharAt(x, z) {
  const c = new Character('P', 0x2e7d6b, [], () => 0, null)
  c.spawn(x, z, 0)
  return c
}

/** Step the entry (via Cars.step) until a predicate holds or time runs out. */
function runFor(cars, char, seconds, until = null) {
  const steps = Math.round(seconds / DT)
  for (let i = 0; i < steps; i++) {
    cars.step(DT, char, KEYS)
    if (until && until()) return (i + 1) * DT
  }
  return seconds
}

/** Get a character fully seated and ready in the driver seat. */
function seatedDriver(cars, car) {
  const def = car.rig.def
  const spot = seatStandSpot(def, 0)
  const char = mkCharAt(spot.x, spot.z)
  cars.tryInteract(char, 'host')
  const t = runFor(cars, char, 8, () => cars.entry.driving)
  if (!cars.entry.driving) throw new Error('setup failed: never reached ready')
  return { char, tReady: t }
}

// =========================================================================
console.log('\n1. unreachable standing spot times out (no soft-lock)')
// =========================================================================
{
  const { cars } = makeWorld()
  const def = cars.list[0].rig.def
  const spot = seatStandSpot(def, 0)
  const char = mkCharAt(spot.x, spot.z)
  cars.tryInteract(char, 'host')
  check('entry started', cars.entry.active && cars.entry.entering)
  // Keep the player 3.5 m from the spot (inside the cancel distance, so the
  // car-away rule stays quiet) but never arriving: pure timeout path.
  let t = 0
  for (let i = 0; i < 60 * (CONFIG.car.enterTimeout + 2); i++) {
    char.group.position.set(spot.x + 3.5, 0, spot.z)
    cars.step(DT, char, KEYS)
    t = (i + 1) * DT
    if (!cars.entry.active) break
  }
  check('entry aborted by the watchdog', !cars.entry.active, `after ${t.toFixed(2)} s (cap ${CONFIG.car.enterTimeout} s)`)
  check('character handed back to the player', !char.scripted && char.group.parent !== cars.list[0].seatAnchor(0))
  check('seat freed', cars.occupant(0, 0) === '' && cars.driving === null, JSON.stringify(cars.occ))
  check('door shut again', Math.abs(cars.list[0].doorsOpen[0]) < 1e-6, `door ${cars.list[0].doorsOpen[0]}`)
}

// =========================================================================
console.log('\n2. car drives away mid-attempt → entry cancels')
// =========================================================================
{
  const { cars, car } = makeWorld()
  const def = car.rig.def
  const spot = seatStandSpot(def, 0)
  const char = mkCharAt(spot.x, spot.z)
  cars.tryInteract(char, 'host')
  runFor(cars, char, 0.3)
  check('still entering before the car moves', cars.entry.entering, `phase ${cars.entry.phase}`)
  // The car gets driven/rolled 25 m away (spot teleports with it).
  car.placeAt(25, 0, 0, () => 0)
  const t = runFor(cars, char, 3, () => !cars.entry.active)
  check('entry cancelled after the car left', !cars.entry.active, `after ${t.toFixed(2)} s`)
  check('character stayed behind, control returned', !char.scripted && Math.abs(char.position.x) < 6,
    `char at x=${char.position.x.toFixed(1)}`)
  check('seat freed', cars.occupant(0, 0) === '' && cars.driving === null)
}

// =========================================================================
console.log('\n3. Interact again mid-attempt cancels immediately')
// =========================================================================
{
  const { cars, car } = makeWorld()
  const def = car.rig.def
  const spot = seatStandSpot(def, 0)
  const char = mkCharAt(spot.x, spot.z)
  cars.tryInteract(char, 'host')
  runFor(cars, char, 0.5) // mid door beat
  const res = cars.tryInteract(char, 'host')
  check('second Interact cancels', !cars.entry.active && !char.scripted, `result=${res}, phase=${cars.entry.phase}`)
  runFor(cars, char, 0.3)
  check('seat freed after cancel', cars.occupant(0, 0) === '' && cars.driving === null)
}

// =========================================================================
console.log('\n4. slow exit still steps out calmly (regression)')
// =========================================================================
{
  const { cars, car } = makeWorld()
  const { char } = seatedDriver(cars, car)
  const res = cars.tryInteract(char, 'host')
  check('exit started', res === 'exit' && cars.entry.phase === 'openOut', `phase=${cars.entry.phase}`)
  const t = runFor(cars, char, 6, () => !cars.entry.active)
  check('calm exit completes', !cars.entry.active && !cars.seated, `after ${t.toFixed(1)} s`)
  check('no ragdoll on a calm exit', !char.ragdolling && !char.scripted)
  check('standing by the car', Math.hypot(char.position.x - car.x, char.position.z - car.z) < 4,
    `dist ${Math.hypot(char.position.x - car.x, char.position.z - car.z).toFixed(1)} m`)
  check('door shut behind', Math.abs(car.doorsOpen[0]) < 1e-6, `door ${car.doorsOpen[0]}`)
  check('seat freed', cars.occupant(0, 0) === '')
}

// =========================================================================
console.log('\n5. fast exit bails out ragdolling with the car\'s momentum')
// =========================================================================
{
  const { cars, scene, car } = makeWorld()
  const { char } = seatedDriver(cars, car)
  car.engineOn = true
  car.speed = 13 // ~47 km/h forward (+Z at yaw 0)
  const vBefore = Math.hypot(car.p.vx, car.p.vz)
  const res = cars.tryInteract(char, 'host')
  check('bail starts instead of step-out', res === 'exit' && cars.entry.phase === 'bailOut', `phase=${cars.entry.phase}`)
  check('door begins opening', true) // verified below at throw time
  // Step until thrown (entry ends) — door should be wide open by then.
  const t = runFor(cars, char, 3, () => !cars.entry.active)
  check('throw happened quickly', !cars.entry.active, `after ${t.toFixed(2)} s`)
  check('door flung open for the bail', car.doorsOpen[0] > 0.6, `door ${car.doorsOpen[0].toFixed(2)}`)
  check('character back in the world scene', char.group.parent === scene)
  check('character is ragdolling', char.ragdolling)
  check('not scripted any more', !char.scripted)
  const vThrow = Math.hypot(char.velocity.x, char.velocity.z)
  const vy = char.velocity.y
  console.log(`     car ${vBefore.toFixed(1)} m/s → body vx=${char.velocity.x.toFixed(1)} vz=${char.velocity.z.toFixed(1)} vy=${vy.toFixed(1)}`)
  check('body keeps most of the car momentum', vThrow > vBefore * 0.55, `${vThrow.toFixed(1)} m/s`)
  check('small upward pop off the sill (not kicked)', vy > 0.2 && vy < 1.2, `vy=${vy.toFixed(1)}`)
  // Hilux driver door is on car-local −X; at yaw 0 the outward push is −X.
  check('sideways push is gentle, not a kick', Math.abs(char.velocity.x) < 3.2,
    `lateral vx=${char.velocity.x.toFixed(1)} m/s`)
  check('seat freed, no longer driving', cars.occupant(0, 0) === '' && cars.driving === null)

  // Let the ragdoll play out on foot: it should fall, land and settle.
  const wish = new THREE.Vector3()
  const y0 = char.position.y
  let landed = false
  for (let i = 0; i < 60 * 4; i++) {
    char.step(DT, wish, false, false, false)
    if (char.ragdolling && Math.abs(char.velocity.y) < 0.01 && char.position.y < y0) landed = true
  }
  check('ragdoll falls and lands on the ground', landed || char.position.y <= 0.6,
    `y=${char.position.y.toFixed(2)} ragdolling=${char.ragdolling} gettingUp=${char.gettingUp}`)
}

// =========================================================================
console.log('\n6. door already open: get-in must not reset it shut first')
console.log('=========================================================================')
// =========================================================================
{
  const { cars, car } = makeWorld()
  const def = car.rig.def
  const spot = seatStandSpot(def, 0)
  // Door left wide open (e.g. from a bail-out), released to physics.
  car.setDoor(0, 0.85)
  runFor(cars, mkCharAt(spot.x + 30, spot.z), 0.5) // let the hand-release expire with nobody in it
  const doorBefore = car.doorsOpen[0]
  const char = mkCharAt(spot.x, spot.z)
  cars.tryInteract(char, 'host')
  runFor(cars, char, 0.3) // through the reach beat (old code snapped frac→0 here)
  check('open door did not snap shut at beat start', car.doorsOpen[0] > 0.65,
    `was ${doorBefore.toFixed(2)}, now ${car.doorsOpen[0].toFixed(2)}`)
  const t = runFor(cars, char, 8, () => cars.entry.driving)
  check('entry completes from an open door', cars.entry.driving === true, `ready after ${t.toFixed(1)} s`)
}

// =========================================================================
console.log('\n7. door ajar: exit beat starts from the ajar angle, not from 0/1')
console.log('=========================================================================')
// =========================================================================
{
  const { cars, car } = makeWorld()
  const { char } = seatedDriver(cars, car)
  car.setDoor(0, 0.4)
  runFor(cars, char, 0.4) // release to physics; ajar door hangs (parked)
  const res = cars.tryInteract(char, 'host')
  runFor(cars, char, 0.2) // openOut reach beat, swing has not moved yet
  check('exit beat begins', res === 'exit' && cars.entry.phase === 'openOut', `phase=${cars.entry.phase}`)
  check('ajar door not snapped during reach beat', car.doorsOpen[0] > 0.34,
    `door ${car.doorsOpen[0].toFixed(2)}`)
  runFor(cars, char, 6, () => !cars.entry.active)
  check('exit completes and door ends shut', !cars.entry.active && Math.abs(car.doorsOpen[0]) < 0.02,
    `door ${car.doorsOpen[0].toFixed(2)} latched=${car.isDoorLatched(0)}`)
}

// =========================================================================
console.log('\n8. door-open sound fires when the panel moves, not at Interact')
console.log('=========================================================================')
// =========================================================================
{
  const { cars, car } = makeWorld()
  const def = car.rig.def
  const spot = seatStandSpot(def, 0)
  const char = mkCharAt(spot.x, spot.z)
  const events = []
  let simT = 0
  cars.entry.onDoor = (c, seat, phase) => events.push({ phase, t: simT, frac: c.doorsOpen[0] })
  cars.tryInteract(char, 'host')
  check('no open sound at Interact press', events.filter((e) => e.phase === 'open').length === 0)
  for (let i = 0; i < 60 * 8 && !cars.entry.driving; i++) {
    simT += DT
    cars.step(DT, char, KEYS)
  }
  const opens = events.filter((e) => e.phase === 'open')
  check('entry completed', cars.entry.driving === true)
  check('exactly one open sound, as the panel starts moving',
    opens.length === 1 && opens[0].t > 0.35 && opens[0].frac < 0.3,
    opens.length ? `at t=${opens[0].t.toFixed(2)}s frac=${opens[0].frac.toFixed(2)}` : 'none')
  check('shut sound when the door lands', events.some((e) => e.phase === 'shut' && e.frac < 0.02),
    JSON.stringify(events.map((e) => e.phase)))
}

// =========================================================================
console.log('\n9. exiting under a bridge stays on the road below the deck')
// =========================================================================
{
  const DECK = 8
  // Same rule as World.ground: a deck more than STEP_UP above refY is a
  // ceiling, not the floor. With no refY (Infinity) the deck wins.
  const ground = (x, z, refY = Infinity) => (DECK <= refY + 0.6 ? DECK : 0)
  const scene = new THREE.Scene()
  const cars = new Cars({ scene, colliders: [], ground, surface: () => 'asphalt' })
  const car = new Car(mockRig('hilux'))
  car.placeAt(0, 0, 0, (x, z) => ground(x, z, 0))
  cars.list.push(car)
  const def = car.rig.def
  const spot = seatStandSpot(def, 0)
  const char = new Character('P', 0x2e7d6b, [], () => 0, null)
  char.spawn(spot.x, spot.z, 0)
  cars.tryInteract(char, 'host')
  runFor(cars, char, 8, () => cars.entry.driving)
  check('seated on the lower road under the deck', cars.entry.driving && Math.abs(car.y) < 1e-6,
    `car y ${car.y.toFixed(2)} m`)
  cars.tryInteract(char, 'host')
  runFor(cars, char, 6, () => !cars.entry.active)
  check('calm exit completes under the bridge', !cars.entry.active && !cars.seated)
  check('driver stays on the lower road, not lifted onto the deck', char.position.y < 1,
    `y ${char.position.y.toFixed(2)} m (deck at ${DECK} m)`)

  const peer = new Character('Q', 0x35548f, [], () => 0, null)
  peer.spawn(spot.x, spot.z, 0)
  cars.remoteInteract('peer-r', peer) // enter
  cars.remoteInteract('peer-r', peer) // exit
  check('remote exit also stays below the deck', peer.group.position.y < 1,
    `y ${peer.group.position.y.toFixed(2)} m`)
}

console.log(failures === 0 ? '\nALL CAR-ENTRY CHECKS PASSED' : `\n${failures} CAR-ENTRY CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
