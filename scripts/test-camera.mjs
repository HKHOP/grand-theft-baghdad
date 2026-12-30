#!/usr/bin/env node
/**
 * Headless camera-collision scenario test (on-foot boom + car chase boom).
 *
 * Compiles the REAL camera modules, steps them against box colliders and
 * asserts:
 *   - open field: the boom sits at the requested distance, behind the player
 *   - wall behind: the lens is pulled IN and never ends up inside the box
 *   - walking along a wall corner: no per-frame jump (the old re-solve loop
 *     juddered / stuck here), lens stays out of geometry
 *   - leaving cover: the boom releases smoothly instead of popping
 *   - the lens never dips below the terrain floor
 *
 * Run: node scripts/test-camera.mjs
 */
import esbuild from 'esbuild'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import * as THREE from 'three'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-cam')
fs.rmSync(outDir, { recursive: true, force: true })
// ESM + splitting so the tests and the camera code share ONE CONFIG object
// (lets a scenario flip a tuning knob and re-measure).
await esbuild.build({
  entryPoints: {
    cam: 'src/game/camera/ThirdPersonCamera.ts',
    carcam: 'src/game/vehicle/CarCamera.ts',
    cfg: 'src/game/config.ts',
  },
  outdir: outDir,
  absWorkingDir: root,
  bundle: true,
  splitting: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  external: ['three'],
  logLevel: 'error',
})
fs.writeFileSync(path.join(outDir, 'package.json'), '{"type":"module"}')
const load = (f) => import(pathToFileURL(path.join(outDir, f)).href)
const { ThirdPersonCamera } = await load('cam.js')
const { CarCamera } = await load('carcam.js')
const { CONFIG } = await load('cfg.js')

let fails = 0
const ok = (cond, msg) => {
  if (cond) console.log(`  ok   ${msg}`)
  else { console.log(`  FAIL ${msg}`); fails++ }
}
const box = (minX, maxX, minZ, maxZ, height = 6) => ({ minX, maxX, minZ, maxZ, height, base: 0 })
const inside = (p, b, tol = 0.02) =>
  p.x > b.minX + tol && p.x < b.maxX - tol &&
  p.y > (b.base ?? 0) + tol && p.y < b.height - tol &&
  p.z > b.minZ + tol && p.z < b.maxZ - tol

const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 2000)
const DT = 1 / 60
const cfg = CONFIG.camera

// --- 1. Open field ---------------------------------------------------------
console.log('open field')
{
  const cam = new ThirdPersonCamera([], () => 0)
  const focus = new THREE.Vector3(0, 0, 0)
  for (let i = 0; i < 90; i++) cam.update(camera, focus, DT, i === 0)
  const d = camera.position.distanceTo(new THREE.Vector3(focus.x, focus.y + cfg.eyeHeight, focus.z))
  ok(Math.abs(d - cam.distance) < 0.35, `boom sits at the requested distance (${d.toFixed(2)} m vs ${cam.distance})`)
  ok(camera.position.y > 0, `lens above the ground (${camera.position.y.toFixed(2)} m)`)
  ok(!cam.characterHidden, 'avatar stays visible in the open (camera not inside it)')
}

// --- 1b. Tight alcove: boom collapses inside the avatar → hide it -----------
console.log('tight alcove (camera inside the character)')
{
  // Back wall right behind (+Z) and side wall right beside (+X) force both
  // the boom and the shoulder offset to collapse to minBoom.
  const back = box(-3, 3, 0.35, 2)
  const side = box(0.3, 2, -2, 2)
  const cam = new ThirdPersonCamera([back, side], () => 0)
  const focus = new THREE.Vector3(0, 0, 0)
  let flips = 0, was = null
  for (let i = 0; i < 120; i++) {
    cam.update(camera, focus, DT, i === 0)
    if (i > 10) {
      if (was !== null && cam.characterHidden !== was) flips++
      was = cam.characterHidden
    }
  }
  const bodyR = Math.hypot(camera.position.x - focus.x, camera.position.z - focus.z)
  ok(bodyR < cfg.characterHideRadius, `lens collapsed into the avatar (${bodyR.toFixed(2)} m from body axis)`)
  ok(cam.characterHidden, 'avatar hidden while the lens is inside it')
  ok(flips === 0, `no hide/show flicker at the boundary (${flips} flips)`)
  ok(!inside(camera.position, back) && !inside(camera.position, side), 'lens stays out of the walls')

  // Walk clear: the boom releases and the avatar becomes visible again.
  let frames = 0
  while (frames < 600 && cam.characterHidden) {
    focus.z -= 4 * DT
    cam.update(camera, focus, DT, false)
    frames++
  }
  ok(!cam.characterHidden, `avatar visible again once the lens clears (${(frames / 60).toFixed(2)} s)`)
  ok(frames < 180, `released promptly (${(frames / 60).toFixed(2)} s)`)
}

