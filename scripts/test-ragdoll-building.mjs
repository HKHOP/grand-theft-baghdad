#!/usr/bin/env node
/**
 * Headless scenario: BUILDINGS as platforms + ragdoll collision with them.
 *
 * Reported bug: a building does not count as a platform, so a body on/above
 * one just ragdolls and drops through it like noclip.
 *
 * Scenarios (real Character + Ragdoll modules, no browser):
 *   a) ragdoll started on a tall building's flat roof stays on the roof
 *   b) ragdoll dropped from a height onto a roof lands on the roof
 *   c) same, for an OBB (rotated footprint) building — the OSM ones
 *   d) ragdoll thrown at a tall building wall at speed is stopped by it
 *   e) standing (walk controller) on a roof keeps you there, and getting
 *      ragdolled there does not drop you inside
 *
 * Run: node scripts/test-ragdoll-building.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-ragb')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    char: 'src/game/character/Character.ts',
    rag: 'src/game/character/ragdoll.ts',
    obb: 'src/game/world/obb.ts',
    terrain: 'src/game/world/terrain.ts',
    roadnet: 'src/game/world/RoadNetwork.ts',
    bnet: 'src/game/world/BuildingNetwork.ts',
    osmbuildings: 'src/game/world/osmBuildings.ts',
  },
  plugins: [{
    name: 'asset-url',
    setup(b) {
      b.onResolve({ filter: /\?url$/ }, (args) => ({ path: args.path.replace(/\?url$/, ''), namespace: 'asset' }))
      b.onLoad({ filter: /.*/, namespace: 'asset' }, (args) => ({
        contents: `export default ${JSON.stringify(path.resolve(root, 'src/game/world', path.basename(args.path)))}`,
        loader: 'js',
      }))
    },
  }],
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
globalThis.fetch = async (url) => {
  const p = String(url).replace(/^file:\/\//, '')
  const buf = fs.readFileSync(p)
  return { ok: true, arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) }
}
const { Character } = require(path.join(outDir, 'char.cjs'))
const { RB } = require(path.join(outDir, 'rag.cjs'))

const DT = 1 / 60
const fmt = (n, d = 2) => Number(n).toFixed(d)
let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}
const flat = () => 0
const mkChar = (colliders) => {
  const c = new Character('Tester', 0x2e7d6b, colliders, flat, null)
  c.spawn(0, 0, 0)
  return c
}
const wish = new THREE.Vector3()

// A tall building: 20 x 20 m footprint, 14 m tall, base at the ground.
const building = (h = 14, half = 10) => ({ minX: -half, maxX: half, minZ: -half, maxZ: half, height: h, base: 0 })
// Same footprint, rotated 30° with an OBB (what the OSM footprint colliders use).
const obbBuilding = (h = 14, half = 10, yaw = Math.PI / 6) => {
  const o = { cx: 0, cz: 0, hw: half, hl: half, yaw }
  const co = Math.abs(Math.cos(yaw)), si = Math.abs(Math.sin(yaw))
  const ex = half * co + half * si
  return {
    minX: -ex, maxX: ex, minZ: -ex, maxZ: ex, height: h, base: 0,
    obb: o,
  }
}

// -------------------------------------------------------------------------
console.log('\na) ragdoll started on a 14 m roof')
// -------------------------------------------------------------------------
{
  const ch = mkChar([building()])
  ch.group.position.set(0, 14, 0)
  ch.position.set(0, 14, 0)
  ch.goRagdoll(0.6, 0, 0.3)
  let minPelvisY = 1e9, minAnyY = 1e9, insideFrames = 0
  for (let i = 0; i < 60 * 4; i++) {
    ch.step(DT, wish, false, false)
    const rag = ch.rag
    if (!rag) break
    minPelvisY = Math.min(minPelvisY, rag.pos[RB.pelvis].y)
    for (const p of rag.pos) {
      minAnyY = Math.min(minAnyY, p.y)
      if (p.y < 14 - 0.2 && Math.abs(p.x) < 10 && Math.abs(p.z) < 10) insideFrames++
    }
  }
  check('the body rests on the roof (pelvis stays at/above 14 m)', minPelvisY > 14 - 0.15,
    `lowest pelvis y=${fmt(minPelvisY)}`)
  check('no particle sinks into the building', minAnyY > 14 - 0.25,
    `lowest particle y=${fmt(minAnyY)} (roof at 14)`)
  check('no particle inside the building volume', insideFrames === 0, `${insideFrames} samples inside`)
}

