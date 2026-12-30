import { BRIDGES, type BridgeDef } from './bridges'
import { DISTRICTS, SPAWN, TAHRIR_SQUARE, tigrisX } from './districts'
import { riverInfoAt } from './tigris'
import { LANDMARKS } from './landmarks'
import type { Terrain } from './terrain'
import type { DistrictDef, DistrictStyle, Road } from './types'

export function distToSegment(px: number, pz: number, ax: number, az: number, bx: number, bz: number): number {
  const dx = bx - ax, dz = bz - az
  const lenSq = dx * dx + dz * dz
  let t = lenSq > 1e-9 ? ((px - ax) * dx + (pz - az) * dz) / lenSq : 0
  t = t < 0 ? 0 : t > 1 ? 1 : t
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t))
}

/** Distance from (x,z) to the nearest polyline; metres (Infinity if none). */
export function distToPolyline(px: number, pz: number, pts: ReadonlyArray<readonly [number, number]>): number {
  let best = Infinity
  for (let i = 0; i + 1 < pts.length; i++) {
    const d = distToSegment(px, pz, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1])
    if (d < best) best = d
  }
  return best
}

/** Clearance to the nearest road edge (negative = on the asphalt). */
export function roadClearance(px: number, pz: number, roads: readonly Road[]): number {
  let best = Infinity
  for (const r of roads) {
    const d = distToPolyline(px, pz, r.points) - r.width / 2
    if (d < best) best = d
  }
  return best
}

/** Kerb-to-kerb street width for a district style (real-scale metres). */
export function streetWidth(style: DistrictStyle): number {
  switch (style) {
    case 'old': case 'bazaar': return 9
    case 'dense': return 10
    case 'midrise': return 12
    case 'modern': case 'civic': return 18
    case 'villa': return 14
    case 'park': return 7
    case 'airport': return 12
    default: return 12
  }
}

