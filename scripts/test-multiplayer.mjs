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
    deform: 'src/game/vehicle/deform.ts',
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
const { makeDeformable } = require(path.join(outDir, 'deform.cjs'))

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
  const wheels = [0, 1, 2, 3].map((i) => {
    const pivot = new THREE.Group()
    const spin = new THREE.Group()
    pivot.add(spin)
    tilt.add(pivot)
    return { pivot, spin, front: i < 2, rest: 0.3 }
  })
  // A body panel so the crash deformation has something to dent.
  tilt.add(new THREE.Mesh(new THREE.BoxGeometry(1.8, 1, 4.4, 4, 2, 6)))
  const rig = {
    root, tilt, doors, steer: new THREE.Group(), seats, wheels,
    gripL: new THREE.Vector3(), gripR: new THREE.Vector3(), starter: new THREE.Vector3(),
    lights: { brake: [], head: [] },
    def, dispose() {},
  }
  rig.deform = makeDeformable(rig)
  return rig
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

// =========================================================================
console.log('\n5. client car animations mirror the host')
// =========================================================================
{
  const host = makeWorld()
  const client = makeWorld()
  client.cars.remote = true
  const local = mkChar()
  local.spawn(80, 80, 0)
  const hostLocal = mkChar()
  hostLocal.spawn(80, 80, 0)
  host.car.engineOn = true

  // Host drives with steering; stream 20 Hz snapshots to the client at 60 Hz.
  const keys = { moveX: 0.45, moveZ: 1, handbrake: false, run: false }
  for (let i = 0; i < 150; i++) {
    host.car.step(DT, { throttle: 1, steer: 0.45, handbrake: false }, [], flat, () => 'asphalt', null)
    if (i % 3 === 0) client.cars.applyNet(host.cars.netState())
    client.cars.step(DT, local, keys)
  }
  // Wheel spin: client tyres roll at the host's rate (phase lags by <=1 snapshot).
  const hostSpin = host.car.p.wheelStates[2].spinAngle
  const clientSpin = client.car.p.wheelStates[2].spinAngle
  const hostRate = host.car.p.wheelStates[2].spin
  const clientRate = client.car.p.wheelStates[2].spin
  const expectedLag = Math.abs(hostRate) / CONFIG.network.snapshotRate
  check('client wheels roll at the host spin rate',
    Math.abs(clientSpin) > 20 && Math.abs(clientRate - hostRate) < 0.5 &&
    Math.abs(hostSpin - clientSpin) <= expectedLag + 0.5,
    `host ${fmt(hostSpin, 1)} rad @ ${fmt(hostRate, 1)}/s, client ${fmt(clientSpin, 1)} rad @ ${fmt(clientRate, 1)}/s`)
  check('client wheel meshes rotate (not frozen at 0)',
    Math.abs(client.car.rig.wheels[2].spin.rotation.x) > 0.5,
    `rot.x ${fmt(client.car.rig.wheels[2].spin.rotation.x, 2)}`)

  // Steering: front wheel yaw + steering wheel follow the host (smoothed).
  const steerGap = Math.abs(client.car.steerAngle - host.car.steerAngle)
  const wheelSteerGap = Math.abs(client.car.rig.wheels[0].pivot.rotation.y - host.car.steerAngle)
  const rimGap = Math.abs(client.car.rig.steer.rotation.z + host.car.steerAngle * CONFIG.car.steerWheelGain)
  check('client front wheels + steering rim follow the host steer angle',
    steerGap < 0.06 && wheelSteerGap < 0.06 && rimGap < 0.06,
    `steer gap ${fmt(steerGap, 3)} rad, wheel ${fmt(wheelSteerGap, 3)}, rim ${fmt(rimGap, 3)}`)

  // Suspension travel and wheel contact patches (skid marks / tyre audio).
  let maxSuspGap = 0
  for (let i = 0; i < 4; i++) {
    maxSuspGap = Math.max(maxSuspGap,
      Math.abs(client.car.suspensionTravel[i] - host.car.suspensionTravel[i]))
  }
  check('client suspension travel follows the host',
    maxSuspGap < 0.02, `max gap ${fmt(maxSuspGap * 1000, 1)} mm`)
  const cw = client.car.p.wheelStates
  check('client wheel contact patches are populated for skid marks/audio',
    cw.every((w) => w.contact) && Math.hypot(cw[0].wx - client.car.x, cw[0].wz - client.car.z) > 0.2 &&
    client.car.p.surface === 'asphalt',
    `contact ${cw.map((w) => w.contact ? 1 : 0).join('')}, surface ${client.car.p.surface}`)

  // Door + landing squash sync.
  host.car.setDoor(0, 0.8)
  host.car['landSquash'] = 1
  client.cars.applyNet(host.cars.netState())
  for (let i = 0; i < 8; i++) client.cars.step(DT, local, keys)
  check('client door opening follows the host',
    Math.abs(client.car.doorsOpen[0] - host.car.doorsOpen[0]) < 0.02 &&
    Math.abs(client.car.rig.doors[0].rotation.y
      - host.car.rig.def.doors[0].open * host.car.doorsOpen[0]) < 0.02,
    `client door ${fmt(client.car.doorsOpen[0], 3)} vs host ${fmt(host.car.doorsOpen[0], 3)}`)
  check('client landing squash dips the body like the host',
    client.car.squash > 0.5 && client.car.rig.tilt.position.y < -0.02,
    `squash ${fmt(client.car.squash, 2)}, tilt.y ${fmt(client.car.rig.tilt.position.y, 3)}`)
}