// -------------------------------------------------------------------------
console.log('\nb) ragdoll dropped from 26 m onto the roof')
// -------------------------------------------------------------------------
{
  const ch = mkChar([building()])
  ch.group.position.set(0, 26, 0)
  ch.position.set(0, 26, 0)
  ch.goRagdoll(0, 0, 0)
  let landed = 0, through = 0, minY = 1e9
  for (let i = 0; i < 60 * 6; i++) {
    ch.step(DT, wish, false, false)
    const rag = ch.rag
    if (!rag) break
    const py = rag.pos[RB.pelvis].y
    minY = Math.min(minY, py)
    if (py > 14 - 0.3) landed++
    if (py < 13.5) through++
  }
  check('the falling body is caught by the roof (never passes below it)', through === 0,
    `lowest pelvis y=${fmt(minY)}`)
  check('it settles on the roof', landed > 0, `${landed} frames at/above 14 m`)
}

// -------------------------------------------------------------------------
console.log('\nc) same on an OBB (rotated) building')
// -------------------------------------------------------------------------
{
  const ch = mkChar([obbBuilding()])
  ch.group.position.set(0, 14, 0)
  ch.position.set(0, 14, 0)
  ch.goRagdoll(0.5, 0, 0.4)
  let minAnyY = 1e9, minPelvisY = 1e9
  for (let i = 0; i < 60 * 4; i++) {
    ch.step(DT, wish, false, false)
    const rag = ch.rag
    if (!rag) break
    minPelvisY = Math.min(minPelvisY, rag.pos[RB.pelvis].y)
    for (const p of rag.pos) minAnyY = Math.min(minAnyY, p.y)
  }
  check('OBB roof holds the body up', minPelvisY > 14 - 0.15, `lowest pelvis y=${fmt(minPelvisY)}`)
  check('no particle sinks into the OBB building', minAnyY > 14 - 0.25,
    `lowest particle y=${fmt(minAnyY)}`)
}

// -------------------------------------------------------------------------
console.log('\nd) ragdoll thrown at a tall wall')
// -------------------------------------------------------------------------
{
  const wall = { minX: 5, maxX: 9, minZ: -12, maxZ: 12, height: 20, base: 0 }
  const ch = mkChar([wall])
  ch.group.position.set(0, 1, 0)
  ch.position.set(0, 1, 0)
  ch.goRagdoll(14, 1.5, 0)
  let maxX = -1e9, maxY = -1e9
  for (let i = 0; i < 60 * 4; i++) {
    ch.step(DT, wish, false, false)
    const rag = ch.rag
    if (!rag) break
    for (const p of rag.pos) { maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y) }
  }
  check('a 14 m/s throw does not tunnel through the wall', maxX < 5 + 0.35,
    `furthest particle x=${fmt(maxX)} (wall face at 5)`)
  check('the body never pops onto the roof (20 m)', maxY < 6, `highest particle y=${fmt(maxY)}`)
}

// -------------------------------------------------------------------------
console.log('\ne) walking on a roof, then ragdolled there')
// -------------------------------------------------------------------------
{
  const ch = mkChar([building()])
  ch.group.position.set(0, 14, 0)
  ch.position.set(0, 14, 0)
  ch.velocity.set(0, 0, 0)
  for (let i = 0; i < 60; i++) ch.step(DT, wish, false, false)
  check('standing on a roof is stable (no fall-through)', ch.position.y > 14 - 0.05,
    `y=${fmt(ch.position.y)} grounded=${ch.grounded}`)
  ch.toggleRagdoll()
  let minY = 1e9
  for (let i = 0; i < 60 * 3; i++) {
    ch.step(DT, wish, false, false)
    if (ch.rag) for (const p of ch.rag.pos) minY = Math.min(minY, p.y)
  }
  check('the R-key ragdoll on a roof stays on the roof', minY > 14 - 0.3,
    `lowest particle y=${fmt(minY)}`)
}

// -------------------------------------------------------------------------
console.log('\ng) getting up from a ragdoll ON a roof (auto get-up after a hit)')
// -------------------------------------------------------------------------
{
  const ch = mkChar([building()])
  ch.group.position.set(0, 14, 0)
  ch.position.set(0, 14, 0)
  ch.velocity.set(0, 0, 0)
  for (let i = 0; i < 30; i++) ch.step(DT, wish, false, false)
  // A hard knock (car hit) on the roof: auto ragdoll, then auto get-up.
  ch.knock(6, 0, 0.6)
  check('the knock starts a ragdoll on the roof', ch.ragdolling)
  let stoodY = null, minY = 1e9
  for (let i = 0; i < 60 * 8; i++) {
    ch.step(DT, wish, false, false)
    if (ch.rag) for (const q of ch.rag.pos) minY = Math.min(minY, q.y)
    if (!ch.ragdolling && !ch.gettingUp && i > 10) { stoodY = ch.position.y; break }
  }
  check('it lies on the roof, never inside the building', minY > 14 - 0.3, `lowest particle y=${fmt(minY)}`)
  check('it stands back up ON the roof (not at the street inside the building)',
    stoodY !== null && stoodY > 14 - 0.3, `stood at y=${stoodY === null ? 'n/a' : fmt(stoodY)} (roof 14)`)
  for (let i = 0; i < 60; i++) ch.step(DT, wish, false, false)
  check('stays standing on the roof afterwards', ch.position.y > 14 - 0.3, `y=${fmt(ch.position.y)}`)
}