/** Real-world arterial / highway network (metres relative to Tahrir, +X east, +Z south). */
const MAIN_ROADS: Road[] = [
  {
    name: 'Airport Highway', kind: 'highway', width: 32,
    points: [[-15400, 7460], [-12800, 6400], [-9200, 4900], [-5302, 3228], [-3600, 2200], [-2418, 1447]],
  },
  {
    name: 'Airport–Mansour Road', kind: 'highway', width: 28,
    points: [[-15400, 7460], [-12300, 4500], [-9500, 2800], [-7162, 1336]],
  },
  {
    name: 'Dora–Airport Road', kind: 'highway', width: 28,
    points: [[-1767, 10687], [-5200, 10200], [-9500, 9200], [-13000, 8600], [-15400, 7460]],
  },
  {
    name: 'Karkh–Mansour Boulevard', kind: 'arterial', width: 26,
    points: [[-2418, 1447], [-4300, 1300], [-5600, 1200], [-7162, 1336]],
  },
  {
    name: 'Mansour–Andalus–Yarmouk Road', kind: 'arterial', width: 22,
    points: [[-7162, 1336], [-6697, 2115], [-5302, 3228]],
  },
  {
    name: 'Mansour–Hurriya Road', kind: 'ring', width: 26,
    points: [[-7162, 1336], [-8400, -800], [-7627, -3451], [-8600, -4900], [-9673, -6011]],
  },
  {
    name: 'Hurriya–Kadhimiya Road', kind: 'arterial', width: 22,
    points: [[-9673, -6011], [-8300, -5900], [-6883, -5677]],
  },
  {
    name: 'Kadhimiya–Shula Road', kind: 'arterial', width: 20,
    points: [[-6883, -5677], [-7300, -4500], [-7627, -3451]],
  },
  {
    name: 'Zawra–Kadhimiya Road', kind: 'arterial', width: 24,
    points: [[-4465, 334], [-5200, -600], [-5900, -2500], [-6883, -5677]],
  },
  {
    name: 'Karkh–Zawra Road', kind: 'arterial', width: 24,
    points: [[-2418, 1447], [-3300, 1000], [-4465, 334]],
  },
  {
    name: 'Zawra–Mansour Road', kind: 'arterial', width: 22,
    points: [[-4465, 334], [-5900, 800], [-7162, 1336]],
  },
  {
    name: 'Tahrir–Shaab–Sadr Road', kind: 'arterial', width: 24,
    points: [[0, 0], [744, -900], [744, -2338], [1600, -4200], [3400, -5800], [5209, -7013]],
  },
  {
    name: 'Sadr–New Baghdad Road', kind: 'arterial', width: 26,
    points: [[5209, -7013], [6900, -4600], [7200, -1800], [6325, 1225]],
  },
  {
    name: 'New Baghdad–Karrada Road', kind: 'arterial', width: 24,
    points: [[6325, 1225], [4600, 2300], [1860, 3228]],
  },
  {
    name: 'Karrada–Saidiya Road', kind: 'arterial', width: 20,
    points: [[1860, 3228], [1400, 5200], [500, 7000], [-186, 8238]],
  },
  {
    name: 'Sadr–Zafaraniya Road', kind: 'arterial', width: 22,
    points: [[5209, -7013], [6900, -4600], [7400, -1800], [6800, 1500], [5800, 4200], [4930, 6791]],
  },
  {
    name: 'Saidiya–Zafaraniya Road', kind: 'arterial', width: 22,
    points: [[-186, 8238], [2400, 7600], [4930, 6791]],
  },
  {
    name: 'Karkh–Jadriya Road', kind: 'arterial', width: 24,
    points: [[-2418, 1447], [-2800, 3400], [-1581, 5121], [-2697, 6234]],
  },
  {
    name: 'Jadriya–Dora Road', kind: 'arterial', width: 22,
    points: [[-2697, 6234], [-2500, 8400], [-1767, 10687]],
  },
  {
    name: 'Bayaa–Jadriya Road', kind: 'arterial', width: 20,
    points: [[-1581, 5121], [-2200, 5650], [-2697, 6234]],
  },
  {
    name: 'Saidiya–Karrada Road', kind: 'arterial', width: 20,
    points: [[-186, 8238], [500, 7000], [1400, 5200]],
  },
  {
    name: 'East Ring Road', kind: 'ring', width: 32,
    points: [[2400, -9300], [5400, -8500], [8200, -5400], [8800, -1800], [8500, 1500], [7400, 4800], [5800, 7600], [3000, 9000], [600, 9300], [-800, 9800]],
  },
  {
    name: 'West Ring Road', kind: 'ring', width: 28,
    points: [[-7600, -9200], [-10300, -8300], [-11800, -6900], [-12500, -4500], [-13500, -500], [-12800, 3500], [-11500, 7000], [-9500, 9200]],
  },
  {
    name: 'Adhamiya–Sadr Road', kind: 'arterial', width: 22,
    points: [[-4186, -4787], [-1500, -5800], [1800, -6300], [5209, -7013]],
  },
  {
    name: 'Tahrir–Firdos–Karrada Road', kind: 'arterial', width: 20,
    points: [[0, 0], [790, 1500], [1300, 2600], [1860, 3228]],
  },
  {
    name: 'Tahrir–Saadoon Avenue', kind: 'arterial', width: 24,
    points: [[70, -8], [240, -8], [960, 640], [1280, 1000], [1420, 1650], [1500, 2400], [1860, 3228]],
  },
  {
    name: 'Tahrir–Rusafa Road', kind: 'arterial', width: 20,
    points: [[-70, -8], [-165, -8], [-640, -470], [-1488, -1225]],
  },
  {
    name: 'Mutanabbi Street', kind: 'path', width: 16, district: 'rusafa',
    points: [[-2240, -650], [-1800, -650]],
  },
  {
    name: 'Runway 15/33', kind: 'runway', width: 45,
    points: [[-16850, 5620], [-15890, 9300]],
  },
]

/** River bank side: −1 = west of the Tigris, +1 = east. */
const sideAt = (x: number, z: number): number => riverInfoAt(x, z).side

/** Riverside boulevard offset (m) from the Tigris centreline. */
const LANE_OFFSET = 640

/** X of the riverside lane on `side` at `z`, nudged outward around landmark reserves. */
function laneXAt(z: number, side: number): number {
  let x = tigrisX(z) + side * LANE_OFFSET
  for (let pass = 0; pass < 4; pass++) {
    let moved = false
    for (const l of LANDMARKS) {
      if (Math.abs(z - l.z) > l.reserve + 36) continue
      const pad = l.reserve + 26
      if (Math.abs(x - l.x) < pad) {
        x = side > 0 ? Math.max(x, l.x + pad) : Math.min(x, l.x - pad)
        moved = true
      }
    }
    if (!moved) break
  }
  return x
}

