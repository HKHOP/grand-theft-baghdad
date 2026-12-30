import * as THREE from 'three'
import { CONFIG } from '../config'
import { BRIDGES } from './bridges'
import { DISTRICTS, SPAWN, TAHRIR_SQUARE, districtLots } from './districts'
import { riverInfoAt } from './tigris'
import { LANDMARKS } from './landmarks'
import { BUILDING_PALETTES, colorVariation } from './palettes'
import { districtHasLocalGrid, mainRoadClearance, streetWidth } from './roads'
import { footprintBoxes } from './footprintColliders'
import { MeshBuilder, plainMat } from './geometry'
import { applyHeightFog } from './heightFog'
import { hash4 } from './random'
import type { Terrain } from './terrain'
import type { BoxCollider, DistrictDef, DistrictStyle } from './types'

export interface TreeSpot { x: number; y: number; z: number; scale: number; tint: number }

export interface ChunkFabric {
  buildings: MeshBuilder
  colliders: BoxCollider[]
  trees: TreeSpot[]
}

/** Oriented building footprint for 2D maps (data only — no Three.js objects). */
export interface MapFootprint {
  x: number; z: number
  /** Footprint width/depth in metres (local axes before `rot`). */
  w: number; d: number
  /** Rotation about Y (radians), same sense as the rendered box. */
  rot: number
  /** Building height above its ground (metres). */
  height: number
  color: number
}

export interface ChunkMapFeatures {
  footprints: MapFootprint[]
  trees: TreeSpot[]
}

/** Where the shared city-fabric generators write their output. */
interface FabricSink {
  builder: MeshBuilder | null
  colliders: BoxCollider[] | null
  footprints: MapFootprint[] | null
}

const CHUNK = CONFIG.world.chunkSize

const frac = (h: number, lo: number, hi: number) => lo + h * (hi - lo)

interface HouseSize { w: number; d: number; h: number }

/** Real-scale footprint / height for the district style. */
function pickHouse(style: DistrictStyle, lotMax: number, h2: number, h3: number, h4: number): HouseSize {
  switch (style) {
    case 'old':
      return { w: lotMax * frac(h2, 0.78, 0.97), d: lotMax * frac(h3, 0.74, 0.95), h: 6.5 + h4 * 7 + (h2 < 0.12 ? 3 : 0) }
    case 'dense':
      return { w: lotMax * frac(h2, 0.8, 0.98), d: lotMax * frac(h3, 0.76, 0.96), h: 8 + h4 * 11 + (h2 < 0.1 ? 5 : 0) }
    case 'midrise':
      return { w: lotMax * frac(h2, 0.8, 0.97), d: lotMax * frac(h3, 0.75, 0.95), h: 14 + h4 * 24 + (h2 < 0.12 ? 12 : 0) }
    case 'modern': {
      const tower = h3 < 0.46
      const h = tower ? 32 + h4 * 68 + (h2 < 0.18 ? 35 : 0) : 18 + h4 * 30
      return { w: lotMax * frac(h2, 0.74, 0.95), d: lotMax * frac(h4, 0.68, 0.92), h }
    }
    case 'civic':
      return { w: lotMax * frac(h2, 0.82, 0.97), d: lotMax * frac(h3, 0.7, 0.92), h: 12 + h4 * 18 }
    case 'villa':
      return { w: lotMax * frac(h2, 0.55, 0.8), d: lotMax * frac(h3, 0.55, 0.8), h: 5.5 + h4 * 3.5 }
    case 'bazaar':
      return { w: lotMax * frac(h2, 0.84, 0.98), d: lotMax * frac(h3, 0.78, 0.96), h: 7 + h4 * 8 }
    default:
      return { w: lotMax * 0.8, d: lotMax * 0.8, h: 6 }
  }
}

/** True when a footprint centred at (x,z) is clear of water, reserves and main roads. */
function lotFree(terrain: Terrain, d: DistrictDef, x: number, z: number, r: number): boolean {
  if (terrain.meshHeightAt(x, z) < 1.5) return false
  const ri = riverInfoAt(x, z)
  if (ri.dist < ri.half + 85) return false
  // Buildings stay on the same bank as their district centre.
  if (ri.side !== riverInfoAt(d.x, d.z).side) return false
  if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 70 + r) return false
  if (Math.hypot(x - TAHRIR_SQUARE.x, z - TAHRIR_SQUARE.z) < TAHRIR_SQUARE.clear + r) return false
  for (const l of LANDMARKS) {
    if (Math.hypot(x - l.x, z - l.z) < l.reserve + r * 0.82) return false
  }
  if (mainRoadClearance(x, z) < r + 4) return false
  for (const b of BRIDGES) {
    if (x > b.westX - 50 && x < b.eastX + 50 && Math.abs(z - b.z) < b.width / 2 + r + 8) return false
  }
  return true
}

