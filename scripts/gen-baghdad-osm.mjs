#!/usr/bin/env node
/**
 * Regenerate Baghdad's OSM-derived world data from OpenStreetMap:
 *
 *   src/game/world/tigrisPoints.ts — Tigris centreline (x, z, half-width)
 *     traced from the OSM `waterway=river` ways (نهر دجلة), with per-reach
 *     widths measured from OSM's mapped riverbank polygons.
 *   src/game/world/buildings.bin — every OSM building footprint inside the
 *     city boundary, packed like roads.bin ('GTBB'): kind, height (dm),
 *     point count, then int16 points.
 *
 * Projection (the same frame roads.bin / baghdad.ts use, fitted against
 * roads.bin's named bridges to <1 m median error): equirectangular metres
 * around the Baghdad boundary bbox centre —
 *   x = (lon − 44.377308) · 93003.6     z = (33.333288 − lat) · 110580.8
 *
 * Heights: OSM `height` / `building:levels` where mapped (6% of buildings);
 * otherwise estimated by building type and footprint area with a
 * deterministic per-building hash (see estimateHeight).
 *
 * Usage: node scripts/gen-baghdad-osm.mjs   (needs network; ~2 min)
 * (c) OpenStreetMap contributors, ODbL 1.0.
 */
import { writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const LON0 = 44.37730752, LAT0 = 33.33328819
const M_LON = 93003.5971, M_LAT = 110580.8430
const px = (lon) => (lon - LON0) * M_LON
const pz = (lat) => (LAT0 - lat) * M_LAT
const proj = (lon, lat) => [px(lon), pz(lat)]

async function overpass(query) {
  let lastErr = null
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'GTBaghdad-generator/0.1' },
        body: new URLSearchParams({ data: query }),
        signal: AbortSignal.timeout(240000),
      })
      if (!res.ok) throw new Error(`Overpass HTTP ${res.status}`)
      return await res.json()
    } catch (err) {
      lastErr = err
      console.warn(`[overpass] attempt ${attempt + 1} failed (${err.message}); retrying…`)
      await new Promise((r) => setTimeout(r, 5000 * (attempt + 1)))
    }
  }
  throw lastErr
}

/** Deterministic 0..1 hash of an integer id (building variation / heights). */
function hash01(n, salt = 0) {
  let h = (n * 2654435761 + salt * 40503) >>> 0
  h ^= h >>> 15; h = (h * 2246822519) >>> 0; h ^= h >>> 13
  return (h >>> 0) / 4294967296
}