// --- 2. Wall directly behind ------------------------------------------------
console.log('wall behind the player')
{
  const wall = box(-6, 6, 0.9, 2.2)
  const cam = new ThirdPersonCamera([wall], () => 0)
  const focus = new THREE.Vector3(0, 0, 0)
  for (let i = 0; i < 120; i++) cam.update(camera, focus, DT, i === 0)
  ok(!inside(camera.position, wall), `lens is not inside the wall (z=${camera.position.z.toFixed(2)})`)
  ok(camera.position.z < wall.minZ, `lens stays in front of the wall (z=${camera.position.z.toFixed(2)} < ${wall.minZ})`)
  const d = camera.position.distanceTo(new THREE.Vector3(focus.x, focus.y + cfg.eyeHeight, focus.z))
  ok(d < cam.distance, `boom was pulled in (${d.toFixed(2)} m)`)
}

// --- 3. Walking past a wall corner (the judder case) ------------------------
console.log('walking along a wall corner')
{
  // Long wall on the player's +Z / -X side, with an open end at x = 2.4.
  const wall = box(-8, 2.4, 1.0, 2.4)
  const cam = new ThirdPersonCamera([wall], () => 0)
  const focus = new THREE.Vector3(-4, 0, 0)
  cam.yaw = Math.PI // looking -Z, boom trails to +Z (into the wall)
  let maxStep = 0
  let penetrations = 0
  let prev = null
  // Walk +X at 1.8 m/s past the corner, sweeping the yaw slightly as a player would.
  for (let i = 0; i < 360; i++) {
    focus.x = -4 + (1.8 * i) / 60
    cam.yaw = Math.PI + Math.sin(i * 0.05) * 0.35
    cam.update(camera, focus, DT, i === 0)
    if (inside(camera.position, wall, 0.01)) penetrations++
    if (prev) maxStep = Math.max(maxStep, camera.position.distanceTo(prev))
    prev = camera.position.clone()
  }
  ok(penetrations === 0, `no frame with the lens inside the wall (${penetrations} penetrations)`)
  ok(maxStep < 0.22, `no positional pop while sliding past the corner (max ${maxStep.toFixed(3)} m/frame)`)
}

// --- 4. Release is smooth ---------------------------------------------------
console.log('leaving cover')
{
  const wall = box(-6, 6, 0.9, 2.2)
  const focus = new THREE.Vector3(0, 0, 0)
  const cam = new ThirdPersonCamera([wall], () => 0)
  for (let i = 0; i < 120; i++) cam.update(camera, focus, DT, i === 0)
  const pulledIn = cam.boomLength
  // Walk straight away from the wall at 4 m/s until the ray is clear again.
  let frames = 0
  let firstClear = null
  while (frames < 600 && cam.boomLength < cam.distance - 0.01) {
    focus.z -= 4 * DT
    cam.update(camera, focus, DT, false)
    frames++
    if (firstClear === null && cam.boomLength >= cam.distance - 0.01 && frames < 2) firstClear = cam.boomLength
  }
  ok(frames < 300, `boom releases as the player walks clear (${(frames / 60).toFixed(2)} s)`)
  // One more frame must not snap it back out.
  const b0 = cam.boomLength
  focus.z -= 4 * DT
  cam.update(camera, focus, DT, false)
  ok(cam.boomLength - b0 < 0.5, `no pop on release (${b0.toFixed(2)} → ${cam.boomLength.toFixed(2)} m)`)
  ok(pulledIn < cam.distance - 0.5, `was pulled in to ${pulledIn.toFixed(2)} m before releasing`)
  ok(frames < 180, `boom returns to full distance in ${(frames / 60).toFixed(2)} s`)
}

// --- 5. Terrain floor -------------------------------------------------------
console.log('terrain floor')
{
  const cam = new ThirdPersonCamera([], () => 3) // ground 3 m up
  const focus = new THREE.Vector3(0, 3, 0)
  cam.pitch = cfg.pitchMin // looking up, boom wants to dip down
  for (let i = 0; i < 120; i++) cam.update(camera, focus, DT, i === 0)
  ok(camera.position.y >= 3.4, `lens stays above the hill (y=${camera.position.y.toFixed(2)})`)
}

