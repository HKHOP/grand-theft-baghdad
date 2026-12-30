#!/usr/bin/env node
/**
 * Headless checks for the OSM world data: the Tigris centreline/widths
 * (tigris.ts), the real road network against the river, terrain carving,
 * and the OSM building set + a built chunk's mesh/colliders.
 *
 * Run: node scripts/test-osm-world.mjs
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
    tigris: 'src/game/world/tigris.ts',
    tigrisPoints: 'src/game/world/tigrisPoints.ts',
    terrain: 'src/game/world/terrain.ts',
    roadnet: 'src/game/world/RoadNetwork.ts',
    bnet: 'src/game/world/BuildingNetwork.ts',
    osmbuildings: 'src/game/world/osmBuildings.ts',
    mapterrain: 'src/game/world/mapTerrain.ts',
    baghdad: 'src/game/world/baghdad.ts',
    fpc: 'src/game/world/footprintColliders.ts',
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
})

const require = createRequire(import.meta.url)
globalThis.fetch = async (url) => {
  const p = String(url).replace(/^file:\/\//, '')
  const buf = fs.readFileSync(p)
  return { ok: true, arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) }
}

const { riverInfoAt, tigrisX } = require(path.join(outDir, 'tigris.cjs'))
const { TIGRIS_POINTS } = require(path.join(outDir, 'tigrisPoints.cjs'))
const { getTerrain } = require(path.join(outDir, 'terrain.cjs'))
const { loadRoadNetwork, roadNetwork } = require(path.join(outDir, 'roadnet.cjs'))
const { loadBuildingNetwork, buildingNetwork } = require(path.join(outDir, 'bnet.cjs'))
const { buildOsmBuildingsForChunk } = require(path.join(outDir, 'osmbuildings.cjs'))
const { mapHeightAt } = require(path.join(outDir, 'mapterrain.cjs'))
const { insideBaghdad } = require(path.join(outDir, 'baghdad.cjs'))
const { footprintBoxes } = require(path.join(outDir, 'fpc.cjs'))

await loadRoadNetwork()
await loadBuildingNetwork()
const net = roadNetwork()
const bnet = buildingNetwork()
const terrain = getTerrain()
let failures = 0
const fail = (msg) => { failures++; console.log('FAIL:', msg) }

// --- 1. Centreline shape -----------------------------------------------------
{
  const hs = TIGRIS_POINTS.map((p) => p[2]).sort((a, b) => a - b)
  console.log(`tigris: ${TIGRIS_POINTS.length} points, half-width median ${hs[Math.floor(hs.length / 2)]} m ` +
    `(total ${2 * hs[Math.floor(hs.length / 2)]} m), range ${2 * hs[0]}..${2 * hs[hs.length - 1]} m total`)
  if (TIGRIS_POINTS.length < 100) fail('centreline suspiciously coarse')
  // tigrisX must land on the centreline the distance queries see.
  let worst = 0
  for (let z = -18000; z <= 18000; z += 1500) {
    const ri = riverInfoAt(tigrisX(z), z)
    worst = Math.max(worst, ri.dist)
  }
  console.log(`tigrisX(z) sits ${worst.toFixed(1)} m (worst over ±18 km) from the nearest centreline segment`)
  if (worst > 120) fail('tigrisX drifts off the centreline at bends')
}

// --- 2. Roads vs river: asphalt must not run through the channel -------------
{
  let inCh = 0, inChBridge = 0, total = 0, crossings = 0, deep = 0
  const worst = []
  for (let ri = 0; ri < net.roads.length; ri++) {
    const r = net.roads[ri]
    const sides = new Set()
    let roadIn = 0
    for (let i = r.start; i < r.start + r.count; i++) {
      total++
      const x = net.x(i), z = net.z(i)
      const info = riverInfoAt(x, z)
      if (info.dist < info.half - 2) {
        if (r.bridge) inChBridge++
        else {
          inCh++; roadIn++
          sides.add(info.side)
          if (info.half - info.dist > 80) deep++
          if (worst.length < 6 && info.half - info.dist > 40) worst.push(`(${x},${z}) cls${r.cls} "${net.nameOf(ri)}" dist ${info.dist.toFixed(0)} < half ${info.half.toFixed(0)}`)
        }
      }
    }
    // A true river-through-road: one unbridged way with channel points on
    // BOTH banks. Single-bank contact is a corniche street hugging a
    // shoreline the smoothed bank line misses by a few metres.
    if (roadIn > 0 && sides.size > 1) crossings++
  }
  console.log(`roads in channel: ${inCh} non-bridge points of ${total} (${(100 * inCh / total).toFixed(3)}%), ${inChBridge} on bridges, ` +
    `${crossings} through-crossings, ${deep} points >80 m inside a bank`)
  for (const w of worst) console.log('  ', w)
  if (crossings > 0) fail(`${crossings} unbridged roads still cross the channel bank-to-bank`)
  if (deep > 0) fail(`${deep} road points sit >80 m inside the claimed channel`)
}

// --- 3. Terrain carve: wet centre, dry banks ---------------------------------
{
  let wet = 0, dry = 0, checkedWet = 0, checkedDry = 0, worstDry = ''
  for (let i = 4; i + 4 < TIGRIS_POINTS.length; i += 3) {
    const [x, z, halfE, halfW] = TIGRIS_POINTS[i]
    const [qx, qz] = TIGRIS_POINTS[i + 4], [rx, rz] = TIGRIS_POINTS[i - 4]
    let dx = qx - rx, dz = qz - rz
    const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L
    const nx = dz, nz = -dx
    if (Math.abs(x) > 19500 || Math.abs(z) > 19500) continue
    checkedWet++
    if (terrain.meshHeightAt(x, z) < -3) wet++
    else if (checkedWet < 4) console.log(`  centre not carved at (${x},${z}): ${terrain.meshHeightAt(x, z).toFixed(1)} m`)
    for (const s of [1, -1]) {
      const half = s > 0 ? halfE : halfW
      const bx = x + nx * s * (half + 110), bz = z + nz * s * (half + 110)
      if (Math.abs(bx) > 19500 || Math.abs(bz) > 19500) continue
      // Only judge banks inside the city outline (land there is floodplain).
      if (!insideBaghdad(bx, bz)) continue
      checkedDry++
      const h = terrain.meshHeightAt(bx, bz)
      if (h > 2) dry++
      else if (!worstDry) worstDry = `bank (${bx.toFixed(0)},${bz.toFixed(0)}): ${h.toFixed(1)} m`
    }
  }
  console.log(`carve: ${wet}/${checkedWet} centreline samples below −3 m; ${dry}/${checkedDry} bank samples dry (>2 m)${worstDry ? ' — worst: ' + worstDry : ''}`)
  if (wet / checkedWet < 0.95) fail('river centreline is not carved below water along its length')
  if (checkedDry && dry / checkedDry < 0.95) fail('riverbanks are flooded/wrongly carved')
}

// --- 4. Buildings ------------------------------------------------------------
{
  const fillCount = bnet.buildings.filter((b) => (b.kind & 32) !== 0).length
  console.log(`buildings loaded: ${bnet.buildings.length} (${bnet.buildings.length - fillCount} mapped + ${fillCount} roadside fill)`)
  if (bnet.buildings.length < 30000) fail('building set suspiciously small')
  if (fillCount < 150000) fail(`roadside fill missing/thin: only ${fillCount} fill buildings — unmapped districts would be empty again`)
  let inRiver = 0, heights = []
  for (const b of bnet.buildings) {
    heights.push(b.height)
    const ri = riverInfoAt(b.cx, b.cz)
    if (ri.dist < ri.half - 5) inRiver++
  }
  heights.sort((a, b) => a - b)
  console.log(`building heights: median ${heights[Math.floor(heights.length / 2)].toFixed(1)} m, ` +
    `p90 ${heights[Math.floor(heights.length * 0.9)].toFixed(1)} m, max ${heights[heights.length - 1]} m; in-river centroids: ${inRiver}`)
  if (inRiver > 0) fail(`${inRiver} buildings sit in the river channel`)

  // Built chunks: the densest chunk in the city + one near spawn. (Spawn
  // itself sits in an open patch of the OSM frame; the assertion is that
  // buildings exist within walking distance and dense chunks build fully.)
  let nearestSpawn = Infinity
  for (const b of bnet.buildings) nearestSpawn = Math.min(nearestSpawn, Math.hypot(b.cx - 10, b.cz - 60))
  console.log(`nearest building to spawn: ${nearestSpawn.toFixed(0)} m`)
  if (nearestSpawn > 250) fail(`no buildings near spawn (nearest ${nearestSpawn.toFixed(0)} m)`)
  for (const [label, cx, cz] of [['densest chunk', 4, -6], ['spawn area chunk', 2, -1], ['karrada side chunk', 8, -1], ['fill-only chunk (0 mapped)', -20, -12]]) {
    const t0 = Date.now()
    const fab = buildOsmBuildingsForChunk(terrain, bnet, cx, cz)
    const geo = fab?.builder.build()
    const verts = geo ? geo.getAttribute('position').count : 0
    console.log(`${label} (${cx},${cz}): ${fab ? fab.colliders.length : 0} collider boxes, ${verts} verts, built in ${Date.now() - t0} ms`)
    if (label === 'densest chunk' && (!fab || fab.colliders.length < 200)) fail('densest chunk did not build its buildings')
    if (label.startsWith('fill-only') && (!fab || fab.colliders.length < 50)) fail('fill-only chunk (no OSM mapping) still builds empty')
  }
}

// --- 4b. Collision boxes hug rotated footprints ------------------------------
{
  const inRing = (x, z, ring) => {
    let ins = false
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, zi] = ring[i], [xj, zj] = ring[j]
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) ins = !ins
    }
    return ins
  }
  let tested = 0, agreeNew = 0, agreeOld = 0, samples = 0, boxesPer = 0
  for (const b of bnet.buildings) {
    if (tested >= 60) break
    const ring = []
    for (let k = 0; k < b.count; k++) ring.push([bnet.x(b.start + k), bnet.z(b.start + k)])
    if (ring.length > 1 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1]) ring.pop()
    if (ring.length < 4) continue
    // Only clearly rotated footprints (bbox much bigger than the polygon).
    let a2 = 0
    for (let i = 0; i < ring.length; i++) { const [x, z] = ring[i], [nx, nz] = ring[(i + 1) % ring.length]; a2 += x * nz - nx * z }
    const area = Math.abs(a2) / 2
    const bbArea = (b.maxX - b.minX) * (b.maxZ - b.minZ)
    if (!area || bbArea / area < 1.45) continue
    tested++
    const boxes = footprintBoxes(ring)
    boxesPer += boxes.length
    for (let x = b.minX - 2; x <= b.maxX + 2; x += 1.3) {
      for (let z = b.minZ - 2; z <= b.maxZ + 2; z += 1.3) {
        samples++
        const inside = inRing(x, z, ring)
        const inNew = boxes.some((fb) => x >= fb.minX && x <= fb.maxX && z >= fb.minZ && z <= fb.maxZ)
        const inOld = x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ
        if (inNew === inside) agreeNew++
        if (inOld === inside) agreeOld++
      }
    }
  }
  const pct = (n) => (100 * n / Math.max(1, samples)).toFixed(1)
  console.log(`collider vs footprint on ${tested} rotated buildings: staircase ${pct(agreeNew)}% (${(boxesPer / Math.max(1, tested)).toFixed(1)} boxes/building) vs single-AABB ${pct(agreeOld)}%`)
  if (tested >= 20 && agreeNew / samples < 0.85) fail('staircase colliders still disagree with footprints')
  if (tested >= 20 && agreeNew <= agreeOld) fail('staircase colliders no better than the old single AABB')
}

// --- 4c. Upward-facing roofs are wound front-face up (visible from above) ----
{
  let checked = 0, bad = 0, upTris = 0
  for (const [cx, cz] of [[4, -6], [2, -1], [8, -1], [-20, -12], [10, 4]]) {
    const fab = buildOsmBuildingsForChunk(terrain, bnet, cx, cz)
    if (!fab) continue
    const geo = fab.builder.build()
    const pos = geo.getAttribute('position'), nrm = geo.getAttribute('normal')
    const idx = geo.getIndex()
    for (let i = 0; i < idx.count; i += 3) {
      const ia = idx.getX(i), ib = idx.getX(i + 1), ic = idx.getX(i + 2)
      if (nrm.getY(ia) < 0.9) continue
      upTris++
      const ax = pos.getX(ia), ay = pos.getY(ia), az = pos.getZ(ia)
      const bx = pos.getX(ib), by = pos.getY(ib), bz = pos.getZ(ib)
      const cx2 = pos.getX(ic), cy2 = pos.getY(ic), cz2 = pos.getZ(ic)
      const ny = (bz - az) * (cx2 - ax) - (bx - ax) * (cz2 - az)
      if (Math.abs(ny) < 1e-9) continue
      checked++
      if (ny <= 0) bad++
    }
  }
  console.log(`roofs: ${checked} upward triangles checked across 5 chunks (${upTris} tagged up), ${bad} wound backwards`)
  if (checked < 100) fail('too few upward roof faces built to verify')
  if (bad > 0) fail(`${bad} upward-facing roof triangles are wound backwards (invisible from above)`)
}

// --- 5. Bridge promotion on the real river -----------------------------------
{
  let promoted = 0
  for (const r of net.roads) if (r.bridge) promoted++
  console.log(`bridge-flagged roads after river promotion: ${promoted}`)
}

console.log(failures ? `\n${failures} FAILURE(S)` : '\nOSM world: OK')
process.exit(failures ? 1 : 0)
