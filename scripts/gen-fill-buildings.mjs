#!/usr/bin/env node
/**
 * Procedural infill for the OSM building set.
 *
 * OpenStreetMap maps only ~42k of Baghdad's buildings — whole neighbourhoods
 * (entire 2 km districts) have real streets in roads.bin but not one mapped
 * footprint, so the streamed city had large empty areas. This module fills
 * those gaps with houses/stores fronting the REAL OSM roads: lots are laid
 * along each road's edges (set back from the carriageway, oriented along
 * the street), sized/heights by road class + district style, and suppressed
 * wherever OSM already mapped a building, a park/square/campus/airport
 * polygon, a landmark reserve, the river channel, or another road.
 *
 * Fill records are appended to buildings.bin with kind flag 32 set, so the
 * runtime (BuildingNetwork/osmBuildings) renders them through the exact
 * same pipeline as mapped buildings and the pause map draws them too.
 * BuildingNetwork caps each chunk, so filled areas cost the same per chunk
 * as densely-mapped ones.
 *
 * Standalone (reads the current buildings.bin, drops any previous fill,
 * rewrites it):  node scripts/gen-fill-buildings.mjs
 * gen-baghdad-osm.mjs also calls buildFillRecords() after packing the
 * freshly-fetched OSM set, so a full regeneration keeps the fill.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const WORLD = join(ROOT, 'src/game/world')

// OSM frame (same fit as gen-baghdad-osm.mjs) + the hand-district frame
// districts.ts was authored in (Tahrir origin, 93.0/111.32 km per degree).
const LON0 = 44.37730752, LAT0 = 33.33328819, M_LON = 93003.5971, M_LAT = 110580.8430
const toDistrictFrame = (x, z) => {
  const lon = LON0 + x / M_LON, lat = LAT0 - z / M_LAT
  return [(lon - 44.412) * 93000, (33.329 - lat) * 111320]
}

const TUNING = {
  // Per-class: lot spacing along the road (m), base acceptance probability.
  // Motorways/trunks/links get no frontage lots.
  classes: {
    2: { spacing: 22, prob: 0.5 },   // primary
    3: { spacing: 18, prob: 0.65 },  // secondary
    4: { spacing: 16, prob: 0.8 },   // tertiary
    5: { spacing: 15, prob: 0.88 },  // residential
    6: { spacing: 17, prob: 0.6 },   // unclassified
    7: { spacing: 13, prob: 0.85 },  // living_street
  },
  outsideDistrictProb: 0.3, // scattered roadside buildings beyond district circles
  chunkCap: 520,            // max buildings (OSM + fill) per 256 m chunk
  chunkSize: 256,
  pavement: 1.8,            // lot frontage setback from carriageway edge (m)
}

/** Deterministic 0..1 hash of integer seeds. */
function hash01(a, b, salt) {
  let h = ((a * 2654435761) ^ (b * 40503) ^ (salt * 974634211)) >>> 0
  h ^= h >>> 15; h = (h * 2246822519) >>> 0; h ^= h >>> 13
  return (h >>> 0) / 4294967296
}

// ------------------------------------------------------------ disk parsers ---
function parseRoadsBin(buf) {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  const n = dv.getUint32(4, true), nPts = dv.getUint32(8, true)
  let o = 12
  const meta = []
  for (let i = 0; i < n; i++) {
    meta.push({ cls: dv.getUint8(o), width: dv.getUint8(o + 1), count: dv.getUint16(o + 2, true), flags: dv.getUint8(o + 4) })
    o += 5
  }
  const roads = []
  let p = 0
  for (const m of meta) {
    const pts = []
    for (let k = 0; k < m.count; k++) pts.push([dv.getInt16(o + (p + k) * 4, true), dv.getInt16(o + (p + k) * 4 + 2, true)])
    roads.push({ ...m, pts })
    p += m.count
  }
  void nPts
  return roads
}

function parseBuildingsBin(buf) {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  const n = dv.getUint32(4, true)
  let o = 12
  const meta = []
  for (let i = 0; i < n; i++) {
    meta.push([dv.getUint8(o), dv.getUint16(o + 1, true), dv.getUint16(o + 3, true)])
    o += 5
  }
  const out = []
  let p = 0
  for (const [kind, heightDm, count] of meta) {
    const pts = []
    for (let k = 0; k < count; k++) pts.push([dv.getInt16(o + (p + k) * 4, true), dv.getInt16(o + (p + k) * 4 + 2, true)])
    out.push({ kind, heightDm, pts })
    p += count
  }
  return out
}

