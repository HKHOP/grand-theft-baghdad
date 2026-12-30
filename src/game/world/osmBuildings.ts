import type { BuildingNetwork } from './BuildingNetwork'
import { footprintBoxes } from './footprintColliders'
import { MeshBuilder } from './geometry'
import { colorVariation } from './palettes'
import { riverInfoAt } from './tigris'
import type { Terrain } from './terrain'
import type { BoxCollider } from './types'

/**
 * Renders one chunk's worth of real OSM buildings (BuildingNetwork) into a
 * single vertex-coloured mesh + AABB colliders — the drop-in replacement
 * for the procedural district fabric in buildings.ts.
 *
 * Buildings are NOT cubes: each is its mapped footprint extruded, with a
 * flat parapet roof (the Baghdad norm) carrying a stair-head and/or water
 * tank, a pitched prism roof where OSM tags `roof:shape=gabled`, a
 * shopfront band + awning on retail/office ground floors, and window rows
 * per floor. Heights come from the bin (real OSM `height`/`building:levels`
 * where mapped, type/area estimates elsewhere — see gen-baghdad-osm.mjs).
 */

export interface OsmChunkFabric {
  builder: MeshBuilder
  colliders: BoxCollider[]
}

/** Wall colours per render kind (Baghdad sand/brick civic palette). */
const WALL_COLORS: Record<number, number[]> = {
  0: [0xd8c39c, 0xcbb088, 0xe2d2b2, 0xc3a878, 0xdcc7a0],
  1: [0xd5bd94, 0xc9ae82, 0xcbb590],
  2: [0xcdbb9c, 0xc2b096, 0xd8c8ab, 0xbfae93],
  3: [0xe0d3b4, 0xd6c8a8, 0xcfc3a4],
  4: [0xb3a58c, 0xa79a80, 0x9d9184],
  5: [0xc4b294, 0xb7a888],
  6: [0xcac0aa, 0xb9bda9, 0xaeb6ba],
}
const SHOP_FRONT = [0x274b4f, 0x5a3b2e, 0x3c4653, 0x6e2f26]
const AWNING = [0x7a4a2f, 0x47685a, 0x8c7a4a, 0x704838]
const WINDOW_DARK = 0x2c3842
const WINDOW_PALE = 0x93a7b1
const DOOR_COLOR = 0x4a3826

/** Deterministic 0..1 hash (building variation must not change per visit). */
function hash01(a: number, b: number, salt: number): number {
  let h = ((a * 73856093) ^ (b * 19349663) ^ (salt * 83492791)) >>> 0
  h ^= h >>> 15; h = (h * 2246822519) >>> 0; h ^= h >>> 13
  return (h >>> 0) / 4294967296
}

interface Pt { x: number; z: number }

/** Signed area in (x,z) — positive rings wind so wall quads face outward. */
function signedArea(ring: Pt[]): number {
  let s = 0
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    s += a.x * b.z - b.x * a.z
  }
  return s / 2
}

function pointInRing(x: number, z: number, ring: Pt[]): boolean {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i].x, zi = ring[i].z, xj = ring[j].x, zj = ring[j].z
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside
  }
  return inside
}

/**
 * Ear-clipping triangulation of a (possibly concave) ring in (x,z).
 * Returns index triples; orientation follows the ring's signed area.
 */
function triangulate(ring: Pt[]): number[] {
  const n = ring.length
  if (n < 3) return []
  const idx = ring.map((_, i) => i)
  const cross = (a: Pt, b: Pt, c: Pt) => (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x)
  const tris: number[] = []
  let guard = n * n * 4
  let cur = 0
  while (idx.length > 3 && guard-- > 0) {
    const i0 = idx[cur % idx.length], i1 = idx[(cur + 1) % idx.length], i2 = idx[(cur + 2) % idx.length]
    const a = ring[i0], b = ring[i1], c = ring[i2]
    if (cross(a, b, c) <= 0) { cur++; continue } // reflex / collinear ear — not clippable
    let clean = true
    for (const j of idx) {
      if (j === i0 || j === i1 || j === i2) continue
      const p = ring[j]
      // Barycentric sign test (p inside triangle a,b,c, all same side).
      const d1 = cross(a, b, p), d2 = cross(b, c, p), d3 = cross(c, a, p)
      if (d1 >= 0 && d2 >= 0 && d3 >= 0) { clean = false; break }
    }
    if (clean) {
      tris.push(i0, i1, i2)
      idx.splice((cur + 1) % idx.length, 1)
    } else {
      cur++
    }
  }
  if (idx.length === 3) tris.push(idx[0], idx[1], idx[2])
  return tris
}