/** Emit one building mesh box + AABB collider + rooftop details. */
function emitBuilding(
  sink: FabricSink, pal: readonly number[],
  x: number, z: number, ground: number, rot: number,
  size: HouseSize, h2: number, h3: number,
) {
  const color = colorVariation(pal[Math.floor(h2 * pal.length) % pal.length], (h3 - 0.5) * 0.14)
  const top = ground + size.h
  const cos = Math.cos(rot), sin = Math.sin(rot)
  const builder = sink.builder
  if (builder) {
    // Bury the base so gentle slopes never open a gap under a wall.
    builder.box(x, ground - 1.5, z, size.w, size.h + 1.5, size.d, color, {
      rotY: rot, topColor: colorVariation(color, 0.08),
    })
    // Rooftop stair-head / water tank (visual only).
    if (h3 < 0.58) {
      const rw = Math.min(size.w * 0.28, 3.2 + size.h * 0.12)
      const rd = Math.min(size.d * 0.28, 3.0 + size.h * 0.1)
      const rh = 1.5 + (size.h > 28 ? 3.2 : 1.6) * h2
      const lx = (h2 - 0.5) * (size.w - rw - 1.5), lz = (h3 - 0.3) * (size.d - rd - 1.5)
      const ox = lx * cos - lz * sin, oz = lx * sin + lz * cos
      builder.box(x + ox, top, z + oz, rw, rh, rd, colorVariation(color, -0.08), {
        rotY: rot, topColor: colorVariation(color, 0.18),
      })
    }
    // Tall towers get a stepped crown so the skyline reads at real scale.
    if (size.h > 46) {
      const tierH = size.h * (0.16 + h2 * 0.12)
      const tw = size.w * 0.68, td = size.d * 0.68
      builder.box(x, top, z, tw, tierH, td, colorVariation(color, 0.05), { rotY: rot, topColor: colorVariation(color, 0.12) })
      builder.box(x, top + tierH, z, tw * 0.5, tierH * 0.65, td * 0.5, colorVariation(color, 0.1), { rotY: rot })
    }
  }
  if (sink.colliders) {
    // Staircase colliders hugging the rotated footprint (see
    // footprintColliders.ts) instead of one offset AABB around it.
    const corners: Array<[number, number]> = []
    for (const [lx, lz] of [[-size.w / 2, -size.d / 2], [size.w / 2, -size.d / 2], [size.w / 2, size.d / 2], [-size.w / 2, size.d / 2]] as const) {
      corners.push([x + lx * cos - lz * sin, z + lx * sin + lz * cos])
    }
    for (const fb of footprintBoxes(corners)) {
      sink.colliders.push({
        minX: fb.minX, maxX: fb.maxX, minZ: fb.minZ, maxZ: fb.maxZ,
        height: top, base: ground - 1.5, kind: 'building', color,
      })
    }
  }
  if (sink.footprints) {
    sink.footprints.push({ x, z, w: size.w, d: size.d, rot, height: size.h, color })
  }
}

