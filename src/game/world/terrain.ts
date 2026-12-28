import { CONFIG } from '../config'
import { DISTRICTS, LAND_LEVEL, RIVER_HALF, tigrisX } from './districts'
import { ELEV_REF_M, elevationAt } from './baghdadElevation'
import { borderDistance, insideBaghdad } from './baghdad'
import { fbm2, lerp, smoothstep } from './random'

/**
 * Deterministic real-scale terrain for Baghdad (39 km × 39 km, 1 unit = 1 m).
 *
 * The ground is a floodplain sheet at ~4.7 m above the Tigris water plane,
 * not an island: land fills the whole playable world and the river is carved
 * through it. Heights are evaluated analytically on a global 8 m grid that is
 * aligned to the world origin (node (ix,iz) sits at x = ix*8, z = iz*8), so
 * every streamed chunk mesh, every road ribbon and the character physics
 * sample the exact same vertices and triangle diagonal.
 */
/** How far (m) the ground drops below the water plane outside the city border. */
const SKIRT_DEPTH = 9

export class Terrain {
  readonly half: number
  readonly cells: number
  readonly step: number
  readonly n: number
  private cache = new Map<number, number>()

  constructor(readonly seed: number, size: number, step: number) {
    this.step = step
    this.cells = Math.floor(size / 2 / step) // node indices -cells .. +cells
    this.n = this.cells * 2 + 1
    this.half = this.cells * step
  }

  private rawHeight(x: number, z: number): number {
    // The land IS Baghdad: inside the real municipal outline we build the
    // floodplain, outside it the ground falls away under the water plane so
    // the city's shape is the map's coastline.
    if (!insideBaghdad(x, z)) {
      const d = borderDistance(x, z)
      if (d > 26) return -SKIRT_DEPTH
      return -SKIRT_DEPTH * smoothstep(0, 26, d)
    }

    const seed = this.seed
    // REAL elevation: SRTM ground heights of Baghdad (see baghdadElevation.ts),
    // re-based so that the median ground sits at LAND_LEVEL above the water
    // plane. Every hill, levee and dip on the map is the real one.
    let h = (elevationAt(x, z) - ELEV_REF_M) + LAND_LEVEL
    // Sub-DEM micro-relief (the grid is ~140 m, the terrain mesh 8 m), kept
    // tiny so it reads as ground texture and never as invented hills.
    h += (fbm2(x * 0.004 - 8, z * 0.004 + 4.4, seed + 17, 2) - 0.5) * 0.3

    // Tigris channel carved last so it always cuts cleanly through everything.
    const dz = Math.abs(x - tigrisX(z))
    if (dz < RIVER_HALF + 75) {
      const river = smoothstep(RIVER_HALF + 75, RIVER_HALF - 35, dz)
      h = lerp(h, -4.8, river)
    }
    return h
  }

  /** Height of grid node (ix, iz) (world x = ix*step, z = iz*step), cached. */
  nodeHeight(ix: number, iz: number): number {
    if (ix < -this.cells || ix > this.cells || iz < -this.cells || iz > this.cells) return -4.8
    const key = (ix + 4096) * 8192 + (iz + 4096)
    const hit = this.cache.get(key)
    if (hit !== undefined) return hit
    const h = this.rawHeight(ix * this.step, iz * this.step)
    // Keep the cache bounded while exploring: heights are deterministic, so
    // evicting everything is always safe.
    if (this.cache.size > 600000) this.cache.clear()
    this.cache.set(key, h)
    return h
  }

  /** Bilinear terrain height at world (x,z). */
  heightAt(x: number, z: number): number {
    const fx = x / this.step, fz = z / this.step
    const ix = Math.floor(fx), iz = Math.floor(fz)
    const tx = fx - ix, tz = fz - iz
    const a = this.nodeHeight(ix, iz), b = this.nodeHeight(ix, iz + 1)
    const c = this.nodeHeight(ix + 1, iz), d = this.nodeHeight(ix + 1, iz + 1)
    return lerp(lerp(a, c, tx), lerp(b, d, tx), tz)
  }

  /**
   * Height on the RENDERED terrain triangles (diagonal b–d: a=(i,j),
   * b=(i,j+1), d=(i+1,j), e=(i+1,j+1)). Physics, roads and buildings stand
   * on this surface; chunk meshes use the exact same triangle split.
   */
  meshHeightAt(x: number, z: number): number {
    const fx = x / this.step, fz = z / this.step
    const ix = Math.floor(fx), iz = Math.floor(fz)
    const tx = fx - ix, tz = fz - iz
    const a = this.nodeHeight(ix, iz), b = this.nodeHeight(ix, iz + 1)
    const d = this.nodeHeight(ix + 1, iz), e = this.nodeHeight(ix + 1, iz + 1)
    if (tx + tz <= 1) return a + (d - a) * tx + (b - a) * tz
    return e + (b - e) * (1 - tx) + (d - e) * (1 - tz)
  }

  /** Terrain gradient (dh/dx, dh/dz) in metres per metre. */
  slopeAt(x: number, z: number): [number, number] {
    const e = this.step * 0.5
    return [
      (this.meshHeightAt(x + e, z) - this.meshHeightAt(x - e, z)) / (2 * e),
      (this.meshHeightAt(x, z + e) - this.meshHeightAt(x, z - e)) / (2 * e),
    ]
  }

  /** 0..1 urban-pad mask (how much a point sits on a flattened district). */
  padMaskAt(x: number, z: number): number {
    let m = 0
    for (const d of DISTRICTS) {
      const dx = x - d.x, dz = z - d.z
      if (Math.abs(dx) > d.radius + 10 || Math.abs(dz) > d.radius + 10) continue
      const v = smoothstep(d.radius + 10, d.radius - 10, Math.hypot(dx, dz))
      if (v > m) m = v
    }
    return m
  }
}

let cached: Terrain | null = null
/** Shared analytic terrain for the configured seed/size. */
export function getTerrain(): Terrain {
  if (!cached) {
    cached = new Terrain(CONFIG.world.seed, CONFIG.world.size, CONFIG.world.terrainStep)
  }
  return cached
}

/** True when the point is inside the playable land/water map bounds. */
export function insideBounds(x: number, z: number, margin = 0): boolean {
  const b = CONFIG.world.bound - margin
  return Math.abs(x) <= b && Math.abs(z) <= b
}

/** Solid ground, with the wading floor for deep water. */
export function groundAt(terrain: Terrain, x: number, z: number): number {
  return Math.max(terrain.meshHeightAt(x, z), -CONFIG.world.wadeDepth)
}

/** Human-readable location for HUD / pause map. */
export function placeNameAt(terrain: Terrain, x: number, z: number): string {
  const rx = tigrisX(z)
  const dr = Math.abs(x - rx)
  const h = terrain.heightAt(x, z)
  if (h < 0.35 && dr < RIVER_HALF + 40) return 'Tigris River'
  let best = ''
  let bestScore = Infinity
  for (const d of DISTRICTS) {
    const dist = Math.hypot(x - d.x, z - d.z)
    if (dist <= d.radius) {
      const score = dist / d.radius
      if (score < bestScore) { bestScore = score; best = d.name }
    }
  }
  if (best) return best
  if (h < 0.15) return 'Tigris River'
  return 'Baghdad Outskirts'
}