export function packBuildingsBin(records) {
  const totalPts = records.reduce((s, b) => s + b.pts.length, 0)
  const buf = Buffer.alloc(12 + records.length * 5 + totalPts * 4)
  buf.write('GTBB', 0, 'ascii')
  buf.writeUInt32LE(records.length, 4)
  buf.writeUInt32LE(totalPts, 8)
  let o = 12
  for (const b of records) { buf.writeUInt8(b.kind, o); buf.writeUInt16LE(b.heightDm, o + 1); buf.writeUInt16LE(b.pts.length, o + 3); o += 5 }
  for (const b of records) for (const [x, z] of b.pts) { buf.writeInt16LE(Math.round(x), o); buf.writeInt16LE(Math.round(z), o + 2); o += 4 }
  return buf
}

function parseDistricts() {
  const src = readFileSync(join(WORLD, 'districts.ts'), 'utf8')
  const out = []
  const re = /id: '([^']+)'[\s\S]*?x: (-?\d+), z: (-?\d+), radius: (\d+)[\s\S]*?style: '(\w+)'[\s\S]*?density: ([\d.]+)/g
  let m
  while ((m = re.exec(src))) out.push({ id: m[1], x: +m[2], z: +m[3], radius: +m[4], style: m[5], density: +m[6] })
  return out
}

function parseLandmarks() {
  const src = readFileSync(join(WORLD, 'landmarks.ts'), 'utf8')
  const out = []
  const re = /x: (-?\d+), z: (-?\d+), reserve: (\d+)/g
  let m
  while ((m = re.exec(src))) out.push({ x: +m[1], z: +m[2], reserve: +m[3] })
  return out
}

function parseTigris() {
  const src = readFileSync(join(WORLD, 'tigrisPoints.ts'), 'utf8')
  return [...src.matchAll(/\[(-?\d+),\s*(-?\d+),\s*(\d+),\s*(\d+)\]/g)].map((m) => [+m[1], +m[2], +m[3], +m[4]])
}

function outlineTester() {
  const src = readFileSync(join(WORLD, 'baghdad.ts'), 'utf8')
  const m = src.match(/BAGHDAD_OUTLINE[^=]*=\s*\[([\s\S]*?)\n\]/)
  const pts = [...m[1].matchAll(/\[\s*(-?\d+),\s*(-?\d+)\s*\]/g)].map((g) => [Number(g[1]), Number(g[2])])
  return (x, z) => {
    let inside = false
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, zi] = pts[i], [xj, zj] = pts[j]
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside
    }
    return inside
  }
}

/** Place polygons (square/park/campus/sports/airport) from places.bin. */
function parsePlaces() {
  const buf = readFileSync(join(WORLD, 'places.bin'))
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  const nameCount = dv.getUint32(4, true), nameBytes = dv.getUint32(8, true)
  const areaCount = dv.getUint32(12, true)
  let o = 20 + nameBytes
  void nameCount
  const suppressKinds = new Set([1, 2, 3, 5, 6])
  const out = []
  for (let i = 0; i < areaCount; i++) {
    const kind = dv.getUint8(o)
    const ringCount = dv.getUint16(o + 3, true)
    o += 5
    const rings = []
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
    for (let r = 0; r < ringCount; r++) {
      const n = dv.getUint16(o, true); o += 2
      const ring = []
      for (let k = 0; k < n; k++) {
        const x = dv.getInt16(o + k * 4, true), z = dv.getInt16(o + k * 4 + 2, true)
        ring.push([x, z])
        if (x < minX) minX = x; if (x > maxX) maxX = x
        if (z < minZ) minZ = z; if (z > maxZ) maxZ = z
      }
      o += n * 4
      rings.push(ring)
    }
    if (suppressKinds.has(kind)) out.push({ rings, minX, maxX, minZ, maxZ })
  }
  return out
}

// ----------------------------------------------------------------- helpers ---
const bboxOf = (pts) => {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
  for (const [x, z] of pts) {
    if (x < minX) minX = x; if (x > maxX) maxX = x
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z
  }
  return { minX, maxX, minZ, maxZ }
}
const centroidOf = (pts) => {
  let x = 0, z = 0
  for (const p of pts) { x += p[0]; z += p[1] }
  return [x / pts.length, z / pts.length]
}
function pointInRing(x, z, ring) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, zi] = ring[i], [xj, zj] = ring[j]
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside
  }
  return inside
}
const distSeg = (x, z, ax, az, bx, bz) => {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz
  let t = l2 > 0 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0
  t = Math.max(0, Math.min(1, t))
  return Math.hypot(x - (ax + dx * t), z - (az + dz * t))
}