/** Explicit street wall framing Tahrir Square (east and south of the plaza). */
function tahrirRing(sink: FabricSink, terrain: Terrain, cx: number, cz: number, seed: number) {
  const pal = BUILDING_PALETTES.civic
  type Row = { x: number; z: number; w: number; d: number; h: number }
  const rows: Row[] = []
  // East + west frontages face the plaza across a ~110 m open square.
  for (const z of [-50, -8, 34, 76, 118]) {
    rows.push({ x: 126, z, w: 34, d: 36, h: 46 })
    rows.push({ x: -118, z, w: 34, d: 36, h: 38 })
  }
  // North + south frontages.
  for (const x of [-80, -38, 4, 46, 88]) {
    rows.push({ x, z: -96, w: 36, d: 34, h: 40 })
    rows.push({ x, z: 176, w: 38, d: 34, h: 34 })
  }
  // Corner towers.
  rows.push({ x: -118, z: -96, w: 36, d: 36, h: 52 })
  rows.push({ x: 126, z: -96, w: 36, d: 36, h: 64 })
  rows.push({ x: -118, z: 176, w: 36, d: 36, h: 42 })
  rows.push({ x: 126, z: 176, w: 38, d: 38, h: 72 })
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    if (Math.floor(r.x / CHUNK) !== cx || Math.floor(r.z / CHUNK) !== cz) continue
    const h1 = hash4(i, 41, 7, seed)
    const ground = terrain.meshHeightAt(r.x, r.z)
    const ground2 = terrain.meshHeightAt(r.x + r.w / 2, r.z + r.d / 2)
    if (ground < 1.5 || ground2 < 1.5) continue
    if (mainRoadClearance(r.x, r.z) < Math.hypot(r.w, r.d) * 0.5 + 3) continue
    emitBuilding(sink, pal, r.x, r.z, ground, 0,
      { w: r.w, d: r.d, h: r.h * (0.82 + h1 * 0.36) }, h1, hash4(i, 43, 7, seed))
  }
}

/** One chunk's buildings from every district grid that overlaps it. */
function gridBuildings(sink: FabricSink, terrain: Terrain, cx: number, cz: number, seed: number) {
  const minX = cx * CHUNK, maxX = minX + CHUNK
  const minZ = cz * CHUNK, maxZ = minZ + CHUNK
  for (let di = 0; di < DISTRICTS.length; di++) {
    const d = DISTRICTS[di]
    if (d.id === 'tahrir' || d.style === 'park' || d.style === 'airport') continue
    if (!districtHasLocalGrid(d)) continue
    const R = d.radius * 0.94
    const nx = Math.max(minX, Math.min(d.x, maxX)), nz = Math.max(minZ, Math.min(d.z, maxZ))
    if (Math.hypot(nx - d.x, nz - d.z) > R + d.block) continue
    const pal = BUILDING_PALETTES[d.style] ?? BUILDING_PALETTES.old
    const L = districtLots(d)
    const block = d.block
    const gap = d.style === 'villa' ? 4.0 : d.style === 'modern' || d.style === 'civic' || d.style === 'midrise' ? 3.0 : 1.5
    const usable = Math.max(8, block - streetWidth(d.style) - 6)
    const lotSize = usable / L
    const lotMax = Math.max(4, lotSize - gap)
    const placeChance = 0.32 + d.density * 0.66
    const cos = Math.cos(d.angle), sin = Math.sin(d.angle)
    // Chunk corners in district-local (u,v) coordinates, expanded by a block.
    let uMin = Infinity, uMax = -Infinity, vMin = Infinity, vMax = -Infinity
    for (const [x, z] of [[minX, minZ], [maxX, minZ], [maxX, maxZ], [minX, maxZ]] as const) {
      const dx = x - d.x, dz = z - d.z
      const u = dx * cos + dz * sin, v = -dx * sin + dz * cos
      if (u < uMin) uMin = u
      if (u > uMax) uMax = u
      if (v < vMin) vMin = v
      if (v > vMax) vMax = v
    }
    const k0 = Math.floor((uMin - block) / block), k1 = Math.ceil((uMax + block) / block)
    const m0 = Math.floor((vMin - block) / block), m1 = Math.ceil((vMax + block) / block)
    for (let m = m0; m <= m1; m++) {
      for (let k = k0; k <= k1; k++) {
        // Cell centre quick reject.
        const ucC = (k + 0.5) * block, vcC = (m + 0.5) * block
        const cxc = d.x + ucC * cos - vcC * sin, czc = d.z + ucC * sin + vcC * cos
        if (Math.hypot(cxc - d.x, czc - d.z) - block * 0.72 > R) continue
        for (let j = 0; j < L; j++) {
          for (let i = 0; i < L; i++) {
            const a = k * L + i + 16384, b = m * L + j + 16384
            if (hash4(a, b, di * 7 + 1, seed) > placeChance) continue
            const h2 = hash4(a, b, di * 7 + 2, seed)
            const h3 = hash4(a, b, di * 7 + 3, seed)
            const h4 = hash4(a, b, di * 7 + 4, seed)
            // Lot centre in world space (jittered slightly inside the lot).
            const ju = ((i + 0.5) / L - 0.5) * usable + (h2 - 0.5) * lotSize * 0.08
            const jv = ((j + 0.5) / L - 0.5) * usable + (h3 - 0.5) * lotSize * 0.08
            const u = k * block + block / 2 + ju
            const v = m * block + block / 2 + jv
            const px = d.x + u * cos - v * sin
            const pz = d.z + u * sin + v * cos
            // Each building belongs to the chunk containing its centre.
            if (Math.floor(px / CHUNK) !== cx || Math.floor(pz / CHUNK) !== cz) continue
            if (Math.hypot(px - d.x, pz - d.z) > R) continue
            const size = pickHouse(d.style, lotMax, h2, h3, h4)
            const r = Math.hypot(size.w, size.d) * 0.5
            if (!lotFree(terrain, d, px, pz, r)) continue
            const ground = terrain.meshHeightAt(px, pz)
            emitBuilding(sink, pal, px, pz, ground, d.angle, size, h2, hash4(a, b, di * 7 + 5, seed))
          }
        }
      }
    }
  }
}

