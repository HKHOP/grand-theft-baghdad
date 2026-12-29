#!/usr/bin/env node
/**
 * Build EVERY car model's rig from its REAL GLB and check that it is wired
 * up correctly: wheels at the corners, fronts at +Z, pivots on the tyre
 * centre, doors opening outward, steering wheels spinning in place, lamps on
 * the right end, and anchors that keep the driver inside the cabin.
 *
 * Run: node scripts/test-models.mjs [model ...]
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-models')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    model: 'src/game/vehicle/CarModel.ts',
    car: 'src/game/vehicle/Car.ts',
    rig: 'src/game/character/buildCharacter.ts',
    seat: 'src/game/character/seatPose.ts',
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
globalThis.self = globalThis
globalThis.createImageBitmap = async () => ({ width: 1, height: 1, close() {} })
const THREE = require('three')
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { buildCarRig } = require(path.join(outDir, 'model.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const { buildCharacter } = require(path.join(outDir, 'rig.cjs'))
const { applySeatPose, makeSeatRig } = require(path.join(outDir, 'seat.cjs'))
const { GLTFLoader } = require('three/examples/jsm/loaders/GLTFLoader.js')

const fmt = (n, d = 2) => Number(n).toFixed(d)
let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}

const wanted = process.argv.slice(2)
const models = Object.entries(CONFIG.car.models).filter(([k]) => !wanted.length || wanted.includes(k))

for (const [name, def] of models) {
  console.log(`\n=== ${name} (${def.type}) — ${def.glb}.glb`)
  const file = path.join(root, 'src/game/assets/car', `${def.glb}.glb`)
  const buf = fs.readFileSync(file)
  const gltf = await new Promise((res, rej) =>
    new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', res, rej))
  const built = buildCarRig(gltf.scene, def)
  const rig = built.rig
  rig.root.updateMatrixWorld(true)

  const box = new THREE.Box3().setFromObject(rig.root)
  const size = box.getSize(new THREE.Vector3())
  console.log(`       box ${fmt(size.x)} wide × ${fmt(size.y)} tall × ${fmt(size.z)} long, lowest y=${fmt(box.min.y)}`)
  check('real car size (length along Z, width along X)',
    size.z > 3.8 && size.z < 6.2 && size.x > 1.6 && size.x < 2.6 && size.y > 1.1 && size.y < 2.3,
    `${fmt(size.x)} × ${fmt(size.y)} × ${fmt(size.z)}`)
  check('sits on the ground plane', Math.abs(box.min.y) < 0.08, `lowest point y=${fmt(box.min.y)}`)
  check('centred on its own origin', Math.abs(box.getCenter(new THREE.Vector3()).x) < 0.15,
    `x centre ${fmt(box.getCenter(new THREE.Vector3()).x)}`)

  // --- wheels ------------------------------------------------------------
  check('has four wheel pivots', rig.wheels.length === 4, `${rig.wheels.length}`)
  if (rig.wheels.length === 4) {
    const front = rig.wheels.filter((w) => w.front)
    check('two front wheels steer', front.length === 2)
    const centres = rig.wheels.map((w) => new THREE.Box3().setFromObject(w.pivot).getCenter(new THREE.Vector3()))
    const frontZ = (centres[0].z + centres[1].z) / 2
    const rearZ = (centres[2].z + centres[3].z) / 2
    const track = Math.abs(centres[0].x - centres[1].x)
    const wb = frontZ - rearZ
    console.log(`       wheels: wheelbase ${fmt(wb)} m, track ${fmt(track)} m, front z ${fmt(frontZ)}, rear z ${fmt(rearZ)}, radius ${fmt(rig.wheels[0].rest)}`)
    check('front wheels are in front (+Z) of the rear ones', frontZ > rearZ + 1.4, `wb ${fmt(wb)} m`)
    // Rig order is [FL, FR, RL, RR] with +X = left.
    check('wheels are ordered left/right correctly (FL on +X)',
      centres[0].x > 0 && centres[1].x < 0 && centres[2].x > 0 && centres[3].x < 0,
      `x ${centres.map((c) => fmt(c.x, 1)).join(', ')}`)
    check('wheelbase / track are road-car sane', wb > 2.2 && wb < 3.9 && track > 1.2 && track < 2.1,
      `${fmt(wb)} / ${fmt(track)}`)
    // pivot at the tyre centre (compare in world space: some models carry a
    // normalising rotation/offset on their wheel group)
    const off = centres.map((c, i) => {
      const p = rig.wheels[i].pivot
      return c.distanceTo(p.parent.localToWorld(p.position.clone()))
    })
    check('every wheel pivot sits on its tyre centre', Math.max(...off) < 0.06,
      `max ${fmt(Math.max(...off) * 100, 1)} cm off`)
    // spin keeps the pivot still (bad pivot = an orbiting wheel)
    const w0 = rig.wheels[0]
    const c0 = new THREE.Box3().setFromObject(w0.pivot).getCenter(new THREE.Vector3())
    w0.spin.rotation.x = 0.8
    rig.root.updateMatrixWorld(true)
    const c1 = new THREE.Box3().setFromObject(w0.pivot).getCenter(new THREE.Vector3())
    check('a wheel spins about its own axle', c0.distanceTo(c1) < 0.03, `centre drift ${fmt(c0.distanceTo(c1) * 100, 1)} cm`)
    w0.spin.rotation.x = 0

    // the physics car should measure the same geometry
    const car = new Car(rig)
    const p = car.p
    check('physics body uses the model\'s wheelbase', Math.abs(p.wheelStates[0].geom.lz * 2 - wb) < 0.2,
      `body ${fmt(Math.abs(p.wheelStates[0].geom.lz) * 2)} vs model ${fmt(wb)}`)
  }

  // --- wheels follow the body when it rolls over ---------------------------
  {
    const wp = (o) => o.getWorldPosition(new THREE.Vector3())
    const restY = wp(rig.wheels[0].pivot).y
    rig.tilt.rotation.z = Math.PI / 2
    rig.root.updateMatrixWorld(true)
    const rolledY = wp(rig.wheels[0].pivot).y
    rig.tilt.rotation.z = 0
    rig.root.updateMatrixWorld(true)
    check('wheels roll with the body (no floating tyres when flipped)',
      rolledY > restY + 0.3, `wheel y ${fmt(restY)} → ${fmt(rolledY)} when rolled 90°`)
  }

  // --- doors ---------------------------------------------------------------
  if (def.doors.length) {
    def.doors.forEach((dd, i) => {
      const g = rig.doors[i]
      const closed = new THREE.Box3().setFromObject(g)
      g.rotation.y = dd.open
      rig.root.updateMatrixWorld(true)
      const open = new THREE.Box3().setFromObject(g)
      // The door must swing OUTWARD: its outer skin moves further from the
      // car's centreline than it was closed.
      const seat = [...def.seats].filter((s) => s.door === i)[0]
      const side = seat ? (seat.x >= 0 ? 1 : -1) : 1
      const closedOuter = side > 0 ? closed.max.x : -closed.min.x
      const openOuter = side > 0 ? open.max.x : -open.min.x
      const moved = openOuter - closedOuter
      check(`door ${i} (${dd.node}) opens outward`, moved > 0.15,
        `outer skin ${fmt(closedOuter)} → ${fmt(openOuter)} m at ${fmt((dd.open * 180) / Math.PI, 0)}°`)
      g.rotation.y = 0
    })
  } else {
    check('no door node (body is one shell) — door beat is a no-op', true, 'skipped')
  }
  check('has seats for passengers', def.seats.length >= 2, `${def.seats.length} seats`) 

  // --- steering wheel -------------------------------------------------------
  if (def.parts.steer) {
    const hub = new THREE.Vector3(def.steer.x, def.steer.y, def.steer.z)
    const b0 = new THREE.Box3().setFromObject(rig.steer.parent).getCenter(new THREE.Vector3())
    rig.steer.rotation.z = 1.0
    rig.root.updateMatrixWorld(true)
    const b1 = new THREE.Box3().setFromObject(rig.steer.parent).getCenter(new THREE.Vector3())
    check('the steering wheel spins in place', b0.distanceTo(hub) < 0.08 && b1.distanceTo(hub) < 0.08 &&
      b0.distanceTo(b1) < 0.05,
      `centre drift ${fmt(b0.distanceTo(hub) * 100, 1)} / ${fmt(b1.distanceTo(hub) * 100, 1)} cm, move ${fmt(b0.distanceTo(b1) * 100, 1)} cm`)
    rig.steer.rotation.z = 0
  }

  // --- lamps ----------------------------------------------------------------
  const brakeM = rig.lights.brake
  const headM = rig.lights.head
  check('lamp materials found in the GLB', brakeM.length >= 1 && headM.length >= 1,
    `${brakeM.length} brake, ${headM.length} head`)
  if (brakeM.length && headM.length) {
    const zOf = (mats) => {
      const zs = []
      rig.root.updateMatrixWorld(true)
      rig.root.traverse((o) => {
        if (!o.isMesh) return
        const list = Array.isArray(o.material) ? o.material : [o.material]
        if (!list.some((m) => mats.includes(m))) return
        zs.push(new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()).z)
      })
      return zs.length ? zs.reduce((a, b) => a + b, 0) / zs.length : 0
    }
    const zb = zOf(brakeM), zh = zOf(headM)
    console.log(`       lamps: brake z=${fmt(zb)}, head z=${fmt(zh)}`)
    check('brake lamps are at the rear (−Z), head lamps at the front (+Z)', zb < -0.5 && zh > 0.5,
      `brake ${fmt(zb)}, head ${fmt(zh)}`)
    check('brake lamps glow red', brakeM.every((m) => m.emissive.r > 0.8 && m.emissive.g < 0.2))
    check('head lamps glow warm white', headM.every((m) => m.emissive.r > 0.8 && m.emissive.g > 0.8))
  }

  // --- anchors & the seated driver ------------------------------------------
  const seatRig = makeSeatRig(def)
  const charRig = buildCharacter(0x2e7d6b)
  const carRoot = new THREE.Group()
  const tilt = new THREE.Group()
  carRoot.add(tilt)
  const seat = new THREE.Group()
  const ds = def.seats[0]
  seat.position.set(ds.x, ds.y, ds.z)
  tilt.add(seat)
  seat.add(charRig.group)
  charRig.group.position.set(0, 0, 0)
  applySeatPose(charRig, { blend: 1, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0.06 }, seatRig)
  carRoot.updateMatrixWorld(true)
  const body = new THREE.Box3().setFromObject(charRig.group)
  console.log(`       seated driver box: y ${fmt(body.min.y)}..${fmt(body.max.y)} (roof ${fmt(size.y)}), z ${fmt(body.min.z)}..${fmt(body.max.z)}`)
  check('the seated driver sits inside the body (above the floor, under the roof)',
    body.min.y > -0.05 && body.max.y < size.y + 0.02,
    `y ${fmt(body.min.y)}..${fmt(body.max.y)} vs body height ${fmt(size.y)}`)
  const gripDist = charRig.handL.getWorldPosition(new THREE.Vector3())
    .distanceTo(new THREE.Vector3(def.steer.x, def.steer.y, def.steer.z))
  check('the driver\'s hands reach the steering wheel', gripDist < 0.55, `${fmt(gripDist * 100, 0)} cm from the hub`)

  // --- it actually drives, and the rig follows -----------------------------
  {
    const car = new Car(rig)
    car.placeAt(0, 0, 0, () => 0)
    car.engineOn = true
    const w0 = rig.wheels[0]
    const spin0 = w0.spin.rotation.x
    const steer0 = w0.pivot.rotation.y
    let maxSteer = 0, maxSpin = 0
    for (let i = 0; i < 60 * 2; i++) {
      car.step(1 / 60, { throttle: 1, steer: 0.5, handbrake: false }, [], () => 0, () => 'asphalt')
      maxSteer = Math.max(maxSteer, Math.abs(w0.pivot.rotation.y - steer0))
      maxSpin = Math.max(maxSpin, Math.abs(w0.spin.rotation.x - spin0))
    }
    check('drives with the real rig (2 s of throttle)', car.z > 8 && Math.abs(car.speed) > 8,
      `z=${fmt(car.z, 1)} m, ${fmt(car.speed * 3.6, 0)} km/h`)
    check('the wheel meshes spin and steer', maxSpin > 5 && maxSteer > 0.1,
      `spin ${fmt(maxSpin, 1)} rad, steer ${fmt((maxSteer * 180) / Math.PI, 0)}°`)
  }
}

console.log(failures === 0 ? '\nALL MODEL CHECKS PASSED' : `\n${failures} MODEL CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
