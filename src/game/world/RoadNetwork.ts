import roadsUrl from './roads.bin?url'
import { riverInfoAt } from './tigris'

/**
 * Baghdad's real road network, loaded from OpenStreetMap.
 *
 * `roads.bin` holds every highway way inside the city boundary (classes
 * motorway…living_street plus their links), simplified to 3–4 m and packed as
 * int16 world metres:
 *
 *   'GTBR' | uint32 roads | uint32 points
 *   per road:  uint8 class, uint8 width(m), uint16 pointCount
 *   then every point as int16 x, int16 z
 *
 * The network is streamed: chunks ask for the roads whose bounding box
 * overlaps them, and a point query answers "is there asphalt here, and how
 * high is it" for the physics floor.
 */

export const ROAD_CLASS_NAMES = [
  'motorway', 'trunk', 'primary', 'secondary', 'tertiary',
  'residential', 'unclassified', 'living_street',
  'motorway_link', 'trunk_link', 'primary_link', 'secondary_link', 'tertiary_link',
] as const

export interface RoadStyle {
  /** Asphalt colour (hex). */
  color: number
  /** Extra lift above the terrain so crossing ribbons never share a plane. */
  lift: number
  /** Polyline sampling step for the ribbon (m) — fine on big roads, coarse on lanes. */
  step: number
  /** Dashed centre line, if this class gets one. */
  dash?: { len: number; period: number; hw: number; color: number }
}

/** Per-class rendering + stacking attributes. Bigger roads draw on top. */
export const ROAD_STYLES: RoadStyle[] = [
  { color: 0x4a4f57, lift: 0.030, step: 8, dash: { len: 6, period: 16, hw: 0.22, color: 0xd9d3bd } }, // motorway
  { color: 0x4f545c, lift: 0.026, step: 8, dash: { len: 6, period: 16, hw: 0.2, color: 0xd9d3bd } },  // trunk
  { color: 0x555a62, lift: 0.022, step: 8, dash: { len: 5, period: 13, hw: 0.18, color: 0xd8d2bc } }, // primary
  { color: 0x5b6068, lift: 0.018, step: 9, dash: { len: 4.5, period: 12, hw: 0.17, color: 0xd6d0ba } }, // secondary
  { color: 0x616670, lift: 0.014, step: 10, dash: { len: 4, period: 12, hw: 0.15, color: 0xd0cab4 } }, // tertiary
  { color: 0x6b6f76, lift: 0.006, step: 14 },                                                       // residential
  { color: 0x6f7278, lift: 0.006, step: 14 },                                                       // unclassified
  { color: 0x77797e, lift: 0.004, step: 14 },                                                       // living_street
  { color: 0x565b63, lift: 0.032, step: 8 },                                                        // motorway_link
  { color: 0x565b63, lift: 0.028, step: 8 },                                                        // trunk_link
  { color: 0x5b6068, lift: 0.024, step: 8 },                                                        // primary_link
  { color: 0x60656d, lift: 0.020, step: 9 },                                                        // secondary_link
  { color: 0x666b74, lift: 0.016, step: 10 },                                                       // tertiary_link
]

/** Highest ribbon above the terrain (m) — the physics floor adds this. */
export const ROAD_MAX_LIFT = 0.034

export interface RoadRecord {
  cls: number
  width: number
  /** Bit flags from OSM: 1 = bridge, 2 = tunnel. */
  flags: number
  bridge: boolean
  /** First point index in the flat point array. */
  start: number
  count: number
  minX: number; maxX: number; minZ: number; maxZ: number
}

const CHUNK = 256
const QUERY_CELL = 64

export class RoadNetwork {
  readonly roads: RoadRecord[] = []
  private px: Int16Array
  private pz: Int16Array
  /** OSM `name` tag per road — index into `nameTable`, 0 = unnamed. */
  private roadNames: Uint16Array
  readonly nameTable: string[] = ['']
  private chunkIndex: Map<number, number[]> = new Map()
  private cellIndex: Map<number, number[]> = new Map()
  private liftCache: Map<number, number> = new Map()

