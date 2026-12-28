import * as THREE from 'three'
import { MeshBuilder } from './geometry'
import { ROAD_STYLES, type RoadNetwork, type RoadRecord, type RoadStyle } from './RoadNetwork'
import type { Terrain } from './terrain'
import type { BoxCollider } from './types'

/**
 * Road rendering on top of the OSM network (RoadNetwork.ts).
 *
 * Per streamed chunk: ask the network which roads overlap the chunk square,
 * clip each centreline to it, drape ribbons over the terrain, fill the
 * junctions where two roads meet, and build real decks (with parapets) for
 * ways OSM tags as bridges.
 *
 * Ribbons of different classes sit a few centimetres above each other
 * (ROAD_STYLES[].lift) so crossing roads never share a plane — the same
 * lift the physics reads, so feet stand on the drawn asphalt.
 */

export const ROAD_CHUNK = 256
const MARK_LIFT = 0.003
const WALL_COLOR = 0xc7bda6
const DECK_COLOR = 0x585d66
const SOFFIT_COLOR = 0x4a4e55
const DECK_SKIRT = 0.85
const PARAPET = 0.95

let roadMat: THREE.MeshStandardMaterial | null = null
let markMat: THREE.MeshStandardMaterial | null = null

export function roadMaterial(): THREE.MeshStandardMaterial {
  if (!roadMat) {
    roadMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 1, metalness: 0,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    })
  }
  return roadMat
}

export function markingMaterial(): THREE.MeshStandardMaterial {
  if (!markMat) {
    markMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 1, metalness: 0,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    })
  }
  return markMat
}

/** Per-road 0…1.5 mm tie-break so two roads of the same class never coincide. */
function tieBreak(roadIndex: number): number {
  const h = (Math.imul(roadIndex + 1, 2654435761) >>> 0) % 1000
  return (h / 1000) * 0.0015
}

function groundY(terrain: Terrain, x: number, z: number, lift: number): number {
  return terrain.meshHeightAt(x, z) + lift
}

/** Length of the approach ramp rising from the ground to the deck (m). */
const RAMP = 26
/** Clearance a bridge over another road keeps above the ground (m). */
const OVERPASS_CLEARANCE = 5.2

/**
 * Height of a bridge's mid-span deck.
 *
 * Over water (the Tigris channel dips below the banks) the deck just clears
 * the banks; over land — an overpass — it has to clear the carriageway it
 * crosses, so it sits OVERPASS_CLEARANCE above the ground.
 */
export function bridgeDeckY(net: RoadNetwork, terrain: Terrain, ri: number): number {
  const r = net.roads[ri]
  const a = r.start
  const b = r.start + r.count - 1
  const ha = terrain.meshHeightAt(net.x(a), net.z(a))
  const hb = terrain.meshHeightAt(net.x(b), net.z(b))
  const bank = Math.max(ha, hb, 0.5)
  let low = Infinity
  for (let i = a + 1; i < b; i++) {
    const h = terrain.meshHeightAt(net.x(i), net.z(i))
    if (h < low) low = h
  }
  const spansWater = bank - low > 1.5
  return bank + (spansWater ? 0.7 : OVERPASS_CLEARANCE)
}

/**
 * Deck height at a point on a bridge span: ramps up from the ground over the
 * first/last RAMP metres so the deck meets the road on both abutments.
 * Shared with the physics (World.ground), so feet follow the slope.
 */
export function bridgeHeightAt(net: RoadNetwork, terrain: Terrain, ri: number, x: number, z: number): number {
  const r = net.roads[ri]
  const s = r.start
  // Nearest point on the span, and its distance to each end along the way.
  let bestD = Infinity, bestI = s, bestT = 0
  for (let i = s; i < s + r.count - 1; i++) {
    const ax = net.x(i), az = net.z(i), bx = net.x(i + 1), bz = net.z(i + 1)
    const dx = bx - ax, dz = bz - az
    const l2 = dx * dx + dz * dz
    let t = l2 > 0 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0
    t = t < 0 ? 0 : t > 1 ? 1 : t
    const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t))
    if (d < bestD) { bestD = d; bestI = i; bestT = t }
  }
  let before = 0
  for (let i = s; i < bestI; i++) before += Math.hypot(net.x(i + 1) - net.x(i), net.z(i + 1) - net.z(i))
  before += Math.hypot(net.x(bestI + 1) - net.x(bestI), net.z(bestI + 1) - net.z(bestI)) * bestT
  let total = before
  for (let i = bestI; i < s + r.count - 1; i++) total += Math.hypot(net.x(i + 1) - net.x(i), net.z(i + 1) - net.z(i))
  const toEnd = Math.min(before, total - before)
  // Short bridges (OSM splits a river crossing into several short ways) get a
  // proportionally short ramp, otherwise they never reach their deck height.
  const ramp = Math.min(RAMP, Math.max(2.5, total * 0.28))
  const t = toEnd >= ramp ? 1 : toEnd / ramp
  const ease = t * t * (3 - 2 * t)
  const nx = net.x(bestI) + (net.x(bestI + 1) - net.x(bestI)) * bestT
  const nz = net.z(bestI) + (net.z(bestI + 1) - net.z(bestI)) * bestT
  const ground = terrain.meshHeightAt(nx, nz)
  return Math.max(ground, ground + (bridgeDeckY(net, terrain, ri) - ground) * ease)
}