// ---------------------------------------------------------------- Tigris ---
async function buildTigris() {
  console.log('[tigris] fetching river ways + bank polygons…')
  const river = await overpass('[out:json][timeout:120];way[waterway=river]["name:en"~"Tigris"](32.6,44.0,33.75,45.3);out geom;')
  const ways = river.elements.filter((e) => e.geometry?.length > 1)
    .map((e) => e.geometry.map((g) => proj(g.lon, g.lat)))
  // Chain the ways end-to-end, starting from the northernmost free end.
  const chainWays = [...ways]
  let chain = chainWays.splice(0, 1)[0]
  while (chainWays.length) {
    let best = null
    for (let i = 0; i < chainWays.length; i++) {
      const w = chainWays[i]
      const dEnds = [
        [Math.hypot(w[0][0] - chain[chain.length - 1][0], w[0][1] - chain[chain.length - 1][1]), i, false],
        [Math.hypot(w[w.length - 1][0] - chain[chain.length - 1][0], w[w.length - 1][1] - chain[chain.length - 1][1]), i, true],
        [Math.hypot(w[0][0] - chain[0][0], w[0][1] - chain[0][1]), i, false],
        [Math.hypot(w[w.length - 1][0] - chain[0][0], w[w.length - 1][1] - chain[0][1]), i, true],
      ].sort((a, b) => a[0] - b[0])
      if (!best || dEnds[0][0] < best[0]) best = [...dEnds[0], dEnds[0][2] ? 'e' : 's']
      // (handled below by explicit checks; keep the search simple)
      break
    }
    // Find nearest connection among all remaining ways/ends.
    let pick = null
    chainWays.forEach((w, i) => {
      const ends = [
        ['tail-head', Math.hypot(w[0][0] - chain[chain.length - 1][0], w[0][1] - chain[chain.length - 1][1])],
        ['tail-tail', Math.hypot(w[w.length - 1][0] - chain[chain.length - 1][0], w[w.length - 1][1] - chain[chain.length - 1][1])],
        ['head-head', Math.hypot(w[0][0] - chain[0][0], w[0][1] - chain[0][1])],
        ['head-tail', Math.hypot(w[w.length - 1][0] - chain[0][0], w[w.length - 1][1] - chain[0][1])],
      ]
      for (const [where, d] of ends) if (!pick || d < pick.d) pick = { d, i, where }
    })
    const w = chainWays.splice(pick.i, 1)[0]
    if (pick.where === 'tail-head') chain = chain.concat(w.slice(1))
    else if (pick.where === 'tail-tail') chain = chain.concat([...w].reverse().slice(1))
    else if (pick.where === 'head-head') chain = [...w].reverse().concat(chain.slice(1))
    else chain = w.concat(chain.slice(1))
    void best
  }

  // Bank edges from the mapped water polygons (outer rings + closed ways).
  const banks = await overpass('[out:json][timeout:120];(relation[natural=water](33.05,44.0,33.65,44.75); way[natural=water][water=river](33.05,44.0,33.65,44.75););out geom;')
  const edges = []
  const pushRing = (g) => {
    const pts = g.map((q) => proj(q.lon, q.lat))
    for (let i = 0; i + 1 < pts.length; i++) {
      if (Math.abs(pts[i][0]) < 28000 && Math.abs(pts[i][1]) < 28000) edges.push([pts[i], pts[i + 1]])
    }
  }
  for (const e of banks.elements) {
    if (e.type === 'way') pushRing(e.geometry ?? [])
    else for (const m of e.members ?? []) if (m.role === 'outer') pushRing(m.geometry ?? [])
  }
  console.log(`[tigris] centreline ${chain.length} pts, ${edges.length} bank edges`)

  const rayHit = (x, z, dx, dz) => {
    let best = null
    for (const [[ax, az], [bx, bz]] of edges) {
      const ex = bx - ax, ez = bz - az
      const den = dx * ez - dz * ex
      if (Math.abs(den) < 1e-12) continue
      const t = ((ax - x) * ez - (az - z) * ex) / den
      const u = ((ax - x) * dz - (az - z) * dx) / den
      if (t > 3 && t < 900 && u >= 0 && u <= 1 && (best === null || t < best)) best = t
    }
    return best
  }

  // Resample to 150 m, keep the reach around the playable map (±23 km).
  const samples = [chain[0]]
  let acc = 0
  for (let i = 1; i < chain.length; i++) {
    acc += Math.hypot(chain[i][0] - chain[i - 1][0], chain[i][1] - chain[i - 1][1])
    if (acc >= 150) { samples.push(chain[i]); acc = 0 }
  }
  const reach = samples.filter((p) => Math.abs(p[0]) < 23000 && Math.abs(p[1]) < 23000)

  // Measure width + centre offset per sample, then median-smooth both.
  const measured = reach.map((p, i) => {
    const q = reach[Math.min(i + 1, reach.length - 1)], r = reach[Math.max(i - 1, 0)]
    let dx = q[0] - r[0], dz = q[1] - r[1]
    const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L
    const nx = dz, nz = -dx
    const h1 = rayHit(p[0], p[1], nx, nz), h2 = rayHit(p[0], p[1], -nx, -nz)
    return {
      x: p[0], z: p[1], nx, nz, h1, h2,
      w: h1 !== null && h2 !== null ? h1 + h2 : null,
      off: h1 !== null && h2 !== null ? (h1 - h2) / 2 : 0,
    }
  })
  const medianWin = (arr, i, key, win) => {
    const vals = []
    for (let k = Math.max(0, i - win); k <= Math.min(arr.length - 1, i + win); k++) if (arr[k][key] !== null) vals.push(arr[k][key])
    vals.sort((a, b) => a - b)
    return vals.length ? vals[Math.floor(vals.length / 2)] : null
  }
  const smooth = (key, medWin, meanWin, fallback) => measured.map((m, i) => {
    const around = []
    for (let k = Math.max(0, i - meanWin); k <= Math.min(measured.length - 1, i + meanWin); k++) {
      const v = medianWin(measured, k, key, medWin)
      if (v !== null) around.push(v)
    }
    return around.length ? around.reduce((a, b) => a + b, 0) / around.length : fallback
  })
  const widths = smooth('w', 4, 4, 244).map((w) => Math.min(520, Math.max(150, w)))
  const offsets = smooth('off', 5, 4, 0).map((o) => Math.max(-60, Math.min(60, o)))
  // Per-bank distances from the RECENTRED line, smoothed lighter (banks are
  // local features — a corniche street hugs its own bank, not the reach
  // average): h1 measured along +normal (east side), h2 along −normal.
  const withH = measured.map((m) => ({ ...m, hE: m.h1, hW: m.h2 }))
  const smoothBank = (key) => withH.map((m, i) => {
    const around = []
    for (let k = Math.max(0, i - 2); k <= Math.min(withH.length - 1, i + 2); k++) {
      const v = medianWin(withH, k, key, 2)
      if (v !== null) around.push(v)
    }
    return around.length ? around.reduce((a, b) => a + b, 0) / around.length : widths[i] / 2
  })
  const hsE = smoothBank('hE'), hsW = smoothBank('hW')

  // Recentred, width-carrying points → Douglas–Peucker (20 m) for the game.
  // [x, z, halfEast, halfWest] — east/west bank distances from the centreline.
  const pts = measured.map((m, i) => {
    const he = Math.min(300, Math.max(40, hsE[i] - offsets[i]))
    const hw = Math.min(300, Math.max(40, hsW[i] + offsets[i]))
    return [Math.round(m.x + m.nx * offsets[i]), Math.round(m.z + m.nz * offsets[i]), Math.round(he), Math.round(hw)]
  })
  const keep = douglasPeuckerIdx(pts.map((p) => [p[0], p[1]]), 20)
  const final = keep.map((i) => pts[i])
  const ws = final.map((p) => (p[2] + p[3]) / 2).sort((a, b) => a - b)
  console.log(`[tigris] ${final.length} points, half-width median ${ws[Math.floor(ws.length / 2)]} m, range ${ws[0]}..${ws[ws.length - 1]} m`)
  const body = final.map((p) => `  [${p[0]}, ${p[1]}, ${p[2]}, ${p[3]}],`).join('\n')
  writeFileSync(join(ROOT, 'src/game/world/tigrisPoints.ts'), `/**
 * Tigris centreline in game metres (1 unit = 1 m, +X east, +Z south):
 * [x, z, halfEast, halfWest]. Traced from OpenStreetMap's \`waterway=river\`
 * ways for نهر دجلة; per-bank half-widths measured from OSM's mapped
 * riverbank polygons (median-smoothed per reach, so the channel carries
 * the river's real ~150–520 m width and each bank hugs its own shoreline
 * instead of one nominal number). Regenerate with
 * \`node scripts/gen-baghdad-osm.mjs\`.
 * (c) OpenStreetMap contributors, ODbL 1.0.
 */
export const TIGRIS_POINTS: ReadonlyArray<readonly [number, number, number, number]> = [
${body}
]
`)
  return final
}