  constructor(buf: ArrayBuffer) {
    const head = new DataView(buf)
    if (buf.byteLength < 16 || head.getUint32(0, true) !== 0x52425447) {
      throw new Error('roads.bin: bad header')
    }
    const n = head.getUint32(4, true)
    const nPts = head.getUint32(8, true)
    let o = 12
    const meta: Array<[number, number, number, number]> = []
    for (let i = 0; i < n; i++) {
      const cls = head.getUint8(o)
      const width = head.getUint8(o + 1)
      const count = head.getUint16(o + 2, true)
      const flags = head.getUint8(o + 4)
      o += 5
      meta.push([cls, count, width, flags])
    }
    this.px = new Int16Array(nPts)
    this.pz = new Int16Array(nPts)
    for (let i = 0; i < nPts; i++) {
      this.px[i] = head.getInt16(o + i * 4, true)
      this.pz[i] = head.getInt16(o + i * 4 + 2, true)
    }
    // Optional name section appended by the generator: 'GTBN', one uint16
    // name index per road, then the UTF-8 name table.
    let no = o + nPts * 4
    this.roadNames = new Uint16Array(n)
    if (no + 8 <= buf.byteLength && head.getUint32(no, true) === 0x4e425447) {
      no += 4
      for (let i = 0; i < n; i++) this.roadNames[i] = head.getUint16(no + i * 2, true)
      const nLen = head.getUint32(no + n * 2, true)
      const bytes = new Uint8Array(buf, no + n * 2 + 4, nLen)
      for (const nm of new TextDecoder().decode(bytes).split('\u0000')) this.nameTable.push(nm)
    }
    let p = 0
    for (const [cls, count, width, flags] of meta) {
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
      for (let i = p; i < p + count; i++) {
        const x = this.px[i], z = this.pz[i]
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (z < minZ) minZ = z
        if (z > maxZ) maxZ = z
      }
      this.roads.push({ cls, width, flags, bridge: (flags & 1) !== 0, start: p, count, minX, maxX, minZ, maxZ })
      p += count
    }
    // Promote unflagged roads that cross the Tigris channel to bridges.
    // Some real crossings (e.g. the Al-Sinak carriageways near Tahrir) lost
    // their OSM bridge=yes tag split, so their ribbons draped straight down
    // the carved channel and under the water. A way counts as a crossing
    // when it starts on one dry bank, ends on the other, and is short
    // enough to be a crossing rather than a riverside road following a
    // bend (signed distance to the centreline changes sign bank-to-bank).
    for (let i = 0; i < this.roads.length; i++) {
      const r = this.roads[i]
      if (!r.bridge && this.crossesRiver(r)) r.bridge = true
    }
  }

  /** True when this way runs from one dry Tigris bank to the other. */
  private crossesRiver(r: RoadRecord): boolean {
    const s = r.start
    // Real centreline distance + bank side (tigris.ts): the old invented
    // spline promoted the wrong ways and missed real crossings, so those
    // ribbons draped down the carved channel under the water.
    const a = riverInfoAt(this.px[s], this.pz[s])
    const b = riverInfoAt(this.px[s + r.count - 1], this.pz[s + r.count - 1])
    if (a.dist <= a.half + 25 || b.dist <= b.half + 25 || a.side === b.side) return false
    let len = 0
    for (let i = s; i < s + r.count - 1; i++) {
      len += Math.hypot(this.px[i + 1] - this.px[i], this.pz[i + 1] - this.pz[i])
      if (len > 1600) return false // riverside road following a bend, not a crossing
    }
    return true
  }