/** Quad strip between two centreline samples, subdivided across the width. */
function ribbon(
  b: MeshBuilder, terrain: Terrain,
  x0: number, z0: number, x1: number, z1: number,
  hw: number, lift: number, color: number,
) {
  const dx = x1 - x0, dz = z1 - z0
  const len = Math.hypot(dx, dz)
  if (len < 1e-4) return
  const sx = (-dz / len) * hw, sz = (dx / len) * hw
  const cols = hw >= 8 ? 3 : 1
  for (let c = 0; c < cols; c++) {
    const s0 = -1 + (2 * c) / cols, s1 = -1 + (2 * (c + 1)) / cols
    const ax = x0 + sx * s0, az = z0 + sz * s0
    const bx = x1 + sx * s0, bz = z1 + sz * s0
    const cx = x1 + sx * s1, cz = z1 + sz * s1
    const ex = x0 + sx * s1, ez = z0 + sz * s1
    b.quad(
      ax, groundY(terrain, ax, az, lift), az,
      ex, groundY(terrain, ex, ez, lift), ez,
      cx, groundY(terrain, cx, cz, lift), cz,
      bx, groundY(terrain, bx, bz, lift), bz,
      color, 1, 0, 1, 0,
    )
  }
}

/** Flat quad at a fixed height (bridge decks, junction pads). */
function flatQuad(
  b: MeshBuilder,
  x0: number, z0: number, x1: number, z1: number,
  sx: number, sz: number, s0: number, s1: number,
  y: number, color: number,
) {
  const ax = x0 + sx * s0, az = z0 + sz * s0
  const bx = x1 + sx * s0, bz = z1 + sz * s0
  const cx = x1 + sx * s1, cz = z1 + sz * s1
  const ex = x0 + sx * s1, ez = z0 + sz * s1
  b.quad(ax, y, az, ex, y, ez, cx, y, cz, bx, y, bz, color, 1, 0, 1, 0)
}

/** Horizontal quad at per-end heights (deck, pad, dashes). */
function deckQuad(
  b: MeshBuilder,
  x0: number, z0: number, y0: number,
  x1: number, z1: number, y1: number,
  sx: number, sz: number, s0: number, s1: number,
  color: number,
) {
  const ax = x0 + sx * s0, az = z0 + sz * s0
  const bx = x1 + sx * s0, bz = z1 + sz * s0
  const cx = x1 + sx * s1, cz = z1 + sz * s1
  const ex = x0 + sx * s1, ez = z0 + sz * s1
  b.quad(ax, y0, az, ex, y0, ez, cx, y1, cz, bx, y1, bz, color, 1, 0, 1, 0)
}

/** Vertical wall between two points at per-end heights. */
function wallQuad(
  b: MeshBuilder,
  x0: number, z0: number, y0b: number, y0t: number,
  x1: number, z1: number, y1b: number, y1t: number,
  nx: number, nz: number, color: number, shade: number,
) {
  b.quad(x0, y0t, z0, x0, y0b, z0, x1, y1b, z1, x1, y1t, z1, color, shade, nx, 0, nz)
}

/** Vertical wall between two points (outward normal supplied). */
function wall(
  b: MeshBuilder,
  x0: number, z0: number, x1: number, z1: number,
  yBot: number, yTop: number,
  nx: number, nz: number, color: number, shade: number,
) {
  b.quad(
    x0, yTop, z0,
    x0, yBot, z0,
    x1, yBot, z1,
    x1, yTop, z1,
    color, shade, nx, 0, nz,
  )
}

/** Round joint cap (fan) filling the wedge at a bend. */
function jointCap(b: MeshBuilder, terrain: Terrain, cx: number, cz: number, r: number, lift: number, color: number) {
  const cy = groundY(terrain, cx, cz, lift)
  const seg = r > 8 ? 14 : 8
  let px = cx + r, pz = cz
  let py = groundY(terrain, px, pz, lift)
  for (let k = 1; k <= seg; k++) {
    const a = (k / seg) * Math.PI * 2
    const nx = cx + Math.cos(a) * r, nz = cz + Math.sin(a) * r
    const ny = groundY(terrain, nx, nz, lift)
    b.tri(cx, cy, cz, nx, ny, nz, px, py, pz, color, 1, 0, 1, 0)
    px = nx; py = ny; pz = nz
  }
}