// =========================================================================
console.log('\n6. scripted car-entry rig streams with world orientation')
// =========================================================================
{
  const hostChar = mkChar()
  const anchor = new THREE.Group()
  anchor.rotation.y = 0.9
  anchor.position.set(5, 0, -3)
  anchor.add(hostChar.group)
  hostChar.group.position.set(0.3, 0.4, -0.2)
  hostChar.group.rotation.y = 0.35
  hostChar.netScriptedRig = true
  const pose = hostChar.pose()
  check('scripted (non-ragdoll) pose carries a full rig',
    Array.isArray(pose.rag) && pose.rag.length === 63, pose.rag ? `${pose.rag.length} numbers` : 'missing')

  const puppet = mkChar()
  puppet.spawn(0, 0, 0)
  puppet.setNetworkPose(pose)
  puppet.updateRemote(DT)
  const wp = new THREE.Vector3()
  hostChar.group.getWorldPosition(wp)
  const wq = new THREE.Quaternion()
  hostChar.group.getWorldQuaternion(wq)
  const rootErr = puppet.position.distanceTo(wp)
  const qErr = Math.abs(puppet.group.quaternion.x - wq.x) + Math.abs(puppet.group.quaternion.y - wq.y)
    + Math.abs(puppet.group.quaternion.z - wq.z) + Math.abs(puppet.group.quaternion.w - wq.w)
  check('parented scripted rig keeps its world position + orientation on the client',
    rootErr < 2e-4 && qErr < 2e-4,
    `root ${fmt(rootErr * 1000, 2)} mm, quat ${fmt(qErr * 1000, 2)}e-3`)
}