/** True when the straight leg stays on `side` of the Tigris with a dry margin. */
function bankClear(ax: number, az: number, bx: number, bz: number, side: number): boolean {
  const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 14))
  for (let k = 0; k <= n; k++) {
    const t = k / n
    const x = ax + (bx - ax) * t, z = az + (bz - az) * t
    const ri = riverInfoAt(x, z)
    if (ri.side !== side) return false
    if (ri.dist < ri.half + 46) return false
  }
  return true
}

/**
 * Route from a bridge landing to a target point: out to the riverside lane
 * on the same bank, along the lane, then a straight leg to the target. The
 * lane follows the river instead of cutting across bends, so approach roads
 * never cross the Tigris.
 */
function approachPath(endX: number, endZ: number, side: number, dx: number, dz: number): Array<[number, number]> {
  const pts: Array<[number, number]> = []
  let x = endX, z = endZ
  const push = (nx: number, nz: number) => {
    const rx = Math.round(nx), rz = Math.round(nz)
    const last = pts[pts.length - 1]
    if (!last || Math.hypot(last[0] - rx, last[1] - rz) > 1) pts.push([rx, rz])
  }
  push(x, z)
  // Outward from the landing to the riverside lane.
  x = laneXAt(z, side)
  push(x, z)
  // Pick the lane departure point that sees the target over dry land.
  let departZ = dz
  if (!bankClear(x, z, dx, dz, side) || !bankClear(laneXAt(dz, side), dz, dx, dz, side)) {
    let found = false
    for (let step = 1; step <= 18 && !found; step++) {
      for (const off of [step * 90, -step * 90]) {
        const cz = dz + off
        const lx = laneXAt(cz, side)
        if (bankClear(lx, cz, dx, dz, side)) {
          // The lane itself must get there without dipping into the river.
          let laneOk = true
          const m = Math.max(1, Math.ceil(Math.abs(cz - z) / 60))
          for (let i = 1; i < m; i++) {
            const sz = z + ((cz - z) * i) / m
            if (!bankClear(laneXAt(sz, side), sz, laneXAt(sz + 5, side), sz + 5, side)) { laneOk = false; break }
          }
          if (laneOk) { departZ = cz; found = true; break }
        }
      }
    }
  }
  // Walk the lane in ~60 m steps.
  const dist = departZ - z
  const n = Math.max(1, Math.ceil(Math.abs(dist) / 60))
  for (let i = 1; i <= n; i++) {
    const sz = z + (dist * i) / n
    push(laneXAt(sz, side), sz)
  }
  push(dx, dz)
  return pts
}

function buildBridgeApproaches(): Road[] {
  const out: Road[] = []
  for (const b of BRIDGES) {
    for (const side of [-1, 1] as const) {
      const endX = side < 0 ? b.westX : b.eastX
      const cands = DISTRICTS
        .filter((d) => sideAt(d.x, d.z) === side)
        .map((d) => ({ d, dist: Math.hypot(d.x - endX, d.z - b.z) }))
        .sort((a, c) => a.dist - c.dist)
        .slice(0, 2)
      for (let i = 0; i < cands.length; i++) {
        const d = cands[i].d
        const pts = approachPath(endX, b.z, side, d.x, d.z)
        out.push({ name: `${b.name} Approach (${i + 1})`, kind: 'arterial', width: 20, points: pts })
      }
    }
  }
  return out
}

/** Bridge decks as road entries (used by maps and building exclusion). */
function bridgeRoads(): Road[] {
  return BRIDGES.map((b) => ({
    name: b.name, kind: 'bridge' as const, width: b.width,
    points: [[b.westX, b.z], [b.eastX, b.z]] as Array<[number, number]>,
  }))
}

/**
 * Tahrir Square is a roundabout: the ring road circles the plaza island, and
 * every arterial ends on the ring instead of driving across the middle.
 * Without that, seven 16–24 m arterials + both bridge approaches all converge
 * on the same point and 87% of the square turns into asphalt.
 */
const PLAZA_RING = { cx: 0, cz: 38, rx: 80, rz: 96, width: 16 } as const