/** Douglas–Peucker simplification; returns kept indices (tol in metres). */
function douglasPeuckerIdx(pts, tol) {
  const keep = new Array(pts.length).fill(false)
  keep[0] = keep[pts.length - 1] = true
  const stack = [[0, pts.length - 1]]
  while (stack.length) {
    const [a, b] = stack.pop()
    const [ax, az] = pts[a], [bx, bz] = pts[b]
    const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz) || 1
    let worst = -1, worstD = tol
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((pts[i][0] - ax) * dz - (pts[i][1] - az) * dx) / len
      if (d > worstD) { worstD = d; worst = i }
    }
    if (worst >= 0) { keep[worst] = true; stack.push([a, worst], [worst, b]) }
  }
  return pts.map((_, i) => i).filter((i) => keep[i])
}

// -------------------------------------------------------------- Buildings ---
const KIND = { HOUSE: 0, SHOP: 1, APARTMENTS: 2, CIVIC: 3, INDUSTRIAL: 4, LOW: 5, OFFICE: 6 }

function classify(tags) {
  const b = tags.building ?? ''
  const amenity = tags.amenity ?? ''
  if (['warehouse', 'industrial', 'barn', 'silo', 'greenhouse', 'factory'].includes(b)) return KIND.INDUSTRIAL
  if (['roof', 'carport', 'shed', 'static_caravan', 'construction'].includes(b)) return KIND.LOW
  if (['apartments', 'dormitory', 'residential'].includes(b)) return KIND.APARTMENTS
  if (['school', 'college', 'university', 'hospital', 'kindergarten', 'public', 'train_station', 'church', 'mosque', 'chapel', 'temple'].includes(b)
    || amenity === 'place_of_worship' || tags.office === 'government') return KIND.CIVIC
  if (b === 'office' || tags.office) return KIND.OFFICE
  if (['retail', 'commercial', 'mall'].includes(b) || tags.shop || ['restaurant', 'cafe', 'fast_food'].includes(amenity)) return KIND.SHOP
  return KIND.HOUSE
}

