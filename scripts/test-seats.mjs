#!/usr/bin/env node
/**
 * Headless checks for vehicle SEATS + multiplayer state (no browser):
 *   - nearest free seat is picked from where the player stands (driver door →
 *     driver seat, passenger door → passenger seat, full front → rear seats)
 *   - occupants are tracked per car/seat and carried in the net snapshot
 *   - a remote player's driving input moves the car for everyone
 *   - remote enter / exit parents and releases the character
 *   - the client's applyNet reproduces seats + door angles
 *
 * Run: node scripts/test-seats.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-seats')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    cars: 'src/game/vehicle/Cars.ts',
    car: 'src/game/vehicle/Car.ts',
    char: 'src/game/character/Character.ts',
  },
  outdir: outDir,
  plugins: [{
    name: 'vite-url-stub',
    setup(b) {
      b.onResolve({ filter: /\?url$/ }, (args) => ({ path: args.path, namespace: 'url-stub' }))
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
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { Cars } = require(path.join(outDir, 'cars.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const { Character } = require(path.join(outDir, 'char.cjs'))
const { seatStandSpot, driverSeatIndex } = require(path.join(outDir, 'cfg.cjs'))

const DT = 1 / 60
const fmt = (n, d = 2) => Number(n).toFixed(d)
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
  const car = new Car(mockRig('hilux'))   // 4 seats, 4 doors
  car.placeAt(0, 0, 0, () => 0)
  cars.list.push(car)
  return { scene, cars, car }
}

const flat = () => 0
function mkChar() {
  const c = new Character('P', 0x2e7d6b, [], flat, null)
  c.spawn(0, 0, 0)
  return c
}

// =========================================================================
console.log('\n1. the closest free seat wins')
// =========================================================================
{
  const { cars, car } = makeWorld()
  const def = car.rig.def
  const at = (seatIdx, side = 0, dist = 0.4) => {
    const sp = seatStandSpot(def, seatIdx)
    return { x: sp.x + side * dist, z: sp.z + 0.1 }
  }
  // stand at the driver's door
  let p = at(0)
  let hit = cars.nearestSeat(p.x, p.z)
  check('driver door → driver seat', hit && hit.car === 0 && hit.seat === 0,
    hit ? `seat ${hit.seat}` : 'none')

  // stand at the passenger door
  p = at(1)
  hit = cars.nearestSeat(p.x, p.z)
  check('passenger door → passenger seat', hit && hit.seat === 1, hit ? `seat ${hit.seat}` : 'none')

  // rear door
  p = at(2)
  hit = cars.nearestSeat(p.x, p.z)
  check('rear door → rear seat', hit && hit.seat === 2, hit ? `seat ${hit.seat}` : 'none')

  // walk to the driver's door and press interact
  const p0 = at(0)
  const char0 = mkChar()
  char0.spawn(p0.x, p0.z, 0)
  cars.tryInteract(char0, 'host')
  check('taking the driver seat records the occupant', cars.occupant(0, 0) === 'host',
    JSON.stringify(cars.netState()[0].seats))
  // someone else at the passenger door
  const p2 = at(1)
  const hit2 = cars.nearestSeat(p2.x, p2.z)
  check('an occupied seat is skipped for the next free one', hit2 && hit2.seat !== 0,
    hit2 ? `seat ${hit2.seat}` : 'none')

  // far away → nothing
  check('nothing in reach returns null', cars.nearestSeat(50, 50) === null)
}

// =========================================================================
console.log('\n2. net snapshot carries seats + doors, client applies them')
// =========================================================================
{
  const host = makeWorld()
  const { cars, car } = host
  const def = car.rig.def
  cars.occupant(0, 0) // (initialises the occupancy table in the test)
  cars.occ[0][0] = 'host'      // host drives
  cars.occ[0][2] = 'peer-b'    // a friend rides in the back
  car.setDoor(0, 0.7)
  const snap = cars.netState()
  check('snapshot has a seat row per car', Array.isArray(snap[0].seats) && snap[0].seats.length === def.seats.length,
    JSON.stringify(snap[0].seats))
  check('snapshot names who sits where', snap[0].seats[0] === 'host' && snap[0].seats[2] === 'peer-b' && snap[0].seats[1] === '')
  check('snapshot carries the door angles', snap[0].doors.length === def.doors.length && Math.abs(snap[0].doors[0] - 0.7) < 1e-6,
    JSON.stringify(snap[0].doors))

  const client = makeWorld()
  client.cars.remote = true
  client.cars.applyNet(snap)
  check('client learns the seating', client.cars.occupant(0, 0) === 'host' && client.cars.occupant(0, 2) === 'peer-b',
    JSON.stringify(client.cars.occ[0]))
  check('client learns the door angles', Math.abs(client.car.doorsOpen[0] - 0.7) < 1e-6,
    `${fmt(client.car.doorsOpen[0])}`)
  const s = client.cars.seatOf('peer-b')
  check('client can look a player up to their car + seat', !!s && s.car === 0 && s.seat === 2,
    s ? `car ${s.car} seat ${s.seat}` : 'none')
}

// =========================================================================
console.log('\n3. a remote player drives the car (host side)')
// =========================================================================
{
  const { cars, car } = makeWorld()
  const peer = mkChar()
  peer.group.position.set(2.5, 0, 0.2)
  cars.remoteInteract('peer-b', peer)
  check('remote interact seats the player', cars.occupant(0, 0) === 'peer-b' || cars.occupant(0, 1) === 'peer-b',
    JSON.stringify(cars.occ[0]))
  // force them into the driver seat for the driving test
  cars.occ[0][0] = 'peer-b'
  cars.occ[0][1] = ''
  car.engineOn = true
  cars.setRemoteDrive('peer-b', { throttle: 1, steer: 0, handbrake: false })
  const local = mkChar()
  const z0 = car.z
  for (let i = 0; i < 120; i++) cars.step(DT, local, { moveX: 0, moveZ: 0, handbrake: false, run: false }, 'host')
  check('the host applies the peer\'s throttle to the car', car.z - z0 > 3, `moved ${fmt(car.z - z0, 1)} m in 2 s`)
  check('the car is reported moving in the snapshot', Math.abs(cars.netState()[0].speed) > 1,
    `${fmt(cars.netState()[0].speed, 1)} m/s`)

  // exit → the character goes back to the world
  cars.remoteInteract('peer-b', peer)
  check('remote exit frees the seat', cars.occupant(0, 0) === '', JSON.stringify(cars.occ[0]))
  check('remote exit puts the character back in the scene', peer.group.parent === cars['env'].scene)
}

console.log(failures === 0 ? '\nALL SEAT / NET CHECKS PASSED' : `\n${failures} SEAT CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