/** Liang–Barsky segment clip to an axis-aligned rect → [t0, t1] or null. */
function clipSeg(
  ax: number, az: number, bx: number, bz: number,
  minX: number, maxX: number, minZ: number, maxZ: number,
): [number, number] | null {
  let t0 = 0, t1 = 1
  const dx = bx - ax, dz = bz - az
  const p = [-dx, dx, -dz, dz]
  const q = [ax - minX, maxX - ax, az - minZ, maxZ - az]
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return null
      continue
    }
    const t = q[i] / p[i]
    if (p[i] < 0) {
      if (t > t1) return null
      if (t > t0) t0 = t
    } else {
      if (t < t0) return null
      if (t < t1) t1 = t
    }
  }
  return t0 <= t1 ? [t0, t1] : null
}

/** The parts of one road that lie inside the chunk square, as polyline runs. */
function roadRunsInChunk(
  net: RoadNetwork, r: RoadRecord,
  minX: number, maxX: number, minZ: number, maxZ: number,
): number[][] {
  const runs: number[][] = []
  let cur: number[] | null = null
  const s = r.start
  for (let i = 0; i < r.count - 1; i++) {
    const ax = net.x(s + i), az = net.z(s + i)
    const bx = net.x(s + i + 1), bz = net.z(s + i + 1)
    const seg = clipSeg(ax, az, bx, bz, minX, maxX, minZ, maxZ)
    if (!seg) { cur = null; continue }
    const [t0, t1] = seg
    const ex = ax + (bx - ax) * t1, ez = az + (bz - az) * t1
    if (!cur || t0 > 1e-4) {
      cur = [ax + (bx - ax) * t0, az + (bz - az) * t0, ex, ez]
      runs.push(cur)
    } else {
      cur.push(ex, ez)
    }
    if (t1 < 1 - 1e-4) cur = null
  }
  return runs
}

/** Resample a polyline run at the class's step so straight bits stay cheap. */
function resample(pts: number[], step: number): { xs: number[]; zs: number[] } {
  const xs: number[] = [pts[0]]
  const zs: number[] = [pts[1]]
  for (let i = 0; i + 3 < pts.length; i += 2) {
    const ax = pts[i], az = pts[i + 1], bx = pts[i + 2], bz = pts[i + 3]
    const segLen = Math.hypot(bx - ax, bz - az)
    if (segLen < 1e-4) continue
    const n = Math.max(1, Math.ceil(segLen / step))
    for (let k = 1; k <= n; k++) {
      xs.push(ax + (bx - ax) * (k / n))
      zs.push(az + (bz - az) * (k / n))
    }
  }
  return { xs, zs }
}

interface SampleLine {
  ri: number
  hw: number
  lift: number
  color: number
  bridge: boolean
  deckY: number
  style: RoadStyle
  xs: number[]
  zs: number[]
}

interface Junction {
  x: number; z: number
  /** Unit normals of the two crossing roads. */
  nAx: number; nAz: number; nBx: number; nBz: number
  hwA: number; hwB: number
  lift: number
  color: number
  radius: number
}