/** Grand plaza circuit around Tahrir Square (building data, drawn in-world and
 *  on maps like any other arterial). */
function tahrirPlazaRing(): Road {
  const { cx, cz, rx, rz, width } = PLAZA_RING
  const n = 36
  const points: Array<[number, number]> = []
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2
    points.push([
      Math.round((cx + Math.cos(a) * rx) * 10) / 10,
      Math.round((cz + Math.sin(a) * rz) * 10) / 10,
    ])
  }
  return { name: 'Tahrir Plaza Ring', kind: 'arterial', width, district: 'tahrir', points }
}

const PLAZA_IN_RX = PLAZA_RING.rx - PLAZA_RING.width / 2
const PLAZA_IN_RZ = PLAZA_RING.rz - PLAZA_RING.width / 2

/** Inside the plaza island enclosed by the ring road. */
function inPlazaIsland(x: number, z: number): boolean {
  const dx = (x - PLAZA_RING.cx) / PLAZA_IN_RX
  const dz = (z - PLAZA_RING.cz) / PLAZA_IN_RZ
  return dx * dx + dz * dz < 1
}

/**
 * Split a polyline into the runs that stay outside the plaza island, cutting
 * each crossing exactly on the island edge so the radial meets the ring road.
 */
function clipToPlazaExterior(points: ReadonlyArray<readonly [number, number]>): Array<Array<[number, number]>> {
  const runs: Array<Array<[number, number]>> = []
  let cur: Array<[number, number]> = []
  const boundary = (ax: number, az: number, bx: number, bz: number) => {
    // bisect the segment for the point where it leaves / enters the island
    let lo = 0, hi = 1
    for (let i = 0; i < 10; i++) {
      const mid = (lo + hi) / 2
      const mx = ax + (bx - ax) * mid, mz = az + (bz - az) * mid
      if (inPlazaIsland(mx, mz)) lo = mid; else hi = mid
    }
    const t = hi
    return [Math.round(ax + (bx - ax) * t), Math.round(az + (bz - az) * t)] as [number, number]
  }
  const flush = () => {
    if (cur.length > 1) {
      let len = 0
      for (let i = 1; i < cur.length; i++) len += Math.hypot(cur[i][0] - cur[i - 1][0], cur[i][1] - cur[i - 1][1])
      if (len > 16) runs.push(cur)
    }
    cur = []
  }

  for (let i = 0; i + 1 < points.length; i++) {
    const [ax, az] = points[i]
    const [bx, bz] = points[i + 1]
    const len = Math.hypot(bx - ax, bz - az)
    const steps = Math.max(1, Math.ceil(len / 4))
    for (let k = 0; k < steps; k++) {
      const x0 = ax + ((bx - ax) * k) / steps, z0 = az + ((bz - az) * k) / steps
      const x1 = ax + ((bx - ax) * (k + 1)) / steps, z1 = az + ((bz - az) * (k + 1)) / steps
      const in0 = inPlazaIsland(x0, z0), in1 = inPlazaIsland(x1, z1)
      if (!in0 && !in1) {
        if (cur.length === 0) cur.push([Math.round(x0), Math.round(z0)])
        cur.push([Math.round(x1), Math.round(z1)])
      } else if (!in0 && in1) {
        // leaving the plaza: run ends at the island edge
        cur.push(boundary(x0, z0, x1, z1))
        flush()
      } else if (in0 && !in1) {
        // entering the plaza: run starts on the island edge
        flush()
        cur.push(boundary(x1, z1, x0, z0))
        cur.push([Math.round(x1), Math.round(z1)])
      }
    }
  }
  flush()
  return runs
}

/** Roads that must stop at the plaza ring instead of crossing the square. */
function plazaTrimmed(r: Road): Road[] {
  if (r.kind === 'bridge') return [r]
  return clipToPlazaExterior(r.points).map((points) => ({ ...r, points }))
}

/** Every explicit highway / arterial / bridge / runway (whole-city network). */
export const ALL_MAIN_ROADS: Road[] = [
  ...MAIN_ROADS.flatMap((r) => plazaTrimmed({ ...r, points: r.points.map(([x, z]) => [x, z] as [number, number]) })),
  tahrirPlazaRing(),
  ...buildBridgeApproaches().flatMap(plazaTrimmed),
  ...bridgeRoads(),
]

