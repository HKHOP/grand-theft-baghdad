#!/usr/bin/env node
/**
 * Headless tyre-mark test (real SkidMarks + real config, stubbed wheels).
 *
 * Checks:
 *   - a sliding wheel lays a ribbon of quads at its contact patch
 *   - a gripping wheel (or an airborne car) lays nothing
 *   - the mark fades out over its life instead of vanishing in one frame
 *   - the quad pool is bounded (a long drift never grows the mesh)
 *
 * Run: node scripts/test-skidmarks.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-skid')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    marks: 'src/game/vehicle/SkidMarks.ts',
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
const { SkidMarks } = require(path.join(outDir, 'marks.cjs'))

let fails = 0
const ok = (c, m) => { if (c) console.log(`  ok   ${m}`); else { console.log(`  FAIL ${m}`); fails++ } }

const scene = new THREE.Scene()
const marks = new SkidMarks(scene)
const geo = marks.mesh.geometry
const pos = geo.getAttribute('position')
const col = geo.getAttribute('color')

const wheel = (x, z, skid, contact = true) => ({
  wx: x, wz: z, groundY: 0, skid, contact,
})
const fakeCars = (wheels, airborne = false) => ({
  list: [{ airborne, wheelContacts: wheels }],
})

const quadCount = () => geo.drawRange.count / 6
const quadAlpha = (q) => col.array[q * 4 * 4 + 3]
/** Newest quad currently written (the ring buffer wraps forward). */
const newestQuad = () => (Math.max(1, quadCount()) - 1)

console.log('sliding wheel lays a ribbon')
{
  // Move the car forward 10 m along +Z with a 2 m lateral drift, all wheels sliding.
  for (let i = 0; i < 40; i++) {
    const z = i * 0.25
    const x = i * 0.05
    const w = [wheel(x, z, 0.7), wheel(x + 1, z, 0.7), wheel(x, z - 1, 0.7), wheel(x + 1, z - 1, 0.7)]
    marks.update(1 / 60, fakeCars(w))
  }
  ok(quadCount() > 20, `marks were laid (${quadCount()} quads)`)
  // First quad should sit at the first slide step, and be 0.2 m wide.
  const w2 = pos.array[3] - pos.array[0], w3 = pos.array[5] - pos.array[2]
  const width = Math.hypot(w2, w3)
  ok(Math.abs(width - CONFIG.car.skidMarks.width) < 0.02, `mark is the tyre width (${width.toFixed(2)} m)`)
  ok(quadAlpha(0) > 0.2, `a fresh mark is visible (alpha ${quadAlpha(0).toFixed(2)})`)
  ok(pos.array[1] > 0.0, `marks sit just above the road (y=${pos.array[1].toFixed(3)})`)
}

console.log('nothing while gripping or airborne')
{
  const before = quadCount()
  for (let i = 0; i < 20; i++) marks.update(1 / 60, fakeCars([wheel(5, i, 0.05), wheel(6, i, 0.05), wheel(5, i, 0.05), wheel(6, i, 0.05)]))
  ok(quadCount() === before, 'a gripping wheel lays nothing')
  // Sliding but in the air: still nothing.
  marks.reset()
  const beforeAir = quadCount()
  for (let i = 0; i < 20; i++) marks.update(1 / 60, fakeCars([wheel(5, i, 0.9), wheel(6, i, 0.9), wheel(5, i, 0.9), wheel(6, i, 0.9)], true))
  ok(quadCount() === beforeAir, 'an airborne car lays nothing')
}

console.log('fade, not a cut')
{
  const life = CONFIG.car.skidMarks.life
  const a0 = quadAlpha(newestQuad())
  const qIdx = newestQuad()
  // Advance half the life: still visible, but dimmer.
  for (let t = 0; t < life * 0.5; t += 1 / 60) marks.update(1 / 60, fakeCars([wheel(-50, -50, 0), wheel(-50, -50, 0), wheel(-50, -50, 0), wheel(-50, -50, 0)]))
  const aMid = quadAlpha(qIdx)
  ok(aMid > 0.02 && aMid < a0 * 0.98, `half-way through its life the mark is dimmer (${a0.toFixed(2)} → ${aMid.toFixed(2)})`)
  let steps = 0
  while (quadAlpha(qIdx) > 0.01 && steps < 600) { marks.update(1 / 60, fakeCars([wheel(-50, -50, 0), wheel(-50, -50, 0), wheel(-50, -50, 0), wheel(-50, -50, 0)])); steps++ }
  ok(quadAlpha(qIdx) <= 0.01, `it fades out completely (alpha ${quadAlpha(qIdx).toFixed(3)})`)
  ok(steps > 10, `not in a single frame (${(steps / 60).toFixed(2)} s to fade the rest)`)
}

console.log('bounded pool')
{
  marks.reset()
  // 2000 steps of continuous sliding far more than the pool holds.
  for (let i = 0; i < 2000; i++) {
    const z = i * 0.2
    marks.update(1 / 60, fakeCars([wheel(0, z, 0.8), wheel(1, z, 0.8), wheel(0, z - 1, 0.8), wheel(1, z - 1, 0.8)]))
  }
  ok(quadCount() <= 360, `pool stays bounded after 2000 steps (${quadCount()} quads)`)
  ok(pos.count <= 360 * 4, `vertex buffer never grows (${pos.count} verts)`)
}

marks.dispose()
fs.rmSync(outDir, { recursive: true, force: true })
console.log(fails ? `\n${fails} FAILURE(S)` : '\nall skid-mark checks passed')
process.exit(fails ? 1 : 0)