/** Grid index: key `${cx},${cz}` → record indices whose bbox overlaps the cell. */
class Grid {
  constructor(cell) { this.cell = cell; this.map = new Map() }
  add(idx, bb, pad = 0) {
    const c = this.cell
    const x0 = Math.floor((bb.minX - pad) / c), x1 = Math.floor((bb.maxX + pad) / c)
    const z0 = Math.floor((bb.minZ - pad) / c), z1 = Math.floor((bb.maxZ + pad) / c)
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
      const k = `${x},${z}`
      let l = this.map.get(k)
      if (!l) { l = []; this.map.set(k, l) }
      l.push(idx)
    }
  }
  query(bb, pad = 0) {
    const c = this.cell
    const x0 = Math.floor((bb.minX - pad) / c), x1 = Math.floor((bb.maxX + pad) / c)
    const z0 = Math.floor((bb.minZ - pad) / c), z1 = Math.floor((bb.maxZ + pad) / c)
    const out = new Set()
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
      const l = this.map.get(`${x},${z}`)
      if (l) for (const i of l) out.add(i)
    }
    return out
  }
}

// -------------------------------------------------------------- main build ---
export function buildFillRecords(osmRecords) {
  const roads = parseRoadsBin(readFileSync(join(WORLD, 'roads.bin')))
  const tigris = parseTigris()
  const districts = parseDistricts()
  const landmarks = parseLandmarks()
  const places = parsePlaces()
  const inside = outlineTester()

  // OSM footprint index + per-chunk counts (the cap counts both sets).
  const osmGrid = new Grid(64)
  const bigOsm = []
  const chunkCounts = new Map()
  const chunkKey = (x, z) => `${Math.floor(x / TUNING.chunkSize)},${Math.floor(z / TUNING.chunkSize)}`
  for (let i = 0; i < osmRecords.length; i++) {
    const bb = bboxOf(osmRecords[i].pts)
    const [cx, cz] = centroidOf(osmRecords[i].pts)
    chunkCounts.set(chunkKey(cx, cz), (chunkCounts.get(chunkKey(cx, cz)) ?? 0) + 1)
    if (bb.maxX - bb.minX > 220 || bb.maxZ - bb.minZ > 220) bigOsm.push(bb)
    else osmGrid.add(i, bb)
  }
  const osmBoxes = osmRecords.map((r) => bboxOf(r.pts))

  // Road segment index for carriageway-clearance tests.
  const segGrid = new Grid(128)
  const segs = []
  roads.forEach((r, ri) => {
    for (let i = 0; i + 1 < r.pts.length; i++) {
      const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1]
      segs.push({ ax, az, bx, bz, hw: r.width / 2, ri })
      segGrid.add(segs.length - 1, { minX: Math.min(ax, bx), maxX: Math.max(ax, bx), minZ: Math.min(az, bz), maxZ: Math.max(az, bz) }, 48)
    }
  })

  // River segment index (512 m cells, padded like the runtime bucket).
  const riverGrid = new Grid(512)
  for (let i = 0; i + 1 < tigris.length; i++) {
    const [ax, az] = tigris[i], [bx, bz] = tigris[i + 1]
    riverGrid.add(i, { minX: Math.min(ax, bx), maxX: Math.max(ax, bx), minZ: Math.min(az, bz), maxZ: Math.max(az, bz) }, 420)
  }
  const riverClear = (pts) => {
    for (const [x, z] of pts) {
      for (const i of riverGrid.query({ minX: x, maxX: x, minZ: z, maxZ: z })) {
        const [ax, az, ae, aw] = tigris[i], [bx, bz, be, bw] = tigris[i + 1]
        const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz
        let t = l2 > 0 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0
        t = Math.max(0, Math.min(1, t))
        const nx = ax + dx * t, nz = az + dz * t
        const len = Math.sqrt(l2) || 1
        const east = (x - nx) * (dz / len) + (z - nz) * (-dx / len) >= 0
        const half = east ? ae + (be - ae) * t : aw + (bw - aw) * t
        if (Math.hypot(x - nx, z - nz) < half + 4) return false
      }
    }
    return true
  }

  const fillGrid = new Grid(64)
  const fillBoxes = []
  const fillPolys = []
  const fill = []
  let suppressed = { osm: 0, road: 0, river: 0, fill: 0, place: 0, chunk: 0, prob: 0 }

  const districtAt = (x, z) => {
    const [dx, dz] = toDistrictFrame(x, z)
    let best = null
    for (const d of districts) {
      const dist = Math.hypot(dx - d.x, dz - d.z)
      if (dist < d.radius * 0.98 && (!best || dist < best.dist)) best = { d, dist, dx, dz }
    }
    return best
  }

  for (let ri = 0; ri < roads.length; ri++) {
    const road = roads[ri]
    const cfg = TUNING.classes[road.cls]
    if (!cfg || road.flags & 3) continue // no frontage on motorways/links/bridges/tunnels
    const pts = road.pts
    if (pts.length < 2) continue
    // Cumulative lengths for slot walking.
    const cum = [0]
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
    const total = cum[cum.length - 1]
    if (total < cfg.spacing) continue
    let slot = 0
    for (let s = cfg.spacing * 0.5; s < total; s += cfg.spacing, slot++) {
      // Locate segment + tangent (smoothed over neighbouring points).
      let si = 0
      while (si + 1 < cum.length - 1 && cum[si + 1] < s) si++
      const segLen = (cum[si + 1] - cum[si]) || 1
      const t = (s - cum[si]) / segLen
      const px0 = pts[si][0] + (pts[si + 1][0] - pts[si][0]) * t
      const pz0 = pts[si][1] + (pts[si + 1][1] - pts[si][1]) * t
      const pa = pts[Math.max(0, si - 1)], pb = pts[Math.min(pts.length - 1, si + 2)]
      let tx = pb[0] - pa[0], tz = pb[1] - pa[1]
      const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl
      const nx = -tz, nz = tx

      for (const side of [-1, 1]) {
        const h1 = hash01(ri, slot * 2 + (side > 0 ? 1 : 0), 101)
        const h2 = hash01(ri, slot * 2 + (side > 0 ? 1 : 0), 202)
        const h3 = hash01(ri, slot * 2 + (side > 0 ? 1 : 0), 303)
        // District (in its own frame) gates density; parks/airport stay empty.
        const dInfo = districtAt(px0, pz0)
        const style = dInfo?.d.style
        if (style === 'park' || style === 'airport') { suppressed.prob++; continue }
        const districtFactor = dInfo ? 0.5 + 0.5 * dInfo.d.density : TUNING.outsideDistrictProb
        if (h1 > cfg.prob * districtFactor) { suppressed.prob++; continue }

        // Lot size + building character by road class / district style.
        let kind = 0, floors = h2 < 0.5 ? 2 : 1, heightOv = null
        if (road.cls <= 3 && h2 < 0.3) { kind = 1; floors = 2 + (h3 < 0.3 ? 1 : 0) }
        else if ((style === 'midrise' || style === 'modern') && h2 < 0.4) {
          kind = 2; floors = style === 'modern' ? 4 + Math.floor(h3 * 5) : 3 + Math.floor(h3 * 3)
        } else if (style === 'civic' && h2 < 0.4) { kind = 3; floors = 2 + Math.floor(h3 * 3) }
        else if (road.cls === 4 && h2 < 0.02) { kind = 4; heightOv = 6.5 + h3 * 3 }
        else if (style === 'villa') floors = h2 < 0.35 ? 2 : 1
        else if (style === 'modern' || style === 'midrise') floors = Math.max(2, floors)
        const height = heightOv ?? (floors * 3.0 + 0.85)
        const wdt = Math.min(cfg.spacing * (0.62 + 0.3 * h3), kind === 2 ? 26 : 19)
        const dep = style === 'villa' ? 12 + h2 * 6 : 9 + h3 * 6 + (kind === 2 ? 4 : 0)
        const cxp = px0 + nx * side * (road.width / 2 + TUNING.pavement + dep / 2)
        const czp = pz0 + nz * side * (road.width / 2 + TUNING.pavement + dep / 2)
        if (Math.abs(cxp) > 19700 || Math.abs(czp) > 19700) continue
        if (!inside(cxp, czp)) continue
        if (Math.hypot(cxp - 10, czp - 60) < 70) continue // spawn plaza stays open

        // Polygon in lot-local (u along road, v away from carriageway).
        const shape = h3 < 0.6 ? 0 : h3 < 0.85 ? 1 : 2
        const hw = wdt / 2, hd = dep / 2
        const local = shape === 0
          ? [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]]
          : shape === 1
            ? [[-hw, -hd], [hw, -hd], [hw, hd * 0.1], [hw * 0.15, hd], [-hw, hd]] // cut corner
            : [[-hw, -hd], [-hw * 0.18, -hd], [-hw * 0.18, -hd - 1.3], [hw * 0.18, -hd - 1.3], [hw * 0.18, -hd], [hw, -hd], [hw, hd], [-hw, hd]] // front bay
        const ring = local.map(([a, b]) => [cxp + (tx * a + nx * side * b), czp + (tz * a + nz * side * b)])
        const bb = bboxOf(ring)

        // Chunk cap (OSM + fill).
        const ck = chunkKey(cxp, czp)
        if ((chunkCounts.get(ck) ?? 0) >= TUNING.chunkCap) { suppressed.chunk++; continue }
        // Landmark reserves (district-frame geography).
        const [dfx, dfz] = toDistrictFrame(cxp, czp)
        let nearLandmark = false
        for (const l of landmarks) if (Math.hypot(dfx - l.x, dfz - l.z) < l.reserve + 4) { nearLandmark = true; break }
        if (nearLandmark) { suppressed.place++; continue }
        // Parks/squares/campuses/airports from OSM places.
        let inPlace = false
        for (const pl of places) {
          if (cxp < pl.minX || cxp > pl.maxX || czp < pl.minZ || czp > pl.maxZ) continue
          for (const r of pl.rings) if (pointInRing(cxp, czp, r)) { inPlace = true; break }
          if (inPlace) break
        }
        if (inPlace) { suppressed.place++; continue }
        // River channel + banks.
        if (!riverClear(ring)) { suppressed.river++; continue }
        // Carriageway clearance: no lot corner (or centre) on any asphalt.
        let onRoad = false
        const nearSegs = segGrid.query(bb, 24)
        for (const si2 of nearSegs) {
          const sg = segs[si2]
          if (distSeg(cxp, czp, sg.ax, sg.az, sg.bx, sg.bz) < sg.hw + 1.2) { onRoad = true; break }
          for (const [qx, qz] of ring) {
            if (distSeg(qx, qz, sg.ax, sg.az, sg.bx, sg.bz) < sg.hw + 1.0) { onRoad = true; break }
          }
          if (onRoad) break
        }
        if (onRoad) { suppressed.road++; continue }
        // Already mapped by OSM?
        let overlapsOsm = false
        for (const bi of osmGrid.query(bb)) {
          const ob = osmBoxes[bi]
          if (ob.minX < bb.maxX && ob.maxX > bb.minX && ob.minZ < bb.maxZ && ob.maxZ > bb.minZ) { overlapsOsm = true; break }
        }
        if (!overlapsOsm) for (const ob of bigOsm) {
          if (ob.minX < bb.maxX && ob.maxX > bb.minX && ob.minZ < bb.maxZ && ob.maxZ > bb.minZ) { overlapsOsm = true; break }
        }
        if (overlapsOsm) { suppressed.osm++; continue }
        // Overlaps an earlier fill lot?
        let overlapsFill = false
        for (const fi of fillGrid.query(bb)) {
          const fb = fillBoxes[fi]
          if (fb.minX > bb.maxX || fb.maxX < bb.minX || fb.minZ > bb.maxZ || fb.maxZ < bb.minZ) continue
          const poly = fillPolys[fi]
          if (ring.some(([x, z]) => pointInRing(x, z, poly)) || poly.some(([x, z]) => pointInRing(x, z, ring)) || pointInRing(cxp, czp, poly)) { overlapsFill = true; break }
        }
        if (overlapsFill) { suppressed.fill++; continue }

        const rec = { kind: kind | 32, heightDm: Math.round(height * 10), pts: ring.map(([x, z]) => [Math.round(x), Math.round(z)]) }
        fillGrid.add(fill.length, bb)
        fillBoxes.push(bb)
        fillPolys.push(ring)
        fill.push(rec)
        chunkCounts.set(ck, (chunkCounts.get(ck) ?? 0) + 1)
      }
    }
  }
  console.log(`[fill] ${fill.length} fill buildings (suppressed: ${JSON.stringify(suppressed)})`)
  return fill
}

// Run standalone: strip previous fill (kind & 32), regenerate, rewrite bin.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const existing = parseBuildingsBin(readFileSync(join(WORLD, 'buildings.bin')))
  const osm = existing.filter((b) => !(b.kind & 32))
  console.log(`[fill] ${osm.length} OSM buildings kept, ${existing.length - osm.length} old fill dropped`)
  const fill = buildFillRecords(osm)
  const buf = packBuildingsBin([...osm, ...fill])
  writeFileSync(join(WORLD, 'buildings.bin'), buf)
  console.log(`[fill] buildings.bin rewritten: ${osm.length + fill.length} buildings, ${(buf.length / 1048576).toFixed(1)} MiB`)
}