/** Where two different roads cross inside the chunk — the junction pads. */
function findJunctions(lines: SampleLine[]): Junction[] {
  const CELL = 14
  const grid = new Map<number, Array<{ li: number; si: number }>>()
  for (let li = 0; li < lines.length; li++) {
    const l = lines[li]
    if (l.bridge) continue
    for (let si = 0; si + 1 < l.xs.length; si++) {
      const ax = l.xs[si], az = l.zs[si], bx = l.xs[si + 1], bz = l.zs[si + 1]
      const x0 = Math.floor(Math.min(ax, bx) / CELL), x1 = Math.floor(Math.max(ax, bx) / CELL)
      const z0 = Math.floor(Math.min(az, bz) / CELL), z1 = Math.floor(Math.max(az, bz) / CELL)
      for (let gx = x0; gx <= x1; gx++) {
        for (let gz = z0; gz <= z1; gz++) {
          const k = gx * 100003 + gz
          let bucket = grid.get(k)
          if (!bucket) { bucket = []; grid.set(k, bucket) }
          bucket.push({ li, si })
        }
      }
    }
  }
  const out: Junction[] = []
  const seen = new Set<string>()
  for (const bucket of grid.values()) {
    for (let i = 0; i < bucket.length; i++) {
      for (let j = i + 1; j < bucket.length; j++) {
        const ia = bucket[i], ib = bucket[j]
        if (ia.li === ib.li) continue
        const A = lines[ia.li], B = lines[ib.li]
        const ax = A.xs[ia.si], az = A.zs[ia.si], bx = A.xs[ia.si + 1], bz = A.zs[ia.si + 1]
        const cx = B.xs[ib.si], cz = B.zs[ib.si], dx = B.xs[ib.si + 1], dz = B.zs[ib.si + 1]
        const rx = bx - ax, rz = bz - az
        const sx2 = dx - cx, sz2 = dz - cz
        const den = rx * sz2 - rz * sx2
        const la = Math.hypot(rx, rz), lb = Math.hypot(sx2, sz2)
        if (la < 1e-4 || lb < 1e-4) continue
        if (Math.abs(den) < la * lb * 0.12) continue // too parallel to be a junction
        const t = ((cx - ax) * sz2 - (cz - az) * sx2) / den
        const u = ((cx - ax) * rz - (cz - az) * rx) / den
        if (t < -0.002 || t > 1.002 || u < -0.002 || u > 1.002) continue
        const x = ax + rx * t, z = az + rz * t
        const key = `${Math.min(ia.li, ib.li)}:${Math.max(ia.li, ib.li)}:${Math.round(x / 3)}:${Math.round(z / 3)}`
        if (seen.has(key)) continue
        seen.add(key)
        const hi = A.lift >= B.lift ? A : B
        out.push({
          x, z,
          nAx: -rz / la, nAz: rx / la,
          nBx: -sz2 / lb, nBz: sx2 / lb,
          hwA: A.hw, hwB: B.hw,
          lift: hi.lift + 0.0008,
          color: hi.color,
          radius: Math.max(A.hw, B.hw) + 2.5,
        })
      }
    }
  }
  return out
}

/** Flat patch covering the union of the two crossing roads at their centre. */
function drawJunction(b: MeshBuilder, terrain: Terrain, j: Junction) {
  const pts: Array<[number, number]> = [
    [j.x + j.nAx * j.hwA, j.z + j.nAz * j.hwA],
    [j.x + j.nBx * j.hwB, j.z + j.nBz * j.hwB],
    [j.x - j.nAx * j.hwA, j.z - j.nAz * j.hwA],
    [j.x - j.nBx * j.hwB, j.z - j.nBz * j.hwB],
  ]
  pts.sort((p, q) => Math.atan2(p[1] - j.z, p[0] - j.x) - Math.atan2(q[1] - j.z, q[0] - j.x))
  const cy = groundY(terrain, j.x, j.z, j.lift)
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length]
    // CCW seen from above (a → b → c) so the normal points up.
    b.tri(
      j.x, cy, j.z,
      q[0], groundY(terrain, q[0], q[1], j.lift), q[1],
      p[0], groundY(terrain, p[0], p[1], j.lift), p[1],
      j.color, 1, 0, 1, 0,
    )
  }
}

/** Triangle wound so its face points up (+Y). */
function triUp(
  b: MeshBuilder, terrain: Terrain,
  px: number, pz: number, qx: number, qz: number, rx: number, rz: number,
  lift: number, color: number,
) {
  const area = (qx - px) * (rz - pz) - (rx - px) * (qz - pz)
  const py = groundY(terrain, px, pz, lift)
  const qy = groundY(terrain, qx, qz, lift)
  const ry = groundY(terrain, rx, rz, lift)
  if (area <= 0) b.tri(px, py, pz, qx, qy, qz, rx, ry, rz, color, 1, 0, 1, 0)
  else b.tri(px, py, pz, rx, ry, rz, qx, qy, qz, color, 1, 0, 1, 0)
}

/**
 * Gore fills: where a road SPLITS off (or merges into) another — a motorway
 * fork, an off-ramp peeling away, a Y junction — the two ways touch at one
 * node and then diverge, so there is an asphalt-coloured wedge of bare ground
 * between them that no ribbon covers. This walks both roads away from the
 * shared node and fills the strip between their facing edges until they have
 * separated into two independent carriageways.
 */