/** Bounding box per explicit road: fast reject before segment distances. */
const MAIN_BBOX: Array<{ minX: number; maxX: number; minZ: number; maxZ: number }> = ALL_MAIN_ROADS.map((r) => {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
  for (const [x, z] of r.points) {
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (z < minZ) minZ = z
    if (z > maxZ) maxZ = z
  }
  return { minX, maxX, minZ, maxZ }
})

/** Distance from (x,z) to the nearest explicit road edge (metres). */
export function mainRoadClearance(x: number, z: number): number {
  let best = Infinity
  for (let i = 0; i < ALL_MAIN_ROADS.length; i++) {
    const r = ALL_MAIN_ROADS[i]
    const bb = MAIN_BBOX[i]
    const pad = r.width / 2 + (best === Infinity ? 220 : Math.max(0, best))
    if (x < bb.minX - pad || x > bb.maxX + pad || z < bb.minZ - pad || z > bb.maxZ + pad) continue
    const d = distToPolyline(x, z, r.points) - r.width / 2
    if (d < best) best = d
  }
  return best
}

/** Liang–Barsky clip of the infinite line P0 + t·D to an axis-aligned rect. */
function clipLineToRect(
  x0: number, z0: number, dx: number, dz: number,
  minX: number, maxX: number, minZ: number, maxZ: number,
): [number, number] | null {
  let t0 = -Infinity, t1 = Infinity
  const clip = (p: number, q: number): boolean => {
    if (Math.abs(p) < 1e-9) return q >= 0
    const r = q / p
    if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r }
    else { if (r < t0) return false; if (r < t1) t1 = r }
    return true
  }
  if (!clip(-dx, x0 - minX) || !clip(dx, maxX - x0) || !clip(-dz, z0 - minZ) || !clip(dz, maxZ - z0)) return null
  if (t0 > t1) return null
  return [t0, t1]
}

/** Clip a polyline road network to one chunk rect, returning per-chunk pieces. */
export function mainRoadPiecesForChunk(minX: number, maxX: number, minZ: number, maxZ: number): Road[] {
  const out: Road[] = []
  for (const road of ALL_MAIN_ROADS) {
    if (road.kind === 'bridge') continue // bridges are built by the bridge chunk builder
    let run: Array<[number, number]> = []
    const flush = () => {
      if (run.length >= 2) out.push({ ...road, points: run })
      run = []
    }
    for (let i = 0; i + 1 < road.points.length; i++) {
      const [ax, az] = road.points[i], [bx, bz] = road.points[i + 1]
      const dx = bx - ax, dz = bz - az
      const clip = clipLineToRect(ax, az, dx, dz, minX, maxX, minZ, maxZ)
      if (!clip) { flush(); continue }
      const [t0, t1] = clip
      if (t1 - t0 < 1e-6) { flush(); continue }
      const p0: [number, number] = [ax + dx * t0, az + dz * t0]
      const p1: [number, number] = [ax + dx * t1, az + dz * t1]
      // Continue the run only when it starts where the last piece ended and
      // covers the whole previous segment's end (no clipped gap).
      if (run.length && Math.abs(t0) < 1e-6) {
        const last = run[run.length - 1]
        if (Math.hypot(last[0] - p0[0], last[1] - p0[1]) < 0.02) {
          run.push(p1)
          if (Math.abs(t1 - 1) < 1e-6) continue
          flush(); continue
        }
      }
      flush()
      run = [p0, p1]
      if (Math.abs(t1 - 1) > 1e-6) flush()
    }
    flush()
  }
  return out
}

/** Is this district handled by the generic local street grid? */
export function districtHasLocalGrid(d: DistrictDef): boolean {
  if (d.id === 'tahrir' || d.id === 'airport') return false
  return true
}

const pointFreeForStreet = (terrain: Terrain, d: DistrictDef, x: number, z: number): boolean => {
  if (Math.hypot(x - d.x, z - d.z) > d.radius * 0.93) return false
  if (terrain.meshHeightAt(x, z) < 1.5) return false
  const ri = riverInfoAt(x, z)
  if (ri.dist < ri.half + 55) return false
  if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 48) return false
  if (Math.hypot(x - TAHRIR_SQUARE.x, z - TAHRIR_SQUARE.z) < TAHRIR_SQUARE.clear) return false
  for (const l of LANDMARKS) {
    if (Math.hypot(x - l.x, z - l.z) < l.reserve + 2) return false
  }
  return true
}

