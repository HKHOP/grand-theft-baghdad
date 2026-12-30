import buildingsUrl from './buildings.bin?url'

/**
 * Baghdad's real building footprints, loaded from OpenStreetMap.
 *
 * `buildings.bin` holds every `building=*` way/relation inside the city
 * boundary (42 043 mapped footprints), packed as int16 world metres by
 * scripts/gen-baghdad-osm.mjs, PLUS procedural infill along the real roads
 * in the areas OSM hasn't mapped (kind flag 32, scripts/gen-fill-buildings.mjs)
 * — together ~355k buildings:
 *
 *   'GTBB' | uint32 buildings | uint32 points
 *   per building: uint8 kind, uint16 heightDm, uint16 pointCount
 *   then every point as int16 x, int16 z
 *
 * `kind` is the render class (see osmBuildings.ts): 0 house/generic,
 * 1 shop/retail, 2 apartments, 3 civic, 4 industrial, 5 low/open,
 * 6 office — plus 16 when OSM tags the roof as gabled. Height is real
 * (`height` / `building:levels`) where OSM maps it, else estimated by type
 * and footprint area at generation time.
 *
 * The set is streamed like the road network: chunks ask for the buildings
 * whose bounding box overlaps them.
 */

/** Render classes stored in the bin (low nibble); 16 = gabled roof. */
export const BUILDING_KINDS = ['house', 'shop', 'apartments', 'civic', 'industrial', 'low', 'office'] as const

export interface BuildingRecord {
  kind: number
  height: number
  /** First point index in the flat point array. */
  start: number
  count: number
  minX: number; maxX: number; minZ: number; maxZ: number
  /** Centroid of the footprint vertices (chunk assignment + placement). */
  cx: number; cz: number
}

const CHUNK = 256

export class BuildingNetwork {
  readonly buildings: BuildingRecord[] = []
  private px: Int16Array
  private pz: Int16Array
  /** Centroid buckets by 256 m chunk (streaming) and 512 m cell (rect queries). */
  private chunkBuckets = new Map<number, number[]>()
  private cellBuckets = new Map<number, number[]>()

  constructor(buf: ArrayBuffer) {
    const head = new DataView(buf)
    if (buf.byteLength < 12 || head.getUint32(0, true) !== 0x42425447) {
      throw new Error('buildings.bin: bad header')
    }
    const n = head.getUint32(4, true)
    const nPts = head.getUint32(8, true)
    let o = 12
    const meta: Array<[number, number, number]> = []
    for (let i = 0; i < n; i++) {
      meta.push([head.getUint8(o), head.getUint16(o + 1, true) / 10, head.getUint16(o + 3, true)])
      o += 5
    }
    this.px = new Int16Array(nPts)
    this.pz = new Int16Array(nPts)
    for (let i = 0; i < nPts; i++) {
      this.px[i] = head.getInt16(o + i * 4, true)
      this.pz[i] = head.getInt16(o + i * 4 + 2, true)
    }
    let p = 0
    for (const [kind, height, count] of meta) {
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
      let sx = 0, sz = 0
      for (let i = p; i < p + count; i++) {
        const x = this.px[i], z = this.pz[i]
        sx += x; sz += z
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (z < minZ) minZ = z
        if (z > maxZ) maxZ = z
      }
      this.buildings.push({
        kind, height, start: p, count, minX, maxX, minZ, maxZ,
        cx: count > 0 ? sx / count : 0, cz: count > 0 ? sz / count : 0,
      })
      p += count
    }
    // Bucket by centroid once at load: with the procedural fill included the
    // set is ~355k buildings, and a linear scan per streamed chunk (or per
    // map frame) would add up fast. Rect queries expand by one 512 m cell
    // margin so buildings whose bbox reaches into the rect still match.
    for (let i = 0; i < this.buildings.length; i++) {
      const b = this.buildings[i]
      const ck = (Math.floor(b.cx / CHUNK) + 512) * 2048 + (Math.floor(b.cz / CHUNK) + 512)
      let cl = this.chunkBuckets.get(ck)
      if (!cl) { cl = []; this.chunkBuckets.set(ck, cl) }
      cl.push(i)
      const gk = (Math.floor(b.cx / 512) + 512) * 2048 + (Math.floor(b.cz / 512) + 512)
      let gl = this.cellBuckets.get(gk)
      if (!gl) { gl = []; this.cellBuckets.set(gk, gl) }
      gl.push(i)
    }
  }

  /** Building indices whose bounding box overlaps a rect (map queries). */
  buildingsInRect(minX: number, maxX: number, minZ: number, maxZ: number): number[] {
    const out: number[] = []
    const gx0 = Math.floor((minX - 512) / 512), gx1 = Math.floor((maxX + 512) / 512)
    const gz0 = Math.floor((minZ - 512) / 512), gz1 = Math.floor((maxZ + 512) / 512)
    for (let gx = gx0; gx <= gx1; gx++) {
      for (let gz = gz0; gz <= gz1; gz++) {
        const list = this.cellBuckets.get((gx + 512) * 2048 + (gz + 512))
        if (!list) continue
        for (const i of list) {
          const b = this.buildings[i]
          if (b.maxX < minX || b.minX > maxX || b.maxZ < minZ || b.minZ > maxZ) continue
          out.push(i)
        }
      }
    }
    return out
  }

  /** Building indices belonging to a chunk (by centroid). */
  buildingsInChunk(cx: number, cz: number): number[] {
    return this.chunkBuckets.get((cx + 512) * 2048 + (cz + 512)) ?? []
  }

  /** Point accessors for the mesh builder / maps. */
  x(i: number): number { return this.px[i] }
  z(i: number): number { return this.pz[i] }
}

let network: BuildingNetwork | null = null

/** The loaded building set, or null before `loadBuildingNetwork()` resolves. */
export function buildingNetwork(): BuildingNetwork | null {
  return network
}

export async function loadBuildingNetwork(): Promise<BuildingNetwork | null> {
  if (network) return network
  try {
    const res = await fetch(buildingsUrl)
    const buf = await res.arrayBuffer()
    network = new BuildingNetwork(buf)
    return network
  } catch (err) {
    console.warn('[buildings] could not load the OSM building footprints', err)
    return null
  }
}
