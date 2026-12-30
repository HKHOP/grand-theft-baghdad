import { ELEV_REF_M, elevationAt } from './baghdadElevation'
import { insideBaghdad } from './baghdad'
import { LAND_LEVEL } from './districts'
import { riverInfoAt } from './tigris'
import { lerp, smoothstep } from './random'

/**
 * Cheap world sampler for the 2D maps (pause map, radar).
 *
 * The terrain mesh path (`Terrain.meshHeightAt`) fills an 8 m node cache and
 * costs microseconds per call — far too slow to evaluate per map pixel. The
 * map only needs "is this water, and how high is the land", so it reads the
 * 140 m SRTM grid plus the Tigris carve directly: ~0.3 µs per sample.
 */
const SKIRT_DEPTH = 9

export function mapHeightAt(x: number, z: number): number {
  if (!insideBaghdad(x, z)) return -SKIRT_DEPTH
  let h = elevationAt(x, z) - ELEV_REF_M + LAND_LEVEL
  const ri = riverInfoAt(x, z)
  if (ri.dist < ri.half + 75) h = lerp(h, -4.8, smoothstep(ri.half + 75, ri.half - 35, ri.dist))
  return h
}