function fillGores(b: MeshBuilder, terrain: Terrain, lines: SampleLine[]) {
  const CELL = 12
  const grid = new Map<number, Array<{ li: number; si: number }>>()
  for (let li = 0; li < lines.length; li++) {
    const l = lines[li]
    if (l.bridge) continue
    for (let si = 0; si < l.xs.length; si++) {
      const k = Math.floor(l.xs[si] / CELL) * 100003 + Math.floor(l.zs[si] / CELL)
      let bucket = grid.get(k)
      if (!bucket) { bucket = []; grid.set(k, bucket) }
      bucket.push({ li, si })
    }
  }
  const seen = new Set<string>()
  const MAX_SEP = 46

  for (const bucket of grid.values()) {
    for (let i = 0; i < bucket.length; i++) {
      for (let j = i + 1; j < bucket.length; j++) {
        const a = bucket[i], c = bucket[j]
        if (a.li === c.li) continue
        const A = lines[a.li], B = lines[c.li]
        const ax = A.xs[a.si], az = A.zs[a.si]
        const bx = B.xs[c.si], bz = B.zs[c.si]
        if (Math.hypot(ax - bx, az - bz) > 3.5) continue
        const key = `${Math.min(a.li, c.li)}:${Math.max(a.li, c.li)}:${Math.round((ax + bx) / 4)}:${Math.round((az + bz) / 4)}`
        if (seen.has(key)) continue
        seen.add(key)

        // Which way does each road run away from the shared node? Pick the
        // direction pair that diverges fastest (a split, not a continuation).
        let bestScore = 0, da = 1, db = 1
        for (const sa of [1, -1]) {
          for (const sb of [1, -1]) {
            const ka = a.si + sa * 3, kb = c.si + sb * 3
            if (ka < 0 || ka >= A.xs.length || kb < 0 || kb >= B.xs.length) continue
            const sep = Math.hypot(A.xs[ka] - B.xs[kb], A.zs[ka] - B.zs[kb])
            if (sep > bestScore) { bestScore = sep; da = sa; db = sb }
          }
        }
        if (bestScore < 6) continue // no real fork — just a shared node on the same line

        const lift = Math.max(A.lift, B.lift) + 0.0004
        const color = A.lift >= B.lift ? A.color : B.color
        // Facing edge of each road at sample k, or null past the end.
        const innerEdge = (L: SampleLine, s: number, si: number, other: SampleLine, so: number): [number, number] | null => {
          if (si < 0 || si >= L.xs.length) return null
          const nx = si + 0 < L.xs.length - 1 ? si + 1 : si
          const pv = si > 0 ? si - 1 : si
          const dx = L.xs[nx] - L.xs[pv], dz = L.zs[nx] - L.zs[pv]
          const len = Math.hypot(dx, dz)
          if (len < 1e-4) return null
          let ex = -dz / len, ez = dx / len
          // Point the edge offset towards the other road.
          const dxo = other.xs[so] - L.xs[si], dzo = other.zs[so] - L.zs[si]
          if (ex * dxo + ez * dzo < 0) { ex = -ex; ez = -ez }
          return [L.xs[si] + ex * L.hw, L.zs[si] + ez * L.hw]
        }

        let prevA: [number, number] | null = null
        let prevB: [number, number] | null = null
        for (let k = 0; k < 26; k++) {
          const sa = a.si + da * k, sb = c.si + db * k
          if (sa < 0 || sa >= A.xs.length || sb < 0 || sb >= B.xs.length) break
          const sep = Math.hypot(A.xs[sa] - B.xs[sb], A.zs[sa] - B.zs[sb])
          if (k > 0 && sep > MAX_SEP) break
          const ea = innerEdge(A, da, sa, B, sb)
          const eb = innerEdge(B, db, sb, A, sa)
          if (!ea || !eb) break
          if (prevA && prevB) {
            // Fill the quad between the previous and current facing edges.
            triUp(b, terrain, prevA[0], prevA[1], prevB[0], prevB[1], eb[0], eb[1], lift, color)
            triUp(b, terrain, prevA[0], prevA[1], eb[0], eb[1], ea[0], ea[1], lift, color)
          }
          prevA = ea
          prevB = eb
        }
      }
    }
  }
}

/** Centre dashes along a run, skipping the junction boxes. */
function emitDashes(
  dashes: MeshBuilder, terrain: Terrain, l: SampleLine,
  junctions: Junction[],
) {
  const dash = l.style.dash
  if (!dash) return
  const { len, period, hw: dw, color } = dash
  let d = period * 0.5
  let travelled = 0
  for (let i = 0; i + 1 < l.xs.length; i++) {
    const ax = l.xs[i], az = l.zs[i], bx = l.xs[i + 1], bz = l.zs[i + 1]
    const segLen = Math.hypot(bx - ax, bz - az)
    if (segLen < 1e-4) continue
    while (d + len <= travelled + segLen) {
      const t0 = (d - travelled) / segLen
      const t1 = (d + len - travelled) / segLen
      const mx = ax + (bx - ax) * (t0 + t1) / 2
      const mz = az + (bz - az) * (t0 + t1) / 2
      let blocked = false
      for (const j of junctions) {
        if (Math.hypot(mx - j.x, mz - j.z) < j.radius) { blocked = true; break }
      }
      if (!blocked) {
        ribbon(
          dashes, terrain,
          ax + (bx - ax) * t0, az + (bz - az) * t0,
          ax + (bx - ax) * t1, az + (bz - az) * t1,
          dw, l.lift + MARK_LIFT, color,
        )
      }
      d += period
    }
    travelled += segLen
  }
}