const TREE_SEED = 0x7713e5

/** Trees inside a chunk: park groves, villa gardens and street trees. */
function chunkTrees(terrain: Terrain, cx: number, cz: number, seed: number): TreeSpot[] {
  const trees: TreeSpot[] = []
  const minX = cx * CHUNK, maxX = minX + CHUNK
  const minZ = cz * CHUNK, maxZ = minZ + CHUNK
  const inside = (x: number, z: number) => x >= minX && x < maxX && z >= minZ && z < maxZ
  const treeFree = (x: number, z: number, pad: number) => {
    if (terrain.meshHeightAt(x, z) < 1.5) return false
    const ri = riverInfoAt(x, z)
    if (ri.dist < ri.half + 55) return false
    if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 38) return false
    for (const l of LANDMARKS) if (Math.hypot(x - l.x, z - l.z) < l.reserve + pad) return false
    if (mainRoadClearance(x, z) < pad) return false
    return true
  }
  const add = (x: number, z: number, scale: number, tint: number) => {
    if (trees.length >= 110) return
    if (!inside(x, z)) return
    trees.push({ x, y: terrain.meshHeightAt(x, z), z, scale, tint })
  }

  for (let di = 0; di < DISTRICTS.length; di++) {
    const d = DISTRICTS[di]
    if (d.style === 'park') {
      // Groves on a 26 m grid in park-local axes.
      const R = d.radius * 0.97
      if (Math.hypot(Math.max(minX, Math.min(d.x, maxX)) - d.x, Math.max(minZ, Math.min(d.z, maxZ)) - d.z) > R + 30) continue
      const step = 26
      const cos = Math.cos(d.angle), sin = Math.sin(d.angle)
      let gi0 = Infinity, gi1 = -Infinity, gj0 = Infinity, gj1 = -Infinity
      for (const [x, z] of [[minX, minZ], [maxX, minZ], [maxX, maxZ], [minX, maxZ]] as const) {
        const dx = x - d.x, dz = z - d.z
        const u = dx * cos + dz * sin, v = -dx * sin + dz * cos
        gi0 = Math.min(gi0, Math.floor(u / step) - 1); gi1 = Math.max(gi1, Math.ceil(u / step) + 1)
        gj0 = Math.min(gj0, Math.floor(v / step) - 1); gj1 = Math.max(gj1, Math.ceil(v / step) + 1)
      }
      const pathStep = d.block * 1.7
      for (let gj = gj0; gj <= gj1; gj++) {
        for (let gi = gi0; gi <= gi1; gi++) {
          if (hash4(gi + 9000, gj + 9000, 31, seed) > 0.5) continue
          const u = (gi + 0.5) * step, v = (gj + 0.5) * step
          if (Math.hypot(u, v) > R) continue
          // Keep clear of the park's path grid.
          const du = Math.abs(((u % pathStep) + pathStep) % pathStep - pathStep / 2)
          const dv = Math.abs(((v % pathStep) + pathStep) % pathStep - pathStep / 2)
          if (pathStep / 2 - du < 7 || pathStep / 2 - dv < 7) continue
          const x = d.x + u * cos - v * sin, z = d.z + u * sin + v * cos
          if (!inside(x, z) || !treeFree(x, z, 6)) continue
          add(x, z, 1.05 + hash4(gi, gj, 32, seed) * 0.65, hash4(gi, gj, 33, seed))
        }
      }
      continue
    }
    if (!districtHasLocalGrid(d)) continue
    const R = d.radius * 0.95
    if (Math.hypot(Math.max(minX, Math.min(d.x, maxX)) - d.x, Math.max(minZ, Math.min(d.z, maxZ)) - d.z) > R + 30) continue
    const style = d.style
    const streetProb = style === 'villa' ? 0.45 : style === 'civic' ? 0.4 : style === 'modern' ? 0.32 : style === 'midrise' ? 0.25 : style === 'old' ? 0.12 : 0.07
    const w = streetWidth(style)
    const step = d.block
    const cos = Math.cos(d.angle), sin = Math.sin(d.angle)
    let uMin = Infinity, uMax = -Infinity, vMin = Infinity, vMax = -Infinity
    for (const [x, z] of [[minX, minZ], [maxX, minZ], [maxX, maxZ], [minX, maxZ]] as const) {
      const dx = x - d.x, dz = z - d.z
      const u = dx * cos + dz * sin, v = -dx * sin + dz * cos
      uMin = Math.min(uMin, u); uMax = Math.max(uMax, u); vMin = Math.min(vMin, v); vMax = Math.max(vMax, v)
    }
    // Street trees along the local grid lines.
    for (const axis of [0, 1] as const) {
      const lo = axis === 0 ? vMin : uMin, hi = axis === 0 ? vMax : uMax
      const k0 = Math.ceil((lo - step) / step), k1 = Math.floor((hi + step) / step)
      for (let k = k0; k <= k1; k++) {
        const off = k * step
        const lx = axis === 1 ? off : 0, lv = axis === 0 ? off : 0
        const wx = d.x + lx * cos - lv * sin, wz = d.z + lx * sin + lv * cos
        const dx = axis === 0 ? cos : -sin, dz = axis === 0 ? sin : cos
        // Parameter interval of the line that overlaps this chunk.
        let tMin = Infinity, tMax = -Infinity
        for (const [qx, qz] of [[minX, minZ], [maxX, minZ], [maxX, maxZ], [minX, maxZ]] as const) {
          const t = (qx - wx) * dx + (qz - wz) * dz
          if (t < tMin) tMin = t
          if (t > tMax) tMax = t
        }
        const s0 = Math.floor(tMin / 26), s1 = Math.ceil(tMax / 26)
        for (let si = s0; si <= s1; si++) {
          const t = si * 26
          const x = wx + dx * t, z = wz + dz * t
          if (!inside(x, z)) continue
          if (Math.hypot(x - d.x, z - d.z) > R) continue
          const h = hash4(k + (axis ? 5000 : 0), si, di * 11 + 5, seed)
          if (h > streetProb) continue
          const side = hash4(k, si, di * 11 + 6, seed) < 0.5 ? -1 : 1
          const px = -dz, pz = dx
          const tx = x + px * side * (w / 2 + 2.7), tz = z + pz * side * (w / 2 + 2.7)
          if (!inside(tx, tz) || Math.hypot(tx - d.x, tz - d.z) > R) continue
          if (!treeFree(tx, tz, 3.5)) continue
          add(tx, tz, 0.85 + hash4(k, si, di * 11 + 7, seed) * 0.5, hash4(k, si, di * 11 + 8, seed))
        }
      }
    }
    // Villa gardens: one shade tree on many lots.
    if (style === 'villa') {
      const L = districtLots(d)
      const usable = Math.max(8, step - w - 6)
      const lotSize = usable / L
      const k0 = Math.floor((uMin - step) / step), k1 = Math.ceil((uMax + step) / step)
      const m0 = Math.floor((vMin - step) / step), m1 = Math.ceil((vMax + step) / step)
      for (let m = m0; m <= m1; m++) {
        for (let k = k0; k <= k1; k++) {
          for (let j = 0; j < L; j++) {
            for (let i = 0; i < L; i++) {
              const a = k * L + i + 24576, b = m * L + j + 24576
              if (hash4(a, b, di * 13 + 3, seed) > 0.4) continue
              const u = k * step + step / 2 + ((i + 0.5) / L - 0.5) * usable + (hash4(a, b, 4, seed) - 0.5) * lotSize * 0.55
              const v = m * step + step / 2 + ((j + 0.5) / L - 0.5) * usable + (hash4(a, b, 5, seed) - 0.5) * lotSize * 0.55
              const x = d.x + u * cos - v * sin, z = d.z + u * sin + v * cos
              if (!inside(x, z) || Math.hypot(x - d.x, z - d.z) > R) continue
              if (!treeFree(x, z, 4)) continue
              add(x, z, 0.9 + hash4(a, b, 6, seed) * 0.55, hash4(a, b, 7, seed))
            }
          }
        }
      }
    }
  }
  return trees
}