function estimateHeight(tags, kind, area, seed) {
  const h1 = hash01(seed, 11), h2 = hash01(seed, 23)
  if (tags.height) {
    const v = parseFloat(tags.height)
    if (Number.isFinite(v)) return Math.min(240, Math.max(2.4, v))
  }
  if (tags['building:levels']) {
    const lv = parseInt(tags['building:levels'], 10)
    if (Number.isFinite(lv) && lv > 0) return Math.min(240, Math.max(2.6, lv * 3.05 + 0.9))
  }
  switch (kind) {
    case KIND.LOW: return 2.6 + 0.8 * h1
    case KIND.INDUSTRIAL: return area > 2000 ? 7 + 3 * h1 : 5 + 2.5 * h1
    case KIND.CIVIC: return 6.5 + 2.5 * h1 + (area > 3000 ? 2 : 0)
    case KIND.SHOP: return area > 2500 ? 6.5 + 1.5 * h1 : 6 + 3 * h1
    case KIND.OFFICE: return 9 + 18 * h1
    case KIND.APARTMENTS: return (3 + Math.floor(h1 * 3) + (area > 1500 ? 2 : 0)) * 3.0 + 0.9
    default: {
      const floors = 1 + (h1 < 0.45 ? 1 : 0) + (area > 500 && h2 < 0.5 ? 1 : 0)
      return Math.min(12, floors * 2.95 + 0.85 + (h2 - 0.5) * 0.5)
    }
  }
}