  /**
   * Road indices whose bounding box overlaps a rect. `majorsOnly` skips the
   * residential lanes (class 5–7), which is what the overview map wants at
   * whole-city zoom — drawing 42 000 lanes there costs more than it shows.
   */
  roadsInRect(minX: number, maxX: number, minZ: number, maxZ: number, maxCls: number): number[] {
    const out: number[] = []
    for (let i = 0; i < this.roads.length; i++) {
      const r = this.roads[i]
      if (r.maxX < minX || r.minX > maxX || r.maxZ < minZ || r.minZ > maxZ) continue
      if (r.cls > maxCls && r.cls < 8) continue
      out.push(i)
    }
    return out
  }

  /** Road indices whose bounding box overlaps the chunk cell (cx, cz). */
  roadsInChunk(cx: number, cz: number): number[] {
    const key = cx * 100003 + cz
    const hit = this.chunkIndex.get(key)
    if (hit) return hit
    const minX = cx * CHUNK, maxX = minX + CHUNK
    const minZ = cz * CHUNK, maxZ = minZ + CHUNK
    const list: number[] = []
    for (let i = 0; i < this.roads.length; i++) {
      const r = this.roads[i]
      if (r.maxX >= minX && r.minX <= maxX && r.maxZ >= minZ && r.minZ <= maxZ) list.push(i)
    }
    this.chunkIndex.set(key, list)
    return list
  }

  private roadsNear(x: number, z: number): number[] | undefined {
    const key = Math.floor(x / QUERY_CELL) * 100003 + Math.floor(z / QUERY_CELL)
    let hit = this.cellIndex.get(key)
    if (hit) return hit
    const cminX = Math.floor(x / QUERY_CELL) * QUERY_CELL
    const cminZ = Math.floor(z / QUERY_CELL) * QUERY_CELL
    const maxX = cminX + QUERY_CELL, maxZ = cminZ + QUERY_CELL
    hit = []
    for (let i = 0; i < this.roads.length; i++) {
      const r = this.roads[i]
      if (r.maxX >= cminX && r.minX <= maxX && r.maxZ >= cminZ && r.minZ <= maxZ) hit.push(i)
    }
    this.cellIndex.set(key, hit)
    return hit
  }

  /**
   * Height of the road surface above the terrain at (x, z), 0 when off-road.
   * Physics uses this so feet stand on the visible asphalt, not the sand
   * underneath it.
   */
  liftAt(x: number, z: number): number {
    const key = (Math.floor(x / 16) * 65536) + Math.floor(z / 16)
    const cached = this.liftCache.get(key)
    if (cached !== undefined) return cached
    const list = this.roadsNear(x, z)
    let best = 0
    if (list) {
      for (const ri of list) {
        const r = this.roads[ri]
        if (r.bridge) continue // bridge decks are separate surfaces (see deckRoadAt)
        const hw = r.width / 2
        if (x < r.minX - hw || x > r.maxX + hw || z < r.minZ - hw || z > r.maxZ + hw) continue
        if (this.distToRoad(ri, x, z) <= hw) {
          const lift = ROAD_STYLES[r.cls].lift + ((ri * 2654435761) % 1000) / 1000 * 0.0015
          if (lift > best) best = lift
        }
      }
    }
    if (this.liftCache.size > 200000) this.liftCache.clear()
    this.liftCache.set(key, best)
    return best
  }

  /**
   * Every bridge deck covering (x,z), written into `out` (reused buffer).
   *
   * Decks can STACK: parallel carriageways, a ramp running over another
   * deck, the two spans of a divided bridge. The old caller asked for one
   * road and picked it by style lift, so a body on the lower deck was told
   * about the upper one and fell straight through the floor it was standing
   * on. Each deck's height has to be evaluated per road to know which one a
   * body is on, so they all come back here.
   */
  bridgeRoadsAt(x: number, z: number, out: number[] = []): number[] {
    out.length = 0
    const list = this.roadsNear(x, z)
    if (!list) return out
    for (const ri of list) {
      const r = this.roads[ri]
      if (!r.bridge) continue
      const hw = r.width / 2
      if (x < r.minX - hw || x > r.maxX + hw || z < r.minZ - hw || z > r.maxZ + hw) continue
      if (this.distToRoad(ri, x, z) <= hw) out.push(ri)
    }
    return out
  }

