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
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-cam')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cam: 'src/game/camera/ThirdPersonCamera.ts',
    carcam: 'src/game/vehicle/CarCamera.ts',
    cfg: 'src/game/config.ts',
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
})
const require = createRequire(import.meta.url)
const THREE = require('three')
const { ThirdPersonCamera } = require(path.join(outDir, 'cam.cjs'))
const { CarCamera } = require(path.join(outDir, 'carcam.cjs'))
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))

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
  const pulledIn = camera.position.distanceTo(new THREE.Vector3(0, cfg.eyeHeight, 0))
  // Step the focus well clear of the wall so the ray is free again.
  focus.set(0, 0, -12)
  cam.update(camera, focus, DT, false)
  const after1 = camera.position.distanceTo(new THREE.Vector3(0, cfg.eyeHeight, -12))
  ok(after1 - pulledIn < 0.5, `first frame after clearing cover only eases out (${pulledIn.toFixed(2)} → ${after1.toFixed(2)} m)`)
  let frames = 0
  while (frames < 240 && Math.abs(camera.position.distanceTo(new THREE.Vector3(0, cfg.eyeHeight, -12)) - cam.distance) > 0.1) {
    cam.update(camera, focus, DT, false); frames++
  }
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
  car.z = -60
  cc.update(camera, car, DT, [wall], ignore)
  const after1 = camera.position.distanceTo(new THREE.Vector3(car.x, car.y + CONFIG.car.camEye, car.z))
  ok(after1 - d < 1.5, `car boom eases out rather than popping (${d.toFixed(2)} → ${after1.toFixed(2)} m)`)
  for (let i = 0; i < 240; i++) cc.update(camera, car, DT, [wall], ignore)
  const settled = camera.position.distanceTo(new THREE.Vector3(car.x, car.y + CONFIG.car.camEye, car.z))
  ok(Math.abs(settled - cc.distance) < 0.9, `car boom settles near the requested distance (${settled.toFixed(2)} m vs ${cc.distance})`)
}

fs.rmSync(outDir, { recursive: true, force: true })
console.log(fails ? `\n${fails} FAILURE(S)` : '\nall camera checks passed')
process.exit(fails ? 1 : 0)
