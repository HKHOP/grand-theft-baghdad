#!/usr/bin/env node
/**
 * Headless checks for the sun-shadow rig (world/shadows.ts + CONFIG.shadows):
 *   - every tier keeps the texel size legible (≈5–7.5 cm) while reaching
 *     much farther than the old ±55 m box
 *   - the shadow frustum is actually centred on the focus and covers a point
 *     `extent` metres away, and misses one beyond it
 *   - the depth range still contains the tallest tower's roof (a 170 m tower
 *     must not clip out of the shadow map)
 *   - the focus moves in whole shadow texels in the LIGHT's basis: sub-texel
 *     player movement leaves the frustum exactly still (no edge crawl), and
 *     the offset from the player is always a whole number of texels
 *
 * Run: node scripts/test-shadows.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-shadows')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    shadows: 'src/game/world/shadows.ts',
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
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { applyShadowTier, ShadowFocus } = require(path.join(outDir, 'shadows.cjs'))

let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}
const cm = (m) => `${(m * 100).toFixed(1)} cm`
const sunFor = () => {
  const s = new THREE.DirectionalLight(0xffffff, 1)
  const off = CONFIG.shadows.sunOffset
  s.position.set(off[0], off[1], off[2])
  s.castShadow = true
  return s
}
/** Put a shadow camera where three would: on the light, aimed at the target. */
const aim = (sun) => {
  const cam = sun.shadow.camera
  cam.position.copy(sun.position)
  cam.lookAt(sun.target.position)
  cam.updateMatrixWorld(true)
  cam.updateProjectionMatrix()
  return cam
}
const ndc = (cam, x, y, z) => new THREE.Vector3(x, y, z).project(cam)

// Light-space basis: the box is aligned to the LIGHT, so "lateral" means the
// light's own X/Y, not world XZ (the sun sits at 57°).
const lightBasis = new THREE.Matrix4().lookAt(
  new THREE.Vector3(...CONFIG.shadows.sunOffset), new THREE.Vector3(), new THREE.Vector3(0, 1, 0),
)
const LIGHT_RIGHT = new THREE.Vector3().setFromMatrixColumn(lightBasis, 0)
const LIGHT_UP = new THREE.Vector3().setFromMatrixColumn(lightBasis, 1)
const lightQInv = new THREE.Quaternion().setFromRotationMatrix(lightBasis).invert()
const lateral = (v) => v.clone().applyQuaternion(lightQInv)

console.log('\n1. tiers: reach vs texel size')
const OLD_REACH = 55 // the old ±55 m box
// performance renders no shadows at all (Game.ts) — it only carries a
// placeholder tier, so the legibility budget does not apply to it.
for (const q of ['high', 'balanced']) {
  const sun = sunFor()
  applyShadowTier(sun, q)
  const t = CONFIG.shadows.tier[q]
  const texel = (2 * t.extent) / t.mapSize
  check(`${q}: reaches farther than the old ±${OLD_REACH} m`,
    t.extent > OLD_REACH, `±${t.extent} m (${(t.extent / OLD_REACH).toFixed(2)}×)`)
  check(`${q}: texel stays legible (≤ 7.5 cm)`, texel <= 0.075, `${cm(texel)} at ${t.mapSize}²`)
  check(`${q}: ortho box matches the tier`,
    sun.shadow.camera.right === t.extent && sun.shadow.camera.top === t.extent &&
    sun.shadow.camera.left === -t.extent && sun.shadow.camera.bottom === -t.extent,
    `${sun.shadow.camera.left}..${sun.shadow.camera.right}`)
  check(`${q}: mapSize applied`, sun.shadow.mapSize.x === t.mapSize, `${sun.shadow.mapSize.x}²`)
}
check('high is higher quality than balanced', CONFIG.shadows.tier.high.mapSize > CONFIG.shadows.tier.balanced.mapSize)

{
  const sun = sunFor()
  applyShadowTier(sun, 'performance')
  check('performance tier stays cheap (no shadows render there)', sun.shadow.mapSize.x === 1024,
    `${sun.shadow.mapSize.x}², ±${sun.shadow.camera.right} m`)
}