/** Shade a vertical wall by its outward normal vs the fixed sun position. */
function wallShade(nx: number, nz: number): number {
  return 0.8 + 0.24 * Math.max(0, (nx * 90 + nz * 55) / 190)
}

export function buildOsmBuildingsForChunk(
  terrain: Terrain,
  net: BuildingNetwork,
  cx: number,
  cz: number,
): OsmChunkFabric | null {
  const ids = net.buildingsInChunk(cx, cz)
  if (!ids.length) return null
  const builder = new MeshBuilder()
  const colliders: BoxCollider[] = []

  for (const bi of ids) {
    const b = net.buildings[bi]
    const kind = b.kind & 15
    const gabled = (b.kind & 16) !== 0
    // Ring without the duplicated closing point, wound positive.
    const ring: Pt[] = []
    for (let i = 0; i < b.count; i++) {
      const p = { x: net.x(b.start + i), z: net.z(b.start + i) }
      const last = ring[ring.length - 1]
      if (!last || last.x !== p.x || last.z !== p.z) ring.push(p)
    }
    if (ring.length > 1 && ring[0].x === ring[ring.length - 1].x && ring[0].z === ring[ring.length - 1].z) ring.pop()
    if (ring.length < 3) continue
    if (signedArea(ring) < 0) ring.reverse()

    const ground = terrain.meshHeightAt(b.cx, b.cz)
    if (ground < 1.0) continue
    const ri = riverInfoAt(b.cx, b.cz)
    if (ri.dist < ri.half - 5) continue

    const h = hash01(Math.round(b.cx), Math.round(b.cz), kind + 1)
    const h2 = hash01(Math.round(b.cz), Math.round(b.cx), 40 + kind)
    const palette = WALL_COLORS[kind] ?? WALL_COLORS[0]
    const color = colorVariation(palette[Math.floor(h * palette.length) % palette.length], (h2 - 0.5) * 0.12)
    const top = ground + b.height
    const y0 = ground - 1.2
    const n = ring.length

    // Walls.
    for (let i = 0; i < n; i++) {
      const a = ring[i], c = ring[(i + 1) % n]
      const dx = c.x - a.x, dz = c.z - a.z
      const len = Math.hypot(dx, dz) || 1
      const nx = dz / len, nz = -dx / len
      const shade = wallShade(nx, nz)
      builder.quad(
        a.x, y0, a.z, a.x, top, a.z, c.x, top, c.z, c.x, y0, c.z,
        color, shade, nx, 0, nz,
      )
    }

    if (gabled) {
      buildGableRoof(builder, ring, top, colorVariation(color, 0.1))
    } else {
      // Flat roof slab + parapet (inset vertical lip) — the Baghdad roof.
      const tris = triangulate(ring)
      const roofColor = colorVariation(color, 0.14)
      for (let t = 0; t + 2 < tris.length; t += 3) {
        const a = ring[tris[t]], bb = ring[tris[t + 1]], c = ring[tris[t + 2]]
        // Ear-clip triangles are CCW in (x,z); with +Y up that winds clockwise
        // from above (back-face culled), so emit them reversed to face the sky.
        builder.tri(a.x, top, a.z, c.x, top, c.z, bb.x, top, bb.z, roofColor, 1, 0, 1, 0)
      }
      const parH = 0.55
      for (let i = 0; i < n; i++) {
        const a = ring[i], c = ring[(i + 1) % n]
        const dx = c.x - a.x, dz = c.z - a.z, len = Math.hypot(dx, dz) || 1
        const ix = -(dz / len) * 0.22, iz = (dx / len) * 0.22 // inward (normal is outward)
        builder.quad(
          a.x + ix, top, a.z + iz, a.x + ix, top + parH, a.z + iz,
          c.x + ix, top + parH, c.z + iz, c.x + ix, top, c.z + iz,
          colorVariation(color, -0.05), wallShade(dz / len, -dx / len), dz / len, 0, -dx / len,
        )
      }
      // Rooftop furniture: stair-head box and/or water tank, when it fits.
      const area = Math.abs(signedArea(ring))
      if (area > 70) {
        const jx = b.cx + (h - 0.5) * Math.max(b.maxX - b.minX - 6, 0) * 0.5
        const jz = b.cz + (h2 - 0.5) * Math.max(b.maxZ - b.minZ - 6, 0) * 0.5
        if (pointInRing(jx, jz, ring)) {
          if (h < 0.55) {
            const w = Math.min(3.4, (b.maxX - b.minX) * 0.3), d = Math.min(3.0, (b.maxZ - b.minZ) * 0.3)
            builder.box(jx, top, jz, Math.max(w, 1.6), 2.3, Math.max(d, 1.6), colorVariation(color, -0.1), { topColor: colorVariation(color, 0.12) })
          } else if (h2 < 0.6) {
            builder.box(jx, top, jz, 1.7, 1.5, 1.7, 0x8b8d89, { topColor: 0x9ea09b })
          }
        }
      }
    }

    // Ground-floor character: shopfronts + awnings (retail/office), civic
    // cornice band, house doors.
    const shopfront = kind === 1 || kind === 6
    if (shopfront) {
      const front = SHOP_FRONT[Math.floor(h * SHOP_FRONT.length) % SHOP_FRONT.length]
      const awn = AWNING[Math.floor(h2 * AWNING.length) % AWNING.length]
      for (let i = 0; i < n; i++) {
        const a = ring[i], c = ring[(i + 1) % n]
        const dx = c.x - a.x, dz = c.z - a.z, len = Math.hypot(dx, dz) || 1
        const nx = dz / len, nz = -dx / len, ox = nx * 0.07, oz = nz * 0.07
        builder.quad(
          a.x + ox, ground + 0.15, a.z + oz, a.x + ox, ground + 3.1, a.z + oz,
          c.x + ox, ground + 3.1, c.z + oz, c.x + ox, ground + 0.15, c.z + oz,
          front, wallShade(nx, nz), nx, 0, nz,
        )
        if (len > 4) {
          const ax = nx * 1.15, az = nz * 1.15
          builder.quad(
            a.x + ox, ground + 3.25, a.z + oz, c.x + ox, ground + 3.25, c.z + oz,
            c.x + ox + ax, ground + 2.78, c.z + oz + az, a.x + ox + ax, ground + 2.78, a.z + oz + az,
            awn, 0.95, nx, 0.4, nz,
          )
        }
      }
    }
    if (kind === 3) {
      const trim = colorVariation(color, 0.22)
      for (let i = 0; i < n; i++) {
        const a = ring[i], c = ring[(i + 1) % n]
        const dx = c.x - a.x, dz = c.z - a.z, len = Math.hypot(dx, dz) || 1
        const nx = dz / len, nz = -dx / len, ox = nx * 0.09, oz = nz * 0.09
        builder.quad(
          a.x + ox, top - 0.62, a.z + oz, a.x + ox, top - 0.12, a.z + oz,
          c.x + ox, top - 0.12, c.z + oz, c.x + ox, top - 0.62, c.z + oz,
          trim, wallShade(nx, nz), nx, 0, nz,
        )
      }
    }

    // Windows: one row per floor. Retail ground floor is the shopfront.
    if (kind !== 4 && kind !== 5) {
      const floors = Math.max(1, Math.round((b.height - 0.4) / 3.0))
      let windows = 0
      // Mapped buildings get full fenestration; procedural fill (kind&32)
      // is capped lower so filled chunks stay cheap to build/stream.
      const maxWindows = (b.kind & 32) !== 0 ? 20 : 48
      for (let i = 0; i < n && windows < maxWindows; i++) {
        const a = ring[i], c = ring[(i + 1) % n]
        const dx = c.x - a.x, dz = c.z - a.z, len = Math.hypot(dx, dz)
        if (len < 2.6) continue
        const ux = dx / len, uz = dz / len, nx = dz / len, nz = -dx / len
        const count = Math.max(1, Math.floor(len / 2.5))
        for (let f = 0; f < floors && windows < maxWindows; f++) {
          if (shopfront && f === 0) continue
          const wy = ground + 1.55 + f * 3.0
          if (wy + 0.75 > top - 0.35) break
          for (let k = 0; k < count && windows < maxWindows; k++) {
            const t = ((k + 0.5) / count) * len
            const mx = a.x + ux * t + nx * 0.06, mz = a.z + uz * t + nz * 0.06
            const hw = 0.5, hh = 0.62
            const lit = hash01(Math.round(mx * 10), Math.round(mz * 10), f + 7) < 0.16
            builder.quad(
              mx - ux * hw, wy - hh, mz - uz * hw, mx - ux * hw, wy + hh, mz - uz * hw,
              mx + ux * hw, wy + hh, mz + uz * hw, mx + ux * hw, wy - hh, mz + uz * hw,
              lit ? WINDOW_PALE : WINDOW_DARK, 1, nx, 0, nz,
            )
            windows++
          }
        }
      }
      // Front door on the longest edge for houses.
      if (kind === 0) {
        let bestI = 0, bestLen = 0
        for (let i = 0; i < n; i++) {
          const dx = ring[(i + 1) % n].x - ring[i].x, dz = ring[(i + 1) % n].z - ring[i].z
          const len = Math.hypot(dx, dz)
          if (len > bestLen) { bestLen = len; bestI = i }
        }
        if (bestLen > 4) {
          const a = ring[bestI], c = ring[(bestI + 1) % n]
          const dx = (c.x - a.x) / bestLen, dz = (c.z - a.z) / bestLen
          const nx = dz, nz = -dx
          const mx = (a.x + c.x) / 2 + nx * 0.07, mz = (a.z + c.z) / 2 + nz * 0.07
          builder.quad(
            mx - dx * 0.55, ground + 0.05, mz - dz * 0.55, mx - dx * 0.55, ground + 2.15, mz - dz * 0.55,
            mx + dx * 0.55, ground + 2.15, mz + dz * 0.55, mx + dx * 0.55, ground + 0.05, mz + dz * 0.55,
            DOOR_COLOR, wallShade(nx, nz), nx, 0, nz,
          )
        }
      }
    }

    // Collision follows the footprint: a rotated building gets a staircase
    // of tight AABBs hugging its walls, not one big axis-aligned box whose
    // invisible walls sit metres off the visible ones.
    for (const fb of footprintBoxes(ring)) {
      colliders.push({
        minX: fb.minX, maxX: fb.maxX, minZ: fb.minZ, maxZ: fb.maxZ,
        height: top, base: y0, kind: 'building', color,
      })
    }
  }

  if (colliders.length === 0 || builder.isEmpty) return null
  return { builder, colliders }
}