// --- 5b. 60 Hz sim on a 144 Hz display (walking + mouse look) ---------------
console.log('walking on a high-refresh display')
{
  const cam = new ThirdPersonCamera([], () => 0)
  const focus = new THREE.Vector3(0, 0, 0)
  const RENDER = 1 / 144
  const SIM = 1 / 60
  // Measure the worst frame-to-frame change-in-step (a staircase shows up as
  // big alternating steps, smooth motion as an even step size).
  const run = (c) => {
    const f = new THREE.Vector3(0, 0, 0)
    let simAcc = 0, yawTarget = Math.PI
    let posJerk = 0, dirJerk = 0
    let prevPos = null, prevDelta = null, prevDir = null, prevDirStep = null
    const dir = new THREE.Vector3()
    for (let i = 0; i < 300; i++) {
      simAcc += RENDER
      while (simAcc >= SIM) {
        simAcc -= SIM
        f.z -= 1.5 * SIM
        yawTarget += 0.02 // steady drag delivered on the sim tick, like input.poll
        c.yaw = yawTarget
      }
      c.update(camera, f, RENDER, i === 0)
      if (i > 3) {
        const delta = camera.position.clone().sub(prevPos)
        if (prevDelta) posJerk = Math.max(posJerk, Math.abs(delta.length() - prevDelta.length()))
        prevDelta = delta
        camera.getWorldDirection(dir)
        const ds = prevDir ? dir.clone().sub(prevDir).length() : 0
        if (prevDirStep !== null) dirJerk = Math.max(dirJerk, Math.abs(ds - prevDirStep))
        prevDirStep = ds
        prevDir = dir.clone()
      }
      prevPos = camera.position.clone()
    }
    return { posJerk, dirJerk, behind: camera.position.distanceTo(new THREE.Vector3(f.x, f.y + cfg.eyeHeight, f.z)) }
  }
  const smoothed = run(new ThirdPersonCamera([], () => 0))
  // Baseline: the same walk with the render easing effectively off (what
  // raw fixed-step values fed straight into the lens look like).
  const rawFollow = cfg.followRate, rawLook = cfg.lookRate
  cfg.followRate = 1e6; cfg.lookRate = 1e6
  const raw = run(new ThirdPersonCamera([], () => 0))
  cfg.followRate = rawFollow; cfg.lookRate = rawLook

  console.log(`       raw: pos ${raw.posJerk.toFixed(4)} m · dir ${raw.dirJerk.toFixed(5)} rad`)
  console.log(`       eased: pos ${smoothed.posJerk.toFixed(4)} m · dir ${smoothed.dirJerk.toFixed(5)} rad`)
  ok(smoothed.behind < 2.4, `camera still locked to the character (${smoothed.behind.toFixed(2)} m back)`)
  ok(smoothed.posJerk < raw.posJerk * 0.5,
    `position steps evenly between sim ticks (${smoothed.posJerk.toFixed(4)} m vs raw ${raw.posJerk.toFixed(4)} m)`)
  ok(smoothed.dirJerk < raw.dirJerk * 0.5,
    `view rotation is smooth (${smoothed.dirJerk.toFixed(5)} rad vs raw ${raw.dirJerk.toFixed(5)} rad)`)
}