// =========================================================================
console.log('\n7. F2 flight works + streams its pose in multiplayer')
// =========================================================================
{
  const hostChar = mkChar()
  hostChar.spawn(0, 0, 0)
  hostChar.flying = true
  hostChar.velocity.y = Math.max(hostChar.velocity.y, 0)
  for (let i = 0; i < 60; i++) {
    hostChar.step(DT, vec.set(0, 0, 1), false, false, true, false) // forward + ascend
  }
  check('flying climbs with jump held and moves forward',
    hostChar.position.y > 3 && hostChar.position.z > 3 && !hostChar.grounded,
    `y ${fmt(hostChar.position.y, 2)} m, z ${fmt(hostChar.position.z, 2)} m`)
  const pose = hostChar.pose()
  check('flight pose carries the flying flag + vertical velocity',
    pose.flying === true && Math.abs((pose.vy ?? 0) - hostChar.velocity.y) < 1e-6,
    `flying=${pose.flying}, vy ${fmt(pose.vy ?? 0, 2)}`)

  // Remote puppet: gets the flying flag and plays the flight animation.
  const puppet = mkChar()
  puppet.spawn(0, 0, 0)
  for (let i = 0; i < 60; i++) {
    hostChar.step(DT, vec.set(0, 0, 1), false, false, true, false)
    if (i % 3 === 0) puppet.setNetworkPose(hostChar.pose()) // 20 Hz snapshots
    puppet.updateRemote(DT)
  }
  check('remote puppet mirrors flight position + flag',
    puppet.flying === true && Math.abs(puppet.position.y - hostChar.position.y) < 0.5,
    `puppet y ${fmt(puppet.position.y, 2)} vs host ${fmt(hostChar.position.y, 2)}, flying=${puppet.flying}`)
  const flyBlend = puppet['flyBlend']
  check('remote puppet blends into the flight animation (wings out)',
    flyBlend > 0.8 && puppet.rig.armL.rotation.z < -0.5,
    `flyBlend ${fmt(flyBlend, 2)}, armL.z ${fmt(puppet.rig.armL.rotation.z, 2)}`)

  // Descend works (C / Ctrl while flying).
  const yBefore = hostChar.position.y
  for (let i = 0; i < 90; i++) {
    hostChar.step(DT, vec.set(0, 0, 0), false, false, false, true)
  }
  check('flying descends with the descend input',
    hostChar.position.y < yBefore - 2,
    `y ${fmt(yBefore, 2)} → ${fmt(hostChar.position.y, 2)} m`)

  // Leaving flight blends the flight pose back out (land safely first so
  // the high-fall ragdoll doesn't take over the test character).
  hostChar.flying = false
  hostChar.position.set(0, 0, 0)
  hostChar.velocity.set(0, 0, 0)
  for (let i = 0; i < 60; i++) hostChar.step(DT, vec.set(0, 0, 0), false, false, false, false)
  puppet.setNetworkPose(hostChar.pose())
  puppet.updateRemote(DT)
  check('flight flag clears on remote when the host stops flying',
    puppet.flying === false)
  for (let i = 0; i < 60; i++) puppet.updateRemote(DT)
  check('remote flight animation blends back out',
    puppet['flyBlend'] < 0.05, `flyBlend ${fmt(puppet['flyBlend'], 3)}`)
}

// =========================================================================
console.log('\n8. car crash damage is streamed to the client')
{
  const host = makeWorld()
  const client = makeWorld()
  client.cars.remote = true

  // Host dents its car hard and takes heavy damage (rolled so nothing blows).
  host.car.health.damage = 0.45
  host.car.health.crash(80, () => 0.99)
  host.car.lastDent = { x: 0, y: 0.5, z: 1.6, nx: 0, nz: -1, r: 1.2, d: 0.3 }
  const snap = host.cars.netState()[0]
  check('the snapshot carries the car damage state',
    snap.dmg !== undefined && snap.stage !== undefined && snap.engFail !== undefined && snap.soot !== undefined,
    `dmg ${fmt(snap.dmg, 2)}, stage ${snap.stage}, soot ${snap.soot}`)
  client.cars.applyNet([snap])
  check('the client adopts the host damage',
    Math.abs(client.car.health.damage - host.car.health.damage) < 1e-6 && client.car.health.stage === host.car.health.stage,
    `stage ${client.car.health.stage} vs ${host.car.health.stage}`)
  check('a damaged client car emits smoke/fire like the host',
    client.car.health.smokeLevel === host.car.health.smokeLevel,
    `${client.car.health.smokeLevel} vs ${host.car.health.smokeLevel}`)

  // Dent: the host's dent event is applied to the client's own panel.
  const before = new Float32Array(client.car.rig.deform[0].pos)
  client.cars.netDent(0, 0, 0.5, 1.6, 0, -1, 1.2, 0.3)
  let moved = 0
  for (let i = 0; i < client.car.rig.deform[0].pos.length; i += 3) {
    moved = Math.max(moved, Math.hypot(
      client.car.rig.deform[0].pos[i] - before[i],
      client.car.rig.deform[0].pos[i + 1] - before[i + 1],
      client.car.rig.deform[0].pos[i + 2] - before[i + 2]))
  }
  check('a dent message deforms the client body in the same place', moved > 0.05, `${fmt(moved, 3)} m`)

  // Exploded: the wreck is scorched on the client too.
  const boomSnap = { ...host.cars.netState()[0], stage: 4, soot: true, dmg: 1 }
  client.cars.applyNet([boomSnap])
  check('an exploded car is scorched on the client', client.car.health.exploded)
  client.cars.netBoom(0, 0.5, 0) // must not throw
  check('a boom message runs on the client without error', true)
}

console.log(failures === 0 ? '\nALL MULTIPLAYER CHECKS PASSED' : `\n${failures} MULTIPLAYER CHECK(S) FAILED`)
fs.rmSync(outDir, { recursive: true, force: true })
process.exit(failures === 0 ? 0 : 1)