/** Deterministic per-chunk city fabric: buildings, colliders and trees. */
export function buildChunkFabric(terrain: Terrain, cx: number, cz: number, seed: number): ChunkFabric {
  const fabric: ChunkFabric = { buildings: new MeshBuilder(), colliders: [], trees: [] }
  const sink: FabricSink = { builder: fabric.buildings, colliders: fabric.colliders, footprints: null }
  tahrirRing(sink, terrain, cx, cz, seed)
  gridBuildings(sink, terrain, cx, cz, seed)
  const trees = chunkTrees(terrain, cx, cz, seed ^ TREE_SEED)
  fabric.trees = trees
  for (const t of trees) {
    fabric.colliders.push({
      minX: t.x - 0.42, maxX: t.x + 0.42, minZ: t.z - 0.42, maxZ: t.z + 0.42,
      height: t.y + 4.0 * t.scale, base: t.y - 0.4, kind: 'tree', color: 0x4f7a3a,
    })
  }
  return fabric
}

/**
 * Data-only city fabric for the pause map: the exact same building footprints
 * and trees the world builder emits, without creating Three.js meshes.
 */
export function buildChunkMapFeatures(terrain: Terrain, cx: number, cz: number, seed: number): ChunkMapFeatures {
  const sink: FabricSink = { builder: null, colliders: null, footprints: [] }
  tahrirRing(sink, terrain, cx, cz, seed)
  gridBuildings(sink, terrain, cx, cz, seed)
  return {
    footprints: sink.footprints ?? [],
    trees: chunkTrees(terrain, cx, cz, seed ^ TREE_SEED),
  }
}