  /** Road index of a bridge deck at (x,z), or -1. Physics stands on it. */
  bridgeRoadAt(x: number, z: number): number {
    const list = this.roadsNear(x, z)
    if (!list) return -1
    let best = -1
    let bestLift = -1
    for (const ri of list) {
      const r = this.roads[ri]
      if (!r.bridge) continue
      const hw = r.width / 2
      if (x < r.minX - hw || x > r.maxX + hw || z < r.minZ - hw || z > r.maxZ + hw) continue
      if (this.distToRoad(ri, x, z) <= hw) {
        const lift = ROAD_STYLES[r.cls].lift
        if (lift > bestLift) { bestLift = lift; best = ri }
      }
    }
    return best
  }

  distToRoad(ri: number, x: number, z: number): number {
    const r = this.roads[ri]
    const s = r.start, e = r.start + r.count
    let best = Infinity
    for (let i = s; i + 1 < e; i++) {
      const ax = this.px[i], az = this.pz[i]
      const bx = this.px[i + 1], bz = this.pz[i + 1]
      const dx = bx - ax, dz = bz - az
      const l2 = dx * dx + dz * dz
      let t = l2 > 0 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0
      t = t < 0 ? 0 : t > 1 ? 1 : t
      const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t))
      if (d < best) best = d
    }
    return best
  }

  /** OSM street name of a road, or '' when it has none. */
  nameOf(ri: number): string {
    return this.nameTable[this.roadNames[ri] ?? 0] ?? ''
  }

  /** Name of the named road the point stands on (closest wins), or ''. */
  roadAt(x: number, z: number): string {
    const list = this.roadsNear(x, z)
    if (!list) return ''
    let best = ''
    let bestD = Infinity
    for (const ri of list) {
      const nm = this.nameOf(ri)
      if (!nm) continue
      const r = this.roads[ri]
      const hw = r.width / 2
      if (x < r.minX - hw - 1 || x > r.maxX + hw + 1 || z < r.minZ - hw - 1 || z > r.maxZ + hw + 1) continue
      const d = this.distToRoad(ri, x, z)
      if (d <= hw + 1 && d < bestD) { bestD = d; best = nm }
    }
    return best
  }

  /** Point accessors for the mesh builder. */
  x(i: number): number { return this.px[i] }
  z(i: number): number { return this.pz[i] }
}

/** Map-friendly view of the network's major roads (HUD minimap / world map). */
export function toMapRoads(net: RoadNetwork): Array<{ name: string; kind: string; width: number; points: Array<[number, number]> }> {
  const out: Array<{ name: string; kind: string; width: number; points: Array<[number, number]> }> = []
  for (let i = 0; i < net.roads.length; i++) {
    const r = net.roads[i]
    const major = r.cls <= 4 || r.cls >= 8
    if (!major) continue
    const kind = r.cls <= 1 ? 'highway' : r.cls <= 3 ? 'arterial' : 'street'
    const points: Array<[number, number]> = []
    for (let k = r.start; k < r.start + r.count; k++) points.push([net.x(k), net.z(k)])
    out.push({ name: net.nameOf(i), kind, width: r.width, points })
  }
  return out
}

let network: RoadNetwork | null = null

/** The loaded network, or null before `loadRoadNetwork()` resolves. */
export function roadNetwork(): RoadNetwork | null {
  return network
}

export async function loadRoadNetwork(): Promise<RoadNetwork | null> {
  if (network) return network
  try {
    const res = await fetch(roadsUrl)
    const buf = await res.arrayBuffer()
    network = new RoadNetwork(buf)
    return network
  } catch (err) {
    console.warn('[roads] could not load the OSM road network', err)
    return null
  }
}