console.log('\n2. the frustum actually covers the reach')
{
  const sun = sunFor()
  const q = 'high'
  applyShadowTier(sun, q)
  const f = new ShadowFocus(sun, q)
  f.moveTo(1200, -800)
  const cam = aim(sun)
  const px = 1200, pz = -800
  // Along the light's lateral axis: a point `extent - 10` metres from the
  // player must be inside the box, one 40 m beyond the edge must be outside.
  const c = sun.target.position
  const near = c.clone().addScaledVector(LIGHT_RIGHT, f.extent - 10)
  const far = c.clone().addScaledVector(LIGHT_RIGHT, f.extent + 40)
  const inside = ndc(cam, near.x, near.y, near.z)
  const outside = ndc(cam, far.x, far.y, far.z)
  check('a point near the far edge is inside the shadow box',
    Math.abs(inside.x) <= 1 && Math.abs(inside.y) <= 1, `ndc.x ${inside.x.toFixed(3)}`)
  check('a point past the reach is outside it', Math.abs(outside.x) > 1, `ndc.x ${outside.x.toFixed(3)}`)
  // Depth: the roof of a 170 m tower on the player's ground must be in range.
  const roof = ndc(cam, px, 170, pz)
  check('a 170 m tower roof is inside the depth range', roof.z > -1 && roof.z < 1, `ndc.z ${roof.z.toFixed(3)}`)
  const deep = ndc(cam, px, -40, pz) // terrain below sea level
  check('deep terrain stays inside the depth range', deep.z > -1 && deep.z < 1, `ndc.z ${deep.z.toFixed(3)}`)
}

console.log('\n3. focus follows the player in whole shadow texels')
{
  const sun = sunFor()
  const q = 'high'
  applyShadowTier(sun, q)
  const f = new ShadowFocus(sun, q)
  const texel = f.texel
  f.moveTo(0, 0)
  const l0 = lateral(sun.target.position)
  // Sub-texel movement must leave the texel grid exactly where it was — that
  // is the crawl. Measured on the light's own lateral axes (the depth along
  // the light may move; it does not shift the texel grid).
  let moved = 0
  for (const k of [0.1, 0.25, 0.4, 0.49]) {
    f.moveTo(texel * k, 0)
    const l = lateral(sun.target.position)
    moved = Math.max(moved, Math.hypot(l.x - l0.x, l.y - l0.y))
  }
  check('sub-texel player movement leaves the texel grid exactly still', moved < 1e-9,
    `max drift ${(moved * 1000).toFixed(4)} mm (texel ${cm(texel)})`)
  // A step of 1.2 texels along the light's right axis moves the box by one texel.
  f.moveTo(0, 0)
  const p = new THREE.Vector3(0, 0, 0).addScaledVector(LIGHT_RIGHT, texel * 1.2)
  f.moveTo(p.x, p.z)
  const l1 = lateral(sun.target.position)
  const step = Math.hypot(l1.x - l0.x, l1.y - l0.y)
  check('crossing a texel boundary steps the box exactly one texel', Math.abs(step - texel) < texel * 0.05,
    `${cm(step)} for a ${cm(texel)} texel`)
  // The focus never sits more than half a texel off the player, per axis.
  let worst = 0
  for (let i = 0; i < 200; i++) {
    const x = 1234.5 + i * 3.7, z = -987.3 - i * 1.9
    f.moveTo(x, z)
    const off = lateral(sun.target.position.clone().sub(new THREE.Vector3(x, 0, z)))
    worst = Math.max(worst, Math.hypot(off.x, off.y))
  }
  check('the focus stays within half a texel of the player', worst <= texel * 0.7072 + 1e-6,
    `worst ${cm(worst)} lateral offset (texel ${cm(texel)})`)
  // The sun keeps its direction: position - target is the configured offset.
  const off = CONFIG.shadows.sunOffset
  const d = sun.position.clone().sub(sun.target.position)
  check('the light keeps its configured direction',
    Math.abs(d.x - off[0]) < 1e-6 && Math.abs(d.y - off[1]) < 1e-6 && Math.abs(d.z - off[2]) < 1e-6,
    `(${d.x.toFixed(1)}, ${d.y.toFixed(1)}, ${d.z.toFixed(1)})`)
}

console.log('\n4. switching tier re-sizes the box')
{
  const sun = sunFor()
  applyShadowTier(sun, 'high')
  const f = new ShadowFocus(sun, 'high')
  f.moveTo(0, 0)
  const hi = sun.shadow.mapSize.x
  f.setQuality('balanced')
  check('mapSize follows the tier', sun.shadow.mapSize.x === CONFIG.shadows.tier.balanced.mapSize && hi !== sun.shadow.mapSize.x,
    `${hi}² → ${sun.shadow.mapSize.x}²`)
  check('extent follows the tier', sun.shadow.camera.right === CONFIG.shadows.tier.balanced.extent,
    `±${sun.shadow.camera.right} m`)
  check('the old shadow map is released for reallocation', sun.shadow.map === null)
  f.moveTo(100, 100)
  const t2 = f.texel
  check('texel size recomputed for the new tier',
    Math.abs(t2 - (2 * CONFIG.shadows.tier.balanced.extent) / CONFIG.shadows.tier.balanced.mapSize) < 1e-9, cm(t2))
}

console.log(failures === 0 ? '\nALL SHADOW CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