let trunkGeo: THREE.CylinderGeometry | null = null
let crownGeo: THREE.IcosahedronGeometry | null = null
let trunkMat: THREE.MeshStandardMaterial | null = null
let crownMat: THREE.MeshStandardMaterial | null = null

/** Instanced tree meshes for one chunk (shared geometry/materials across chunks). */
export function buildTreeMeshes(trees: readonly TreeSpot[]): THREE.Object3D[] {
  if (!trees.length) return []
  if (!trunkGeo) {
    trunkGeo = new THREE.CylinderGeometry(0.2, 0.3, 3.8, 6)
    trunkGeo.translate(0, 1.9, 0)
    crownGeo = new THREE.IcosahedronGeometry(2.6, 0)
    trunkMat = plainMat(0x6b4a2f, { rough: 1 })
    crownMat = applyHeightFog(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }))
  }
  const trunks = new THREE.InstancedMesh(trunkGeo!, trunkMat!, trees.length)
  const crowns = new THREE.InstancedMesh(crownGeo!, crownMat!, trees.length)
  trunks.castShadow = crowns.castShadow = true
  trunks.receiveShadow = crowns.receiveShadow = true
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3()
  const col = new THREE.Color(), up = new THREE.Vector3(0, 1, 0)
  for (let i = 0; i < trees.length; i++) {
    const t = trees[i]
    q.setFromAxisAngle(up, t.tint * Math.PI * 2)
    p.set(t.x, t.y - 0.2, t.z); s.set(t.scale, t.scale, t.scale)
    m.compose(p, q, s); trunks.setMatrixAt(i, m)
    p.set(t.x, t.y + 5.7 * t.scale, t.z)
    s.set(t.scale, t.scale * 0.88, t.scale)
    m.compose(p, q, s); crowns.setMatrixAt(i, m)
    const dry = t.tint < 0.25 ? 0.4 : 0
    col.setRGB(0.24 + dry * 0.25, 0.44 + dry * 0.16, 0.2 + dry * 0.06)
    crowns.setColorAt(i, col)
  }
  trunks.instanceMatrix.needsUpdate = true
  crowns.instanceMatrix.needsUpdate = true
  if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true
  trunks.name = 'tree-trunks'; crowns.name = 'tree-crowns'
  trunks.matrixAutoUpdate = false; crowns.matrixAutoUpdate = false
  return [trunks, crowns]
}
