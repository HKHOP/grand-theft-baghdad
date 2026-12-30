#!/usr/bin/env node
/**
 * Headless checks for the multiplayer sync fixes (no browser):
 *   1. client prediction stays on the host's authoritative pose (spawn match,
 *      reconciliation, velocity dead-reckoning on remote puppets)
 *   2. a non-host client can take a vehicle seat (prompt candidate, host
 *      remoteInteract, seat snapshot, remote driving input, exit)
 *   3. ragdoll + get-up stream from the host to clients (rig round-trip)
 *   4. client car pose interpolation between 20 Hz snapshots
 *
 * Run: node scripts/test-multiplayer.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-mp')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    char: 'src/game/character/Character.ts',
    cars: 'src/game/vehicle/Cars.ts',
    car: 'src/game/vehicle/Car.ts',
    proto: 'src/game/multiplayer/protocol.ts',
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
const { CONFIG, seatStandSpot } = require(path.join(outDir, 'cfg.cjs'))
const { Character } = require(path.join(outDir, 'char.cjs'))
const { Cars } = require(path.join(outDir, 'cars.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const { colorForId } = require(path.join(outDir, 'proto.cjs'))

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
  const colliders = []
  const cars = new Cars({ scene, colliders, ground: () => 0, surface: () => 'asphalt' })
  const car = new Car(mockRig('hilux')) // 4 seats, 4 doors
  car.placeAt(0, 0, 0, () => 0)
  cars.list.push(car)
  return { scene, colliders, cars, car }
}

const flat = () => 0
function mkChar() {
  const c = new Character('P', 0x2e7d6b, [], flat, null)
  c.spawn(0, 0, 0)
  return c
}
const vec = new THREE.Vector3()
const drive = (c, mx, mz, run = false) => c.step(DT, vec.set(mx, 0, mz), run, false, false)

// =========================================================================
console.log('\n1. client prediction / reconciliation stays in sync')
// =========================================================================
{
  // Same spawn: host's simulated copy of the client and the client's local
  // body start at the same place (the old offset spawn caused permanent drift).
  const hostChar = mkChar()
  const clientChar = mkChar()
  const spawn = { x: 12, z: -4 }
  hostChar.spawn(spawn.x, spawn.z, 0.5)
  clientChar.spawn(spawn.x, spawn.z, 0.5)
  check('both sides start at the same spawn pose',
    hostChar.position.distanceTo(clientChar.position) < 1e-6,
    `gap ${fmt(hostChar.position.distanceTo(clientChar.position), 4)} m`)

  // Run both forward with the same input: poses stay together.
  for (let i = 0; i < 120; i++) { drive(hostChar, 0, 1, true); drive(clientChar, 0, 1, true) }
  check('identical inputs keep the host copy and client prediction together',
    hostChar.position.distanceTo(clientChar.position) < 1e-4,
    `gap ${fmt(hostChar.position.distanceTo(clientChar.position) * 100, 3)} cm`)

  // Small network lag (predicted body slightly ahead): reconciliation does
  // not yank it back inside the dead zone.
  const before = clientChar.position.clone()
  const lagged = hostChar.pose()
  lagged.x -= 0.25 // client is 25 cm ahead of the last host snapshot
  clientChar.reconcileNetworkPose(lagged, DT)
  const movedSmall = clientChar.position.distanceTo(before)
  check('reconciliation ignores sub-dead-zone latency drift',
    movedSmall < 1e-4, `moved ${fmt(movedSmall * 100, 3)} cm`)

  // Real divergence (knock / collision): snaps onto the host copy.
  const away = hostChar.pose()
  away.x += 4.0; away.z -= 3.0
  clientChar.reconcileNetworkPose(away, DT)
  check('reconciliation snaps on a real divergence',
    clientChar.position.distanceTo(new THREE.Vector3(away.x, away.y, away.z)) < 1e-6,
    `error ${fmt(clientChar.position.distanceTo(new THREE.Vector3(away.x, away.y, away.z)) * 100, 2)} cm`)

  // Remote puppet: velocity dead-reckoning keeps it on a moving host pose
  // between 20 Hz snapshots instead of lagging by v/interpolation.
  const puppet = mkChar()
  puppet.spawn(0, 0, 0)
  const hostMove = mkChar()
  hostMove.spawn(0, 0, 0)
  const speed = 4
  for (let i = 0; i < 90; i++) {
    drive(hostMove, 0, 1, true)
    if (i % 3 === 0) puppet.setNetworkPose(hostMove.pose()) // 20 Hz snapshots
    puppet.updateRemote(DT)
  }
  const lag = puppet.position.distanceTo(hostMove.position)
  check('remote puppet tracks a moving host closely (20 Hz snapshots)',
    lag < 0.75, `lag ${fmt(lag, 3)} m at ${fmt(speed, 0)} m/s`)

  // Late-join / respawn snap.
  puppet.setNetworkPose({ x: 80, y: 0, z: 80, yaw: 0, speed: 0, grounded: true, run: false })
  puppet.updateRemote(DT)
  check('remote puppet snaps on a far respawn',
    Math.hypot(puppet.position.x - 80, puppet.position.z - 80) < 1e-6,
    `at (${fmt(puppet.position.x, 1)}, ${fmt(puppet.position.z, 1)})`)
}

// =========================================================================
console.log('\n2. a client can ride a vehicle')
// =========================================================================
{
  const host = makeWorld()
  const client = makeWorld()
  client.cars.remote = true
  const def = host.car.rig.def

  // Client walks up to the driver door (client-side position).
  const spot = seatStandSpot(def, 0)
  const clientChar = mkChar()
  clientChar.spawn(spot.x, spot.z, 0)
  client.scene.add(clientChar.group) // local body lives in the client scene
  // Host's authoritative copy of the client is at the same place.
  const hostPeer = mkChar()
  hostPeer.spawn(spot.x, spot.z, 0)

  // Client prompt candidate works in remote mode (old remote branch skipped it).
  client.cars.step(DT, clientChar, { moveX: 0, moveZ: 0, handbrake: false, run: false })
  check('client sees the vehicle prompt candidate at the driver door',
    !!client.cars.candidate && client.cars.candidate.car === 0 && client.cars.candidate.seat === 0,
    client.cars.candidate ? `seat ${client.cars.candidate.seat}` : 'none')

  // Client interact edge → host remoteInteract seats them.
  host.cars.remoteInteract('peer-c', hostPeer)
  check('host seats the client in the driver seat',
    host.cars.occupant(0, 0) === 'peer-c', JSON.stringify(host.cars.occ[0]))
  check('host parents the client body to the seat anchor',
    hostPeer.group.parent === host.car.seatAnchor(0))

  // Snapshot carries the seat; client adopts it and can find itself.
  const snap = host.cars.netState()
  client.cars.applyNet(snap)
  const selfSeat = client.cars.seatOf('peer-c')
  check('client learns its own car + seat from the snapshot',
    !!selfSeat && selfSeat.car === 0 && selfSeat.seat === 0,
    selfSeat ? `car ${selfSeat.car} seat ${selfSeat.seat}` : 'none')

  // Client drives: remote throttle moves the host car and the snapshot follows.
  host.car.engineOn = true
  host.cars.setRemoteDrive('peer-c', { throttle: 1, steer: 0, handbrake: false })
  const hostLocal = mkChar()
  hostLocal.spawn(50, 50, 0)
  const z0 = host.car.z
  for (let i = 0; i < 120; i++) {
    host.cars.step(DT, hostLocal, { moveX: 0, moveZ: 0, handbrake: false, run: false }, 'host')
    const s = host.cars.netState()
    client.cars.applyNet(s)
    client.cars.step(DT, clientChar, { moveX: 0, moveZ: 0, handbrake: false, run: false })
  }
  check('client driving input moves the host-authoritative car',
    host.car.z - z0 > 3, `moved ${fmt(host.car.z - z0, 1)} m in 2 s`)
  check('client car replays the host motion smoothly',
    Math.abs(client.car.z - host.car.z) < 0.6,
    `client ${fmt(client.car.z, 2)} vs host ${fmt(host.car.z, 2)} m`)

  // Client exits: host frees the seat and puts the body back in the scene.
  host.cars.remoteInteract('peer-c', hostPeer)
  check('host frees the seat and returns the client body to the scene',
    host.cars.occupant(0, 0) === '' && hostPeer.group.parent === host.scene)
  client.cars.applyNet(host.cars.netState())
  check('client learns the seat is free',
    client.cars.seatOf('peer-c') === null, JSON.stringify(client.cars.occ[0]))
}

// =========================================================================
console.log('\n3. ragdoll + get-up sync between host and clients')
// =========================================================================
{
  const hostChar = mkChar()
  hostChar.spawn(0, 0, 0)
  check('standing pose carries no ragdoll rig', hostChar.pose().rag === undefined)

  // Host ragdolls (R / car hit) and simulates a bit.
  hostChar.toggleRagdoll()
  for (let i = 0; i < 30; i++) hostChar.step(DT, vec.set(0, 0, 0), false, false, false)
  const pose1 = hostChar.pose()
  check('ragdolled pose streams a full rig (63 numbers)',
    Array.isArray(pose1.rag) && pose1.rag.length === 63,
    pose1.rag ? `${pose1.rag.length} numbers` : 'missing')

  // Client puppet adopts the streamed rig verbatim.
  const puppet = mkChar()
  puppet.spawn(0, 0, 0)
  puppet.setNetworkPose(pose1)
  puppet.updateRemote(DT)
  check('client puppet enters the network ragdoll state', puppet.netRagdoll === true)
  const rootErr = Math.hypot(
    puppet.position.x - hostChar.position.x,
    puppet.position.y - hostChar.position.y,
    puppet.position.z - hostChar.position.z,
  )
  const hostQuat = hostChar.group.quaternion
  const pupQuat = puppet.group.quaternion
  const quatErr = Math.abs(hostQuat.x - pupQuat.x) + Math.abs(hostQuat.y - pupQuat.y)
    + Math.abs(hostQuat.z - pupQuat.z) + Math.abs(hostQuat.w - pupQuat.w)
  check('client puppet matches the host ragdoll root + orientation',
    rootErr < 2e-4 && quatErr < 2e-4,
    `root ${fmt(rootErr * 1000, 2)} mm, quat ${fmt(quatErr * 1000, 2)}e-3`)

  // Bone quaternions match too (host rigBones order = hips, spine, neck, head, arms, legs).
  const hostBones = [hostChar.rig.hips, hostChar.rig.spine, hostChar.rig.armL, hostChar.rig.legR]
  const pupBones = [puppet.rig.hips, puppet.rig.spine, puppet.rig.armL, puppet.rig.legR]
  let boneErr = 0
  for (let i = 0; i < hostBones.length; i++) {
    const a = hostBones[i].quaternion, b = pupBones[i].quaternion
    boneErr = Math.max(boneErr, Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) + Math.abs(a.w - b.w))
  }
  check('client puppet matches the host ragdoll bone pose', boneErr < 2e-4,
    `max bone quat error ${fmt(boneErr * 1000, 2)}e-3`)

  // A client pressing R sends the toggle; the host runs the ragdoll and
  // streams it — while the client's own local ragdoll is replaced by the
  // authoritative stream.
  const hostPeer = mkChar()
  hostPeer.spawn(0, 0, 0)
  hostPeer.toggleRagdoll() // host applies the client's ragdoll edge
  for (let i = 0; i < 12; i++) hostPeer.step(DT, vec.set(0, 0, 0), false, false, false)
  const peerPose = hostPeer.pose()
  const clientLocal = mkChar()
  clientLocal.spawn(0, 0, 0)
  clientLocal.toggleRagdoll() // client prediction before the host stream arrives
  clientLocal.applyNetRig(peerPose.rag) // authoritative stream overrides it
  check('host ragdoll stream overrides the client prediction',
    clientLocal.netRagdoll === true && clientLocal.ragdolling === false &&
    Math.hypot(clientLocal.position.x - hostPeer.position.x, clientLocal.position.z - hostPeer.position.z) < 2e-4,
    `local at (${fmt(clientLocal.position.x, 2)}, ${fmt(clientLocal.position.z, 2)})`)

  // Host gets up: the get-up pose keeps streaming, then stops.
  hostChar.toggleRagdoll() // manual ragdoll off → get-up tween
  let sawGetUp = false
  for (let i = 0; i < 30; i++) {
    hostChar.step(DT, vec.set(0, 0, 0), false, false, false)
    if (hostChar.gettingUp && hostChar.pose().rag) sawGetUp = true
  }
  check('get-up keeps streaming the rig to clients', sawGetUp)
  for (let i = 0; i < 180; i++) hostChar.step(DT, vec.set(0, 0, 0), false, false, false)
  check('host finishes getting up and the pose stops carrying a rig',
    !hostChar.ragdolling && !hostChar.gettingUp && hostChar.pose().rag === undefined,
    `ragdolling=${hostChar.ragdolling} gettingUp=${hostChar.gettingUp}`)

  // Client clears the override and reconciles back to the standing pose.
  puppet.setNetworkPose(hostChar.pose())
  puppet.updateRemote(DT)
  check('client puppet leaves the ragdoll state when the host stands up',
    puppet.netRagdoll === false)
  puppet.reconcileNetworkPose(hostChar.pose(), DT, true)
  check('client body snaps back to the host standing pose',
    Math.hypot(puppet.position.x - hostChar.position.x, puppet.position.z - hostChar.position.z) < 1e-6,
    `gap ${fmt(Math.hypot(puppet.position.x - hostChar.position.x, puppet.position.z - hostChar.position.z) * 100, 2)} cm`)
}

// =========================================================================
console.log('\n4. client car pose interpolation between snapshots')
// =========================================================================
{
  const client = makeWorld()
  client.cars.remote = true
  const local = mkChar()
  local.spawn(50, 50, 0)
  const base = client.cars.netState()[0]
  client.cars.applyNet([{ ...base, x: 0, z: 0, speed: 0 }])
  check('first snapshot places the car immediately',
    Math.abs(client.car.x) < 1e-6, `x=${fmt(client.car.x, 3)}`)

  // Next snapshot 0.5 m ahead (10 m/s at 20 Hz): must ease, not teleport.
  client.cars.applyNet([{ ...base, x: 0, z: 0.5, speed: 10 }])
  client.cars.step(DT, local, { moveX: 0, moveZ: 0, handbrake: false, run: false })
  const mid = client.car.z
  check('car eases toward the new snapshot instead of teleporting',
    mid > 0.05 && mid < 0.45, `z=${fmt(mid, 3)} after one 60 Hz step`)
  for (let i = 0; i < 4; i++) client.cars.step(DT, local, { moveX: 0, moveZ: 0, handbrake: false, run: false })
  check('car reaches the snapshot pose at the end of the window',
    Math.abs(client.car.z - 0.5) < 0.01, `z=${fmt(client.car.z, 3)}`)
}

console.log(failures === 0 ? '\nALL MULTIPLAYER CHECKS PASSED' : `\n${failures} MULTIPLAYER CHECK(S) FAILED`)
fs.rmSync(outDir, { recursive: true, force: true })
process.exit(failures === 0 ? 0 : 1)