/** Local street grid inside a chunk for one district (real block spacing). */
function localStreetsForDistrict(d: DistrictDef, terrain: Terrain, minX: number, maxX: number, minZ: number, maxZ: number): Road[] {
  const out: Road[] = []
  const R = d.radius * 0.95
  // Skip if the district circle does not touch the chunk.
  const nx = Math.max(minX, Math.min(d.x, maxX)), nz = Math.max(minZ, Math.min(d.z, maxZ))
  if (Math.hypot(nx - d.x, nz - d.z) > R + 8) return out

  const style = d.style
  const step = style === 'park' ? d.block * 1.7 : d.block
  const w = streetWidth(style)
  const kind = style === 'park' ? 'path' : 'street'
  // Positive, stable street numbers from the south/west edge of the district.
  const numberBase = Math.ceil((d.radius * 0.95) / step) + 1
  const cos = Math.cos(d.angle), sin = Math.sin(d.angle)
  // Chunk corners in district-local (u,v) coordinates.
  let uMin = Infinity, uMax = -Infinity, vMin = Infinity, vMax = -Infinity
  for (const [x, z] of [[minX, minZ], [maxX, minZ], [maxX, maxZ], [minX, maxZ]] as const) {
    const dx = x - d.x, dz = z - d.z
    const u = dx * cos + dz * sin, v = -dx * sin + dz * cos
    if (u < uMin) uMin = u
    if (u > uMax) uMax = u
    if (v < vMin) vMin = v
    if (v > vMax) vMax = v
  }

  for (const axis of [0, 1] as const) {
    const lo = axis === 0 ? vMin : uMin
    const hi = axis === 0 ? vMax : uMax
    const k0 = Math.ceil((lo - step) / step), k1 = Math.floor((hi + step) / step)
    for (let k = k0; k <= k1; k++) {
      const off = k * step
      // Line: local point (0,off) [axis 0: parallel to u] or (off,0) [axis 1].
      const lx = axis === 1 ? off : 0, lv = axis === 0 ? off : 0
      const wx = d.x + lx * cos - lv * sin
      const wz = d.z + lx * sin + lv * cos
      const dx = axis === 0 ? cos : -sin
      const dz = axis === 0 ? sin : cos
      const clip = clipLineToRect(wx, wz, dx, dz, minX, maxX, minZ, maxZ)
      if (!clip) continue
      const [t0, t1] = clip
      const len = t1 - t0
      if (len < 4) continue
      const n = Math.max(1, Math.ceil(len / 16))
      let run: Array<[number, number]> = []
      const flush = () => {
        if (run.length >= 2) {
          const a = run[0], b = run[run.length - 1]
          if (Math.hypot(b[0] - a[0], b[1] - a[1]) >= 18) {
            out.push({
              name: `${d.name} ${style === 'park' ? 'Walk' : axis === 0 ? 'Street' : 'Avenue'} ${k + numberBase}`,
              kind, width: w, district: d.id,
              points: [a, b],
            })
          }
        }
        run = []
      }
      for (let i = 0; i <= n; i++) {
        const t = t0 + (len * i) / n
        const x = wx + dx * t, z = wz + dz * t
        if (pointFreeForStreet(terrain, d, x, z)) run.push([Math.round(x * 100) / 100, Math.round(z * 100) / 100])
        else flush()
      }
      flush()
    }
  }
  return out
}

/** All local streets / park paths inside a chunk rect (deterministic). */
export function localStreetsForChunk(terrain: Terrain, minX: number, maxX: number, minZ: number, maxZ: number): Road[] {
  const out: Road[] = []
  for (const d of DISTRICTS) {
    if (!districtHasLocalGrid(d)) continue
    out.push(...localStreetsForDistrict(d, terrain, minX, maxX, minZ, maxZ))
  }
  return out
}

/** Every bridge deck road (for maps). */
export function allBridgeRoads(): Road[] {
  return bridgeRoads()
}

export function bridgeAt(road: Road): BridgeDef | undefined {
  if (road.kind !== 'bridge') return undefined
  return BRIDGES.find((b) => b.name === road.name)
}
