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
const { CONFIG, CAR_SCALE, seatStandSpot, seatedRootOffsetY } = require(path.join(outDir, 'cfg.cjs'))
const { buildCharacter } = require(path.join(outDir, 'rig.cjs'))
const { applySeatPose, makeSeatRig } = require(path.join(outDir, 'seat.cjs'))
const { Character } = require(path.join(outDir, 'char.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const { CarEntry } = require(path.join(outDir, 'entry.cjs'))
const { buildCarRig, cloneCarLights } = require(path.join(outDir, 'model.cjs'))
const { GLTFLoader } = require('three/examples/jsm/loaders/GLTFLoader.js')

const AM = CONFIG.car.anchors
const A = { ...AM, seat: AM.seats[0], doorOpen: AM.doors[0]?.open ?? 0, doorHinge: AM.doors[0]?.hinge ?? null }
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
    root, tilt, doors: [door], steer, seats: [seat], wheels,
    gripL: new THREE.Vector3(), gripR: new THREE.Vector3(),
    starter: new THREE.Vector3(A.starter.x, A.starter.y, A.starter.z),
    lights: { brake: [], head: [] },
    def: CONFIG.car.models.charger,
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
  // Same sink-into-the-seat offset CarEntry applies when it seats a driver.
  rig.group.position.set(0, seatedRootOffsetY(CONFIG.car.models.charger, 0), 0)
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
  // SeatRig targets are in the rig ROOT's space (which sits seatDrop below
  // the seat anchor), so take that offset back out to get car-frame points.
  const unDrop = new THREE.Vector3(0, seatedRootOffsetY(CONFIG.car.models.charger, 0), 0)
  const rimMinusX = seatRig.gripR.clone().add(unDrop).add(new THREE.Vector3(A.seat.x, A.seat.y, A.seat.z))
  const rimPlusX = seatRig.gripL.clone().add(unDrop).add(new THREE.Vector3(A.seat.x, A.seat.y, A.seat.z))
  check('driver hand (right, −X) on the rim', hl.distanceTo(rimMinusX) < 0.03,
    `${fmt(hl.distanceTo(rimMinusX) * 100, 1)} cm from its grip`)
  check('driver hand (left, +X) on the rim', hr.distanceTo(rimPlusX) < 0.03,
    `${fmt(hr.distanceTo(rimPlusX) * 100, 1)} cm from its grip`)

  // Body fits the cabin
  const box = new THREE.Box3().setFromObject(rig.group)
  const size = box.getSize(new THREE.Vector3())
  const roof = 1.49 * CAR_SCALE
  const cushion = 0.53 * CAR_SCALE
  const dash = 0.60 * CAR_SCALE
  check('head clears the roof', box.max.y < roof - 0.01,
    `top of head at y=${fmt(box.max.y)} (roof ${fmt(roof, 2)}, headliner ~${fmt(roof - 0.08, 2)})`)
  check('feet above the floor', box.min.y > 0.02, `lowest point y=${fmt(box.min.y)}`)
  const hipsW = rig.hips.getWorldPosition(new THREE.Vector3())
  check('pelvis on the cushion', hipsW.y > cushion - 0.08 && hipsW.y < cushion + 0.12,
    `hip pivot y=${fmt(hipsW.y)} (cushion top ${fmt(cushion, 2)} + thigh radius)`)
  check('knees stay behind the dash', box.max.z < dash + 0.04,
    `front of body z=${fmt(box.max.z)} (dash ${fmt(dash, 2)})`)
  // Cabin half-width = the charger's body half width (1.06 m) × the car scale.
  const cabinHalf = 1.06 * CAR_SCALE
  check('body inside the cabin width', box.min.x > 0 && box.max.x < cabinHalf - 0.05,
    `x ${fmt(box.min.x)}..${fmt(box.max.x)} (inner door ${fmt(cabinHalf - 0.05)})`)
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

// (Car physics now lives in scripts/test-vehicle.mjs — the GTA V handling
// model has its own harness: launch, gearing, grip, surfaces, collisions.)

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
  entry.startEnter({ car, char, scene, ground: flat, seat: 0 })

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
  check('whole sequence under 6 s', drivingAt !== null && drivingAt < 6, `${fmt(drivingAt, 2)} s`)
  check('door is shut when driving starts', Math.abs(car.doorsOpen[0]) < 1e-6, `door ${fmt(car.doorsOpen[0])}`)
  check('driver is parented to the seat', char.group.parent === rig.seats[0],
    `parent=${char.group.parent === rig.seats[0] ? 'seat' : 'not seat'}`)
  check('rig is in the seated pose', entry.poseParams.blend > 0.99, `blend ${fmt(entry.poseParams.blend, 2)}`)
  // While getting in the body is still stepping up from OUTSIDE the car, so
  // it rises above the (now lower) roof like a person beside a low coupe —
  // what matters is that it never gains height over standing.
  const standingTop = 1.86 * CONFIG.player.bodyScale + 0.12
  check('getting in never hoists the body above standing height', peakTop < standingTop,
    `peak body top y=${fmt(peakTop)} (standing ${fmt(standingTop, 2)})`)
  check('nothing pokes past the dashboard while climbing in', peakZ < 0.60 * CAR_SCALE + 0.04,
    `peak z=${fmt(peakZ)} (dash ${fmt(0.60 * CAR_SCALE, 2)})`)

  // Head look-at-camera is measured from the world facing: while seated it
  // must be the car's yaw (a stale walk-up yaw made the head twist sideways).
  check('seated facing matches the car (head look is correct)',
    Math.abs(Math.atan2(Math.sin(char.yaw - car.yaw), Math.cos(char.yaw - car.yaw))) < 0.01,
    `char.yaw ${fmt(char.yaw, 2)} vs car.yaw ${fmt(car.yaw, 2)}`)

  // Where is the character now, in world space, vs the driver's seat?
  char.group.updateWorldMatrix(true, false)
  const seatWorld = rig.seats[0].getWorldPosition(new THREE.Vector3())
  const charWorld = char.group.getWorldPosition(new THREE.Vector3())
  // The seated rig root sits seatDrop below the anchor (so the hips land on
  // the cushion in the smaller cabin).
  const dropVec = new THREE.Vector3(0, seatedRootOffsetY(CONFIG.car.models.charger, 0), 0).applyQuaternion(rig.seats[0].getWorldQuaternion(new THREE.Quaternion()))
  check('sits at the seat anchor', seatWorld.clone().add(dropVec).distanceTo(charWorld) < 1e-6,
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
  const seatAfter = rig.seats[0].getWorldPosition(new THREE.Vector3())
  const charAfter = char.group.getWorldPosition(new THREE.Vector3())
  const dropAfter = new THREE.Vector3(0, seatedRootOffsetY(CONFIG.car.models.charger, 0), 0).applyQuaternion(rig.seats[0].getWorldQuaternion(new THREE.Quaternion()))
  check('driver rides along with the car', seatAfter.clone().add(dropAfter).distanceTo(charAfter) < 1e-6)

  // --- and back out ---
  const back = []
  entry.startExit({ car, char, scene, ground: flat })
  let t2 = 0
  let outAt = null // the car keeps rolling after the driver is out
  for (let i = 0; i < 60 * 8; i++) {
    entry.update(DT, { steer: 0 })
    // The character is handed back to the world at the end of climbOut, i.e.
    // on the tick the phase flips to shutOut — record the car's pose then.
    if (entry.phase === 'shutOut' && !outAt) outAt = { x: car.x, z: car.z, yaw: car.yaw }
    car.step(DT, { throttle: 0, steer: 0, handbrake: true }, cols, flat)
    t2 += DT
    if (back[back.length - 1] !== entry.phase) back.push(entry.phase)
    if (entry.phase === 'idle') break
  }
  console.log('       exit phases: ' + back.join(' → '))
  check('exit ends standing on the kerb',
    entry.phase === 'idle' && char.group.parent === scene && !char.scripted, `phase ${entry.phase}`)
  const stand = seatStandSpot(CONFIG.car.models.charger, 0)
  const wantX = outAt.x + stand.x * Math.cos(outAt.yaw) + stand.z * Math.sin(outAt.yaw)
  const wantZ = outAt.z - stand.x * Math.sin(outAt.yaw) + stand.z * Math.cos(outAt.yaw)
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
  // Real Charger 2.11 × 1.50 × 5.10 m, brought into the world at CAR_SCALE so
  // it sits right next to the 1.26 m character and the lanes.
  check('car is Charger sized for the world scale',
    Math.abs(size.x - 2.11 * CAR_SCALE) < 0.15 && Math.abs(size.z - 5.10 * CAR_SCALE) < 0.3 &&
    Math.abs(size.y - 1.50 * CAR_SCALE) < 0.15,
    `${fmt(size.x, 2)} × ${fmt(size.y, 2)} × ${fmt(size.z, 2)} m (scale ${CAR_SCALE})`)
  check('sits on the ground plane', Math.abs(box.min.y) < 0.05, `lowest point y=${fmt(box.min.y)}`)
  // Collision shape must be the true model box, including its centre offset.
  const carGlb = new Car(rig)
  const glbCenter = box.getCenter(new THREE.Vector3())
  const glbObb = carGlb.p.obb
  check('collision OBB matches the GLB bbox (half extents + centre offset)',
    Math.abs(glbObb.hw * 2 - size.x) < 1e-6 && Math.abs(glbObb.hl * 2 - size.z) < 1e-6 &&
    Math.abs(glbObb.cx - glbCenter.x) < 1e-6 && Math.abs(glbObb.cz - glbCenter.z) < 1e-6,
    `obb ${fmt(glbObb.hw * 2, 3)} × ${fmt(glbObb.hl * 2, 3)} m, centre z ${fmt(glbObb.cz, 3)} (box ${fmt(glbCenter.z, 3)})`)
  check('every part casts + receives shadows',
    rig.root.getObjectsByProperty('castShadow', false).filter((o) => o.isMesh).length === 0)

  // Door: opening must swing the rear edge OUTWARD (+X), not into the cabin.
  const doorRear = () => {
    rig.root.updateMatrixWorld(true)
    const b = new THREE.Box3().setFromObject(rig.doors[0])
    return b
  }
  rig.doors[0].rotation.y = 0
  const shut = doorRear()
  rig.doors[0].rotation.y = A.doorOpen
  const open = doorRear()
  check('door opens outward', open.max.x > shut.max.x + 0.25,
    `rear edge x ${fmt(shut.max.x)} → ${fmt(open.max.x)} at ${fmt(Math.abs(A.doorOpen) * 180 / Math.PI, 0)}°`)

  // Steering: the wheel must spin about its own (tilted) axis, not orbit.
  rig.doors[0].rotation.y = 0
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

  // Steering DIRECTION: a left turn (positive road-wheel angle) must turn the
  // rim's top toward the car's left (+X), and the hands ride that same turn.
  const rimUp = (angle) => {
    rig.steer.rotation.z = angle
    rig.root.updateMatrixWorld(true)
    return new THREE.Vector3(0, 1, 0).applyQuaternion(rig.steer.getWorldQuaternion(new THREE.Quaternion()))
  }
  const up0 = rimUp(0)
  const upLeft = rimUp(-0.3 * CONFIG.car.steerWheelGain)
  const upRight = rimUp(+0.3 * CONFIG.car.steerWheelGain)
  check('steering wheel turns left for a left steer', upLeft.x > up0.x + 0.2,
    `rim top x ${fmt(up0.x, 2)} → ${fmt(upLeft.x, 2)}`)
  check('steering wheel turns right for a right steer', upRight.x < up0.x - 0.2,
    `rim top x ${fmt(up0.x, 2)} → ${fmt(upRight.x, 2)}`)
  // …and the hand targets rotate the same way about the column.
  {
    const seatRig = makeSeatRig(CONFIG.car.models.charger)
    const hi = seatRig.gripR.clone(), lo = new THREE.Vector3()
    const q = new THREE.Quaternion().setFromAxisAngle(seatRig.wheelAxis, -0.3 * CONFIG.car.steerWheelGain)
    lo.copy(hi).sub(seatRig.wheelCenter).applyQuaternion(q).add(seatRig.wheelCenter)
    check('hands ride the same left turn as the rim', lo.x > hi.x + 0.05,
      `grip x ${fmt(hi.x, 2)} → ${fmt(lo.x, 2)}`)
  }
  rig.steer.rotation.z = 0

  // Wheels: each pivot sits at its own tyre centre (so spin/steer look right).
  const wbox = (w) => { rig.root.updateMatrixWorld(true); return new THREE.Box3().setFromObject(w.pivot) }
  const w0 = rig.wheels[0]
  const wc = wbox(w0).getCenter(new THREE.Vector3())
  // Compare in the pivot's OWN parent frame: the norm group is scaled, so the
  // world centre and the local pivot position are not in the same units.
  w0.pivot.parent.updateMatrixWorld(true)
  const wcLocal = w0.pivot.parent.worldToLocal(wc.clone())
  check('wheel pivot at the tyre centre', wcLocal.distanceTo(w0.pivot.position) < 0.02,
    `${fmt(wcLocal.distanceTo(w0.pivot.position) * 100, 1)} cm off`)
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