/** Pitched prism roof along the footprint's longest-edge axis (gabled-tagged). */
function buildGableRoof(builder: MeshBuilder, ring: Pt[], top: number, color: number) {
  const n = ring.length
  let cx = 0, cz = 0
  for (const p of ring) { cx += p.x; cz += p.z }
  cx /= n; cz /= n
  // Axis: longest edge direction. Rise from the across-axis half span.
  let ux = 1, uz = 0, bestLen = -1
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % n]
    const len = Math.hypot(b.x - a.x, b.z - a.z)
    if (len > bestLen) { bestLen = len; ux = (b.x - a.x) / (len || 1); uz = (b.z - a.z) / (len || 1) }
  }
  const vx = -uz, vz = ux
  let minV = Infinity, maxV = -Infinity, minU = Infinity, maxU = -Infinity
  for (const p of ring) {
    const du = (p.x - cx) * ux + (p.z - cz) * uz
    const dv = (p.x - cx) * vx + (p.z - cz) * vz
    if (dv < minV) minV = dv
    if (dv > maxV) maxV = dv
    if (du < minU) minU = du
    if (du > maxU) maxU = du
  }
  const rise = Math.min(3.2, Math.max(1.2, (maxV - minV) * 0.32))
  const ridgeY = top + rise
  // Ridge endpoints inset slightly from the gable ends.
  const r0x = cx + ux * (minU + 0.3), r0z = cz + uz * (minU + 0.3)
  const r1x = cx + ux * (maxU - 0.3), r1z = cz + uz * (maxU - 0.3)
  const ridgePoint = (p: Pt): Pt => {
    const du = (p.x - cx) * ux + (p.z - cz) * uz
    const t = Math.max(minU + 0.3, Math.min(maxU - 0.3, du))
    return { x: cx + ux * t, z: cz + uz * t }
  }
  for (let i = 0; i < n; i++) {
    const a = ring[i], c = ring[(i + 1) % n]
    const ra = ridgePoint(a), rc = ridgePoint(c)
    const dx = c.x - a.x, dz = c.z - a.z, len = Math.hypot(dx, dz) || 1
    const nx = dz / len, nz = -dx / len
    builder.quad(
      a.x, top, a.z, ra.x, ridgeY, ra.z, rc.x, ridgeY, rc.z, c.x, top, c.z,
      color, 1, nx * 0.55, 0.83, nz * 0.55,
    )
  }
  // Gable triangles at both ridge ends (fan from centroid-ish ends).
  builder.tri(r0x, ridgeY, r0z, cx + vx * minV, top, cz + vz * minV, cx - vx * minV, top, cz - vz * minV, colorVariation(color, -0.06), 0.85, -ux, 0.3, -uz)
  builder.tri(r1x, ridgeY, r1z, cx - vx * maxV, top, cz - vz * maxV, cx + vx * maxV, top, cz + vz * maxV, colorVariation(color, -0.06), 0.85, ux, 0.3, uz)
}
