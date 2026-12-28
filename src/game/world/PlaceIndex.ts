import placesUrl from './places.bin?url'

/**
 * Named places inside Baghdad, straight from OpenStreetMap.
 *
 * `places.bin` packs every named OSM feature that tells you where you are:
 * squares, parks, campuses, hospitals, stadiums, the airport, markets, and the
 * neighbourhood / quarter / district polygons, plus point features for places
 * that only exist as a node (a library, a mosque, a viewpoint…).
 *
 * Layout (little-endian):
 *   'GTBP' | uint32 names | uint32 nameBytes | uint32 areas | uint32 points
 *   UTF-8 name blob (NUL separated)
 *   per area:  uint8 kind, uint16 name, uint16 rings,
 *              per ring: uint16 count, then int16 x, int16 z
 *   per point: uint8 kind, uint16 name, int16 x, int16 z, uint16 radius
 *
 * `kind` is a specificity rank: 1 = square, 2 = park, 3 = campus,
 * 4 = hospital, 5 = sports, 6 = airport, 7 = market, 8 = neighbourhood,
 * 9 = quarter, 10 = district, 11 = landuse, 12 = natural, 13 = village,
 * 14 = city. Smaller wins, then the smaller polygon wins.
 */

export interface PlaceArea {
  kind: number
  name: string
  area: number
  minX: number
  maxX: number
  minZ: number
  maxZ: number
  /** Label anchor: centroid of the largest ring. */
  x: number
  z: number
  rings: Float32Array[]
}

export interface PlacePoint {
  kind: number
  name: string
  x: number
  z: number
  r: number
}

function ringArea(ring: Float32Array): number {
  let s = 0
  const n = ring.length / 2
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    s += ring[i * 2] * ring[j * 2 + 1] - ring[j * 2] * ring[i * 2 + 1]
  }
  return Math.abs(s) * 0.5
}

function inRing(ring: Float32Array, x: number, z: number): boolean {
  let inside = false
  const n = ring.length / 2
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = ring[i * 2], zi = ring[i * 2 + 1]
    const xj = ring[j * 2], zj = ring[j * 2 + 1]
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside
  }
  return inside
}

export class PlaceIndex {
  readonly areas: PlaceArea[] = []
  readonly points: PlacePoint[] = []

  constructor(buf: ArrayBuffer) {
    const dv = new DataView(buf)
    if (buf.byteLength < 20 || dv.getUint32(0, true) !== 0x50425447) {
      throw new Error('places.bin: bad header')
    }
    const nameCount = dv.getUint32(4, true)
    const nameBytes = dv.getUint32(8, true)
    const areaCount = dv.getUint32(12, true)
    const pointCount = dv.getUint32(16, true)
    let o = 20
    const blob = new TextDecoder().decode(new Uint8Array(buf, o, nameBytes))
    const names = blob.split('\u0000')
    if (names.length > nameCount) names.length = nameCount
    o += nameBytes

    for (let i = 0; i < areaCount; i++) {
      const kind = dv.getUint8(o)
      const name = dv.getUint16(o + 1, true)
      const ringCount = dv.getUint16(o + 3, true)
      o += 5
      const rings: Float32Array[] = []
      let area = 0
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
      for (let r = 0; r < ringCount; r++) {
        const n = dv.getUint16(o, true)
        o += 2
        const ring = new Float32Array(n * 2)
        for (let k = 0; k < n; k++) {
          const x = dv.getInt16(o + k * 4, true)
          const z = dv.getInt16(o + k * 4 + 2, true)
          ring[k * 2] = x
          ring[k * 2 + 1] = z
          if (x < minX) minX = x
          if (x > maxX) maxX = x
          if (z < minZ) minZ = z
          if (z > maxZ) maxZ = z
        }
        o += n * 4
        rings.push(ring)
        area += ringArea(ring)
      }
      // Label anchor: centroid of the biggest ring (map labels).
      let big = rings[0]
      let bigA = 0
      for (const r of rings) {
        const a = ringArea(r)
        if (a > bigA) { bigA = a; big = r }
      }
      let cx = 0, cz = 0
      const n = big.length / 2
      for (let k = 0; k < n; k++) { cx += big[k * 2]; cz += big[k * 2 + 1] }
      cx /= n; cz /= n
      this.areas.push({ kind, name: names[name] ?? '', area, minX, maxX, minZ, maxZ, x: cx, z: cz, rings })
    }

    for (let i = 0; i < pointCount; i++) {
      const kind = dv.getUint8(o)
      const name = dv.getUint16(o + 1, true)
      const x = dv.getInt16(o + 3, true)
      const z = dv.getInt16(o + 5, true)
      const r = dv.getUint16(o + 7, true)
      o += 9
      this.points.push({ kind, name: names[name] ?? '', x, z, r })
    }
  }

  /** Most specific area polygon containing the point, restricted to kinds <= maxKind. */
  areaAt(x: number, z: number, maxKind: number): string {
    let best: PlaceArea | null = null
    for (const a of this.areas) {
      if (a.kind > maxKind) continue
      if (x < a.minX || x > a.maxX || z < a.minZ || z > a.maxZ) continue
      let hit = false
      for (const ring of a.rings) if (inRing(ring, x, z)) { hit = true; break }
      if (!hit) continue
      if (!best || a.kind < best.kind || (a.kind === best.kind && a.area < best.area)) best = a
    }
    return best ? best.name : ''
  }

  /** Nearest point POI the body is standing inside, or ''. */
  pointAt(x: number, z: number, maxKind: number): string {
    let best: PlacePoint | null = null
    let bestScore = Infinity
    for (const p of this.points) {
      if (p.kind > maxKind) continue
      const d = Math.hypot(x - p.x, z - p.z)
      if (d > p.r) continue
      const score = p.kind * 1000 + (d / p.r) * 100
      if (score < bestScore) { bestScore = score; best = p }
    }
    return best ? best.name : ''
  }
}

let index: PlaceIndex | null = null

/** The loaded place index, or null before `loadPlaceIndex()` resolves. */
export function placeIndex(): PlaceIndex | null {
  return index
}

export async function loadPlaceIndex(): Promise<PlaceIndex | null> {
  if (index) return index
  try {
    const res = await fetch(placesUrl)
    index = new PlaceIndex(await res.arrayBuffer())
    return index
  } catch (err) {
    console.warn('[places] could not load the OSM place names', err)
    return null
  }
}