/** Terrestrial run: draped ribbon, bend caps, dashes. */
function emitRun(b: MeshBuilder, dashes: MeshBuilder, terrain: Terrain, l: SampleLine, junctions: Junction[]) {
  const { xs, zs, hw, lift, color } = l
  for (let i = 0; i + 1 < xs.length; i++) {
    ribbon(b, terrain, xs[i], zs[i], xs[i + 1], zs[i + 1], hw, lift, color)
  }
  for (let i = 1; i + 1 < xs.length; i++) {
    const ax = xs[i] - xs[i - 1], az = zs[i] - zs[i - 1]
    const bx = xs[i + 1] - xs[i], bz = zs[i + 1] - zs[i]
    const la = Math.hypot(ax, az), lb = Math.hypot(bx, bz)
    if (la < 1e-3 || lb < 1e-3) continue
    const turn = Math.abs(Math.atan2(ax * bz - az * bx, ax * bx + az * bz))
    if (turn > 0.22) jointCap(b, terrain, xs[i], zs[i], hw, lift, color)
  }
  emitDashes(dashes, terrain, l, junctions)
}

/** One vertical face of a box pier: walk direction × up = outward normal. */
function pierFace(
  b: MeshBuilder, cx: number, cz: number, wx: number, wz: number, half: number,
  yBot: number, yTop: number, nx: number, nz: number, color: number, shade: number,
) {
  const x0 = cx - wx * half, z0 = cz - wz * half
  const x1 = cx + wx * half, z1 = cz + wz * half
  wallQuad(b, x0, z0, yBot, yTop, x1, z1, yBot, yTop, nx, nz, color, shade)
}

const PIER_SPACING = 38
const PIER_COLOR = 0xb3a892

/**
 * Concrete piers under a bridge deck. Placed on a global spacing from the way's
 * start so a pier belongs to exactly one chunk and neighbouring chunks agree.
 */
interface PierSpot { x: number; z: number; ux: number; uz: number; gy: number; top: number }

/** Where the piers of one bridge way fall inside a chunk square. */
function pierSpots(
  terrain: Terrain, net: RoadNetwork, ri: number,
  minX: number, maxX: number, minZ: number, maxZ: number,
): PierSpot[] {
  const out: PierSpot[] = []
  const r = net.roads[ri]
  let acc = PIER_SPACING * 0.5
  for (let i = r.start; i < r.start + r.count - 1; i++) {
    const ax = net.x(i), az = net.z(i), bx = net.x(i + 1), bz = net.z(i + 1)
    const len = Math.hypot(bx - ax, bz - az)
    if (len < 1e-4) continue
    while (acc <= len) {
      const t = acc / len
      acc += PIER_SPACING
      const x = ax + (bx - ax) * t, z = az + (bz - az) * t
      if (x < minX || x >= maxX || z < minZ || z >= maxZ) continue
      const top = bridgeHeightAt(net, terrain, ri, x, z) - DECK_SKIRT
      const gy = terrain.meshHeightAt(x, z)
      if (top - gy < 1.2) continue // ramp reaches the ground here — no pier needed
      out.push({ x, z, ux: (bx - ax) / len, uz: (bz - az) / len, gy, top })
    }
    acc -= len
  }
  return out
}

function emitPiers(
  b: MeshBuilder, terrain: Terrain, net: RoadNetwork, ri: number,
  minX: number, maxX: number, minZ: number, maxZ: number,
) {
  const hw = net.roads[ri].width * 0.42
  const along = 1.1
  for (const p of pierSpots(terrain, net, ri, minX, maxX, minZ, maxZ)) {
    const { x, z, ux, uz, gy, top } = p
    const nx = -uz, nz = ux
    // +u face walks along -n, -u walks +n, +n walks +u, -n walks -u.
    pierFace(b, x + ux * along, z + uz * along, -nx, -nz, hw, gy - 0.4, top, ux, uz, PIER_COLOR, 0.9)
    pierFace(b, x - ux * along, z - uz * along, nx, nz, hw, gy - 0.4, top, -ux, -uz, PIER_COLOR, 0.8)
    pierFace(b, x + nx * hw, z + nz * hw, ux, uz, along, gy - 0.4, top, nx, nz, PIER_COLOR, 0.96)
    pierFace(b, x - nx * hw, z - nz * hw, -ux, -uz, along, gy - 0.4, top, -nx, -nz, PIER_COLOR, 0.86)
  }
}

const PARAPET_PIECE = 3
const PARAPET_THICK = 0.22

/**
 * Solid bits of the road network: bridge piers and parapets, as box colliders.
 * Parapets are chopped into ~3 m AABBs so a curve never blocks the whole deck.
 */