// --- 6. Car chase boom ------------------------------------------------------
console.log('car chase camera')
{
  const wall = box(-25, 25, 1, 100)
  const cc = new CarCamera()
  // Car at the origin facing -Z (yaw = PI), so the boom trails into +Z = the wall.
  const car = { x: 0, y: 0, z: 0, yaw: Math.PI, speed: 0 }
  cc.yaw = car.yaw
  const ignore = new Set()
  for (let i = 0; i < 120; i++) cc.update(camera, car, DT, [wall], ignore)
  ok(!inside(camera.position, wall), `car lens never inside the wall (z=${camera.position.z.toFixed(2)})`)
  const d = camera.position.distanceTo(new THREE.Vector3(car.x, car.y + CONFIG.car.camEye, car.z))
  ok(d < cc.distance, `car boom pulled in (${d.toFixed(2)} m)`)
  // Drive clear: the boom releases smoothly then settles at full length.
  const pulledIn = cc.boomLength
  let frames = 0
  while (frames < 600 && cc.boomLength < cc.distance - 0.05) {
    car.z -= 15 * DT
    cc.update(camera, car, DT, [wall], ignore)
    frames++
  }
  ok(frames < 300, `car boom releases as the car drives clear (${(frames / 60).toFixed(2)} s, from ${pulledIn.toFixed(2)} m)`)
  for (let i = 0; i < 240; i++) cc.update(camera, car, DT, [wall], ignore)
  const settled = camera.position.distanceTo(new THREE.Vector3(car.x, car.y + CONFIG.car.camEye, car.z))
  ok(Math.abs(settled - cc.distance) < 0.9, `car boom settles near the requested distance (${settled.toFixed(2)} m vs ${cc.distance})`)

  // Driving at 20 m/s on a 144 Hz display: same sim-staircase check as on foot.
  const RENDER = 1 / 144, SIM = 1 / 60
  const drive = (c) => {
    const c2 = { x: 0, y: 0, z: 0, yaw: Math.PI, speed: 20 }
    c.snap(c2) // settle the view behind the car first, as when getting in
    let acc = 0, jerk = 0, prevPos = null, prevDelta = null
    for (let i = 0; i < 300; i++) {
      acc += RENDER
      while (acc >= SIM) { acc -= SIM; c2.z -= 20 * SIM }
      c.update(camera, c2, RENDER, [], new Set())
      if (i > 3) {
        const delta = camera.position.clone().sub(prevPos)
        if (prevDelta) jerk = Math.max(jerk, Math.abs(delta.length() - prevDelta.length()))
        prevDelta = delta
      }
      prevPos = camera.position.clone()
    }
    return jerk
  }
  const eased = drive(new CarCamera())
  // An unsmoothed chase camera jumps 20 m/s ÷ 60 Hz = 0.33 m on sim ticks.
  ok(eased < 0.03, `car chase position steps evenly between sim ticks (max jerk ${eased.toFixed(4)} m vs 0.33 m raw)`)

  // Ground collision: dragging the camera down (looking up) must never push
  // the lens under the road / terrain.
  {
    const hill = (x, z) => 2 + Math.sin(x * 0.1) * 1.5 // rolling ground 0.5 .. 3.5 m
    const gc = new CarCamera((x, z) => hill(x, z))
    const c2 = { x: 0, y: 2, z: 0, yaw: Math.PI, speed: 0 }
    gc.snap(c2)
    gc.pitch = -0.5 // user drags the camera as low as it goes
    let worst = Infinity, worstUnder = 0
    for (let i = 0; i < 120; i++) {
      c2.x += 0.4
      gc.update(camera, c2, DT, [], new Set())
      const g = hill(camera.position.x, camera.position.z)
      worst = Math.min(worst, camera.position.y - g)
      worstUnder = Math.max(worstUnder, g - camera.position.y)
    }
    ok(worst > 0.25, `car lens stays above the ground (min ${worst.toFixed(2)} m clearance)`)
    ok(worstUnder < 0.01, `never dips underground (max ${worstUnder.toFixed(3)} m below)`)
  }
}

// --- 7. High-speed graze pumping (the back-and-forth bug) -------------------
console.log('fast drive past grazing roadside boxes')
{
  // Frontage boxes just off the lane; the car's yaw wobble (steering
  // corrections) sweeps the boom ray across their faces intermittently.
  // Instant pull-in used to slam the boom in/out on every graze.
  const boxes = []
  for (let z = -30; z < 700; z += 9) {
    boxes.push(box(3.0, 14, z, z + 7, 7))
    boxes.push(box(-14, -3.0, z + 4.5, z + 11.5, 7))
  }
  const cc = new CarCamera()
  const car = { x: 2.2, y: 0, z: 0, yaw: 0, speed: 25 }
  cc.snap(car)
  let maxBoomStep = 0, minBoom = Infinity, penetrations = 0, prevBoom = cc.boomLength
  for (let i = 0; i < 60 * 10; i++) {
    const t = i * DT
    car.z += 25 * DT
    car.yaw = Math.sin(t * Math.PI * 2 * 0.8) * 0.25
    cc.update(camera, car, DT, boxes, new Set())
    minBoom = Math.min(minBoom, cc.boomLength)
    maxBoomStep = Math.max(maxBoomStep, Math.abs(cc.boomLength - prevBoom))
    prevBoom = cc.boomLength
    for (const b of boxes) if (inside(camera.position, b, 0.01)) { penetrations++; break }
  }
  console.log(`       boom min ${minBoom.toFixed(2)} m, max frame step ${maxBoomStep.toFixed(2)} m, penetrations ${penetrations}`)
  ok(maxBoomStep < 0.45, `no instant boom snap on grazes (max ${maxBoomStep.toFixed(2)} m/frame; was ~2 m)`)
  ok(minBoom > 1.2, `boom never collapses on grazes (min ${minBoom.toFixed(2)} m)`)
  ok(penetrations === 0, `lens never inside a box during the drive-by (${penetrations})`)
}

fs.rmSync(outDir, { recursive: true, force: true })
console.log(fails ? `\n${fails} FAILURE(S)` : '\nall camera checks passed')
process.exit(fails ? 1 : 0)