// -------------------------------------------------------------------------
console.log('\nh) a short hop down onto a roof is not a "big fall" (roof counts as the landing surface)')
// -------------------------------------------------------------------------
{
  // Roof at 6 m, body dropped from 8 m: 2 m to the roof, 8 m to the street.
  // Measuring the drop to the street used to fire the fall ragdoll.
  const ch = mkChar([building(6)])
  ch.group.position.set(0, 8, 0)
  ch.position.set(0, 8, 0)
  ch.velocity.set(0, 0, 0)
  let ragdolled = false
  for (let i = 0; i < 60 * 2; i++) {
    ch.step(DT, wish, false, false)
    if (ch.ragdolling) ragdolled = true
  }
  check('a 2 m drop onto a roof stays on its feet (no fall ragdoll)', !ragdolled)
  check('and lands on the roof', Math.abs(ch.position.y - 6) < 0.1, `y=${fmt(ch.position.y)} (roof 6)`)
  // A real 12 m drop onto the same roof still ragdolls (the fall is real).
  const ch2 = mkChar([building(6)])
  ch2.group.position.set(0, 18, 0)
  ch2.position.set(0, 18, 0)
  ch2.velocity.set(0, 0, 0)
  let rag2 = false
  for (let i = 0; i < 60 * 3; i++) { ch2.step(DT, wish, false, false); if (ch2.ragdolling) rag2 = true }
  check('a real 12 m drop onto the roof still brace-ragdolls', rag2)
}

// -------------------------------------------------------------------------
console.log('\nf) real OSM buildings: drop + ragdoll onto the tallest roof in a chunk')
// -------------------------------------------------------------------------
{
  const { getTerrain, groundAt } = require(path.join(outDir, 'terrain.cjs'))
  const { loadRoadNetwork } = require(path.join(outDir, 'roadnet.cjs'))
  const { loadBuildingNetwork, buildingNetwork } = require(path.join(outDir, 'bnet.cjs'))
  const { buildOsmBuildingsForChunk } = require(path.join(outDir, 'osmbuildings.cjs'))
  await loadRoadNetwork()
  await loadBuildingNetwork()
  const terrain = getTerrain()
  const cols = []
  for (const [cx, cz] of [[4, -6], [8, -1], [2, -1]]) {
    const fab = buildOsmBuildingsForChunk(terrain, buildingNetwork(), cx, cz)
    if (fab) cols.push(...fab.colliders)
  }
  // Tallest collider box in those chunks = the hardest roof to land on.
  let best = cols[0]
  for (const c of cols) if (c.height > (best?.height ?? -1)) best = c
  const roof = best.height
  const mx = (best.minX + best.maxX) / 2, mz = (best.minZ + best.maxZ) / 2
  console.log(`  building collider: ${(best.maxX - best.minX).toFixed(1)} x ${(best.maxZ - best.minZ).toFixed(1)} m, ` +
    `base ${best.base.toFixed(1)} m, top ${roof.toFixed(1)} m, ${cols.length} colliders in 3 chunks`)
  const ground = (x, z) => groundAt(terrain, x, z)
  const ch = new Character('Tester', 0x2e7d6b, cols, ground, null)
  ch.spawn(mx, mz, 0)
  ch.group.position.set(mx, roof + 12, mz)
  ch.position.set(mx, roof + 12, mz)
  ch.goRagdoll(0, 0, 0)
  let minY = 1e9, below = 0
  for (let i = 0; i < 60 * 8; i++) {
    ch.step(DT, wish, false, false)
    const rag = ch.rag
    if (!rag) break
    const py = rag.pos[RB.pelvis].y
    minY = Math.min(minY, py)
    if (py < roof - 0.4) below++
  }
  check('a body dropped on a real roof is caught by it (no noclip through)', below === 0,
    `lowest pelvis y=${fmt(minY)} (roof ${fmt(roof)})`)
}

console.log(failures === 0 ? '\nALL BUILDING-PLATFORM CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