export function roadCollidersForChunk(
  terrain: Terrain, net: RoadNetwork, cx: number, cz: number,
): BoxCollider[] {
  const out: BoxCollider[] = []
  const minX = cx * ROAD_CHUNK, maxX = minX + ROAD_CHUNK
  const minZ = cz * ROAD_CHUNK, maxZ = minZ + ROAD_CHUNK
  for (const ri of net.roadsInChunk(cx, cz)) {
    const r = net.roads[ri]
    if (!r.bridge) continue
    const hw = r.width * 0.42
    const along = 1.1
    for (const p of pierSpots(terrain, net, ri, minX, maxX, minZ, maxZ)) {
      const ex = Math.abs(p.ux) * along + Math.abs(-p.uz) * hw
      const ez = Math.abs(p.uz) * along + Math.abs(p.ux) * hw
      out.push({
        minX: p.x - ex, maxX: p.x + ex, minZ: p.z - ez, maxZ: p.z + ez,
        height: p.top, base: p.gy - 0.4, kind: 'bridge',
      })
    }
    const rail = r.width / 2 - 0.09
    for (const run of roadRunsInChunk(net, r, minX, maxX, minZ, maxZ)) {
      for (let i = 0; i + 3 < run.length; i += 2) {
        const ax = run[i], az = run[i + 1], bx = run[i + 2], bz = run[i + 3]
        const len = Math.hypot(bx - ax, bz - az)
        if (len < 1e-4) continue
        const ux = (bx - ax) / len, uz = (bz - az) / len
        const nx = -uz, nz = ux
        const n = Math.max(1, Math.ceil(len / PARAPET_PIECE))
        for (let k = 0; k < n; k++) {
          const t0 = k / n, t1 = (k + 1) / n
          const x0 = ax + (bx - ax) * t0, z0 = az + (bz - az) * t0
          const x1 = ax + (bx - ax) * t1, z1 = az + (bz - az) * t1
          const deck = Math.max(
            bridgeHeightAt(net, terrain, ri, x0, z0),
            bridgeHeightAt(net, terrain, ri, x1, z1),
          )
          for (const s of [1, -1]) {
            const o0x = x0 + nx * rail * s, o0z = z0 + nz * rail * s
            const o1x = x1 + nx * rail * s, o1z = z1 + nz * rail * s
            out.push({
              minX: Math.min(o0x, o1x) - PARAPET_THICK, maxX: Math.max(o0x, o1x) + PARAPET_THICK,
              minZ: Math.min(o0z, o1z) - PARAPET_THICK, maxZ: Math.max(o0z, o1z) + PARAPET_THICK,
              height: deck + PARAPET, base: deck - DECK_SKIRT, kind: 'bridge',
            })
          }
        }
      }
    }
  }
  return out
}