/** Point-in-polygon (even-odd) over the city outline parsed from baghdad.ts. */
function outlineTester() {
  const src = readFileSync(join(ROOT, 'src/game/world/baghdad.ts'), 'utf8')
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

async function buildBuildings(tigris) {
  console.log('[buildings] fetching OSM footprints in 4 tiles…')
  const tiles = [
    [33.14, 44.14, 33.34, 44.38], [33.14, 44.38, 33.34, 44.62],
    [33.34, 44.14, 33.53, 44.38], [33.34, 44.38, 33.53, 44.62],
  ]
  const byId = new Map()
  for (const [s, w, n, e] of tiles) {
    const q = `[out:json][timeout:150];(way["building"](${s},${w},${n},${e}); relation["building"](${s},${w},${n},${e}););out geom;`
    const d = await overpass(q)
    for (const el of d.elements) byId.set(`${el.type}:${el.id}`, el)
    console.log(`[buildings] tile ${s},${w} → ${byId.size} unique so far`)
  }
  const inside = outlineTester()
  const riverDist = (x, z) => {
    // Segment distance + the bank half-width on the point's own side,
    // matching the runtime riverInfoAt test exactly.
    let best = Infinity, half = 122
    for (let i = 0; i + 1 < tigris.length; i++) {
      const [ax, az, ahE, ahW] = tigris[i], [bx, bz, bhE, bhW] = tigris[i + 1]
      const dx = bx - ax, dz = bz - az, len2 = dx * dx + dz * dz
      let t = len2 > 0 ? ((x - ax) * dx + (z - az) * dz) / len2 : 0
      t = Math.max(0, Math.min(1, t))
      const nxp = ax + dx * t, nzp = az + dz * t
      const d = Math.hypot(x - nxp, z - nzp)
      if (d < best) {
        const len = Math.sqrt(len2) || 1
        const east = (x - nxp) * (dz / len) + (z - nzp) * (-dx / len) >= 0
        best = d
        half = east ? ahE + (bhE - ahE) * t : ahW + (bhW - ahW) * t
      }
    }
    return [best, half]
  }
  const out = []
  for (const el of byId.values()) {
    let ring = null
    if (el.type === 'way' && el.geometry?.length >= 4) ring = el.geometry
    else if (el.type === 'relation') {
      const outer = (el.members ?? []).filter((mm) => mm.role === 'outer' && mm.geometry?.length >= 4)
        .sort((a, b) => b.geometry.length - a.geometry.length)[0]
      if (outer) ring = outer.geometry
    }
    if (!ring) continue
    let pts = ring.map((g) => proj(g.lon, g.lat))
    if (Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) > 0.5) pts.push(pts[0])
    // Shoelace area + sign (normalise to positive later at render time too).
    let area2 = 0, cx = 0, cz = 0
    for (let i = 0; i + 1 < pts.length; i++) {
      const c = pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1]
      area2 += c; cx += (pts[i][0] + pts[i + 1][0]) * c; cz += (pts[i][1] + pts[i + 1][1]) * c
    }
    const area = Math.abs(area2) / 2
    if (area < 3 || area2 === 0) continue
    cx /= 6 * (area2 / 2); cz /= 6 * (area2 / 2)
    if (Math.abs(cx) > 19800 || Math.abs(cz) > 19800 || !inside(cx, cz)) continue
    // River test on the VERTEX-average centroid — the same point the runtime
    // (BuildingNetwork.cx) tests, so the shipped set and the check agree.
    const vx = pts.reduce((s, p) => s + p[0], 0) / pts.length
    const vz = pts.reduce((s, p) => s + p[1], 0) / pts.length
    const [rd, rh] = riverDist(vx, vz)
    if (rd < rh - 2) continue // in the river channel (bridge houses etc.)
    // Simplify (0.8 m, growing until ≤48 points — huge halls/malls).
    let tol = 0.8, simp = pts
    for (let tries = 0; tries < 8 && simp.length > 50; tries++) {
      simp = douglasPeuckerIdx(pts, tol).map((i) => pts[i]); tol *= 2
    }
    if (simp.length > 64) simp = simp.slice(0, 64)
    const tags = el.tags ?? {}
    let kind = classify(tags)
    if (tags['roof:shape'] === 'gabled') kind |= 16
    const height = estimateHeight(tags, kind & 15, area, el.id)
    out.push({ kind, heightDm: Math.round(height * 10), pts: simp.map(([x, z]) => [Math.round(x), Math.round(z)]) })
  }
  out.sort((a, b) => 0) // keep fetch order (stable); chunk index handles lookup
  console.log(`[buildings] packing ${out.length} buildings`)
  const totalPts = out.reduce((s, b) => s + b.pts.length, 0)
  const buf = Buffer.alloc(12 + out.length * 5 + totalPts * 4)
  buf.write('GTBB', 0, 'ascii')
  buf.writeUInt32LE(out.length, 4)
  buf.writeUInt32LE(totalPts, 8)
  let o = 12
  for (const b of out) { buf.writeUInt8(b.kind, o); buf.writeUInt16LE(b.heightDm, o + 1); buf.writeUInt16LE(b.pts.length, o + 3); o += 5 }
  for (const b of out) for (const [x, z] of b.pts) { buf.writeInt16LE(x, o); buf.writeInt16LE(z, o + 2); o += 4 }
  writeFileSync(join(ROOT, 'src/game/world/buildings.bin'), buf)
  const hs = out.map((b) => b.heightDm / 10).sort((a, b) => a - b)
  console.log(`[buildings] buildings.bin ${(buf.length / 1024).toFixed(0)} KiB, height median ${hs[Math.floor(hs.length / 2)].toFixed(1)} m, max ${hs[hs.length - 1]} m`)
  return out.length
}

const tigris = await buildTigris()
await buildBuildings(tigris)
console.log('done.')