/** Bridge span: a level deck with side skirts and parapets. */
function emitBridge(b: MeshBuilder, dashes: MeshBuilder, terrain: Terrain, net: RoadNetwork, l: SampleLine) {
  const { xs, zs, hw, color } = l
  const ys: number[] = []
  for (let i = 0; i < xs.length; i++) ys.push(bridgeHeightAt(net, terrain, l.ri, xs[i], zs[i]))
  for (let i = 0; i + 1 < xs.length; i++) {
    const ax = xs[i], az = zs[i], ay = ys[i]
    const bx = xs[i + 1], bz = zs[i + 1], by = ys[i + 1]
    const dx = bx - ax, dz = bz - az
    const len = Math.hypot(dx, dz)
    if (len < 1e-4) continue
    const ux = dx / len, uz = dz / len
    const sx = -uz, sz = ux // unit normal (s = +1 side)
    deckQuad(b, ax, az, ay, bx, bz, by, sx * hw, sz * hw, -1, 1, DECK_COLOR)
    // Underside of the slab — the deck is a solid box, so walking under a
    // bridge you see its soffit, not the sky through a hole.
    const uy0 = ay - DECK_SKIRT, uy1 = by - DECK_SKIRT
    // Wound opposite to the deck top so the face normal points DOWN.
    b.quad(
      ax + sx * hw, uy0, az + sz * hw,
      ax - sx * hw, uy0, az - sz * hw,
      bx - sx * hw, uy1, bz - sz * hw,
      bx + sx * hw, uy1, bz + sz * hw,
      SOFFIT_COLOR, 1, 0, -1, 0,
    )
    for (const s of [1, -1]) {
      const ox = sx * s, oz = sz * s
      const ex = ox * hw, ez = oz * hw
      const px = ox * (hw - 0.18), pz = oz * (hw - 0.18)
      // The -1 side runs the span backwards so the wall winding faces out.
      const a0x = s > 0 ? ax : bx, a0z = s > 0 ? az : bz, a0y = s > 0 ? ay : by
      const a1x = s > 0 ? bx : ax, a1z = s > 0 ? bz : az, a1y = s > 0 ? by : ay
      wallQuad(b, a0x + ex, a0z + ez, a0y - DECK_SKIRT, a0y, a1x + ex, a1z + ez, a1y - DECK_SKIRT, a1y, ox, oz, WALL_COLOR, 0.92)
      wallQuad(b, a0x + px, a0z + pz, a0y, a0y + PARAPET, a1x + px, a1z + pz, a1y, a1y + PARAPET, ox, oz, WALL_COLOR, 0.96)
      wallQuad(b, a1x + px, a1z + pz, a1y, a1y + PARAPET, a0x + px, a0z + pz, a0y, a0y + PARAPET, -ox, -oz, WALL_COLOR, 0.86)
      // Parapet cap: a thin strip across the wall top (absolute offsets, in
      // metres — the old scaled offsets stretched it across the whole deck).
      deckQuad(b, ax, az, ay + PARAPET, bx, bz, by + PARAPET, sx, sz,
        s > 0 ? hw - 0.18 : -hw, s > 0 ? hw : -(hw - 0.18), WALL_COLOR)
    }
  }
  // Lane dashes ride the deck profile.
  const dash = l.style.dash
  if (dash) {
    let d = dash.period * 0.5
    let travelled = 0
    for (let i = 0; i + 1 < xs.length; i++) {
      const ax = xs[i], az = zs[i], ay = ys[i]
      const bx = xs[i + 1], bz = zs[i + 1], by = ys[i + 1]
      const segLen = Math.hypot(bx - ax, bz - az)
      if (segLen < 1e-4) continue
      const ux = (bx - ax) / segLen, uz = (bz - az) / segLen
      const nx = -uz * dash.hw, nz = ux * dash.hw
      while (d + dash.len <= travelled + segLen) {
        const t0 = (d - travelled) / segLen
        const t1 = (d + dash.len - travelled) / segLen
        const x0 = ax + (bx - ax) * t0, z0 = az + (bz - az) * t0, y0 = ay + (by - ay) * t0 + MARK_LIFT
        const x1 = ax + (bx - ax) * t1, z1 = az + (bz - az) * t1, y1 = ay + (by - ay) * t1 + MARK_LIFT
        deckQuad(dashes, x0, z0, y0, x1, z1, y1, nx, nz, -1, 1, dash.color)
        d += dash.period
      }
      travelled += segLen
    }
  }
}
export function buildRoadMeshesForChunk(
  parent: THREE.Object3D, terrain: Terrain, net: RoadNetwork, cx: number, cz: number,
): THREE.Mesh[] {
  const added: THREE.Mesh[] = []
  const minX = cx * ROAD_CHUNK, maxX = minX + ROAD_CHUNK
  const minZ = cz * ROAD_CHUNK, maxZ = minZ + ROAD_CHUNK
  const b = new MeshBuilder()
  const dashes = new MeshBuilder()

  const lines: SampleLine[] = []
  for (const ri of net.roadsInChunk(cx, cz)) {
    const r = net.roads[ri]
    const style = ROAD_STYLES[r.cls]
    const lift = style.lift + tieBreak(ri)
    const hw = r.width / 2
    const deckY = r.bridge ? bridgeDeckY(net, terrain, ri) : 0
    if (r.bridge) emitPiers(b, terrain, net, ri, minX, maxX, minZ, maxZ)
    for (const run of roadRunsInChunk(net, r, minX, maxX, minZ, maxZ)) {
      const { xs, zs } = resample(run, style.step)
      if (xs.length < 2) continue
      lines.push({ ri, hw, lift, color: style.color, bridge: r.bridge, deckY, style, xs, zs })
    }
  }

  // Junctions need every road's samples first, so dashes can skip them.
  const junctions = findJunctions(lines)

  for (const l of lines) {
    if (l.bridge) emitBridge(b, dashes, terrain, net, l)
    else emitRun(b, dashes, terrain, l, junctions)
  }
  for (const j of junctions) drawJunction(b, terrain, j)
  fillGores(b, terrain, lines)

  if (!b.isEmpty) {
    const mesh = new THREE.Mesh(b.build(), roadMaterial())
    mesh.name = 'roads'
    mesh.receiveShadow = true
    mesh.matrixAutoUpdate = false
    parent.add(mesh)
    added.push(mesh)
  }
  if (!dashes.isEmpty) {
    const mesh = new THREE.Mesh(dashes.build(), markingMaterial())
    mesh.name = 'road-markings'
    mesh.receiveShadow = true
    mesh.matrixAutoUpdate = false
    parent.add(mesh)
    added.push(mesh)
  }
  return added
}
