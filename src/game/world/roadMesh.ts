import * as THREE from 'three'
import { CONFIG } from '../config'
import { MeshBuilder } from './geometry'
import { applyHeightFog } from './heightFog'
import { smoothstep } from './random'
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
    roadMat = applyHeightFog(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 1, metalness: 0,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    }))
  }
  return roadMat
}

export function markingMaterial(): THREE.MeshStandardMaterial {
  if (!markMat) {
    markMat = applyHeightFog(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 1, metalness: 0,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    }))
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

/** Clearance a bridge over another road keeps above the ground (m). */
const OVERPASS_CLEARANCE = 5.2

/**
 * Bridge spans are chained across OSM way joints. A river crossing or an
 * overpass is usually split into several consecutive bridge=yes ways (one
 * per carriageway pair / node), and the old per-way profile ramped DOWN to
 * the terrain at every way end — so decks dipped to the ground (or into
 * the river) at each split joint and floated wherever a way ended mid-span.
 * Chaining ways that share an endpoint into one span gives a single deck
 * height with ramps only at the true abutments (the chain ends), where the
 * bridge meets its ground-level approach roads.
 */
interface ChainInfo {
  deckY: number
  totalLen: number
  ramp: number
  /** Distance along the chain to this way's chain-start point. */
  startDist: number
  /** True when the chain traverses this way opposite its stored order. */
  reverse: boolean
  wayLen: number
}

const adjCache = new WeakMap<RoadNetwork, Map<string, number[]>>()
const chainCache = new WeakMap<RoadNetwork, WeakMap<Terrain, Map<number, ChainInfo>>>()

function endpointAdjacency(net: RoadNetwork): Map<string, number[]> {
  let adj = adjCache.get(net)
  if (adj) return adj
  adj = new Map()
  for (let ri = 0; ri < net.roads.length; ri++) {
    const r = net.roads[ri]
    if (!r.bridge) continue
    for (const pi of [r.start, r.start + r.count - 1]) {
      const key = `${net.x(pi)},${net.z(pi)}`
      let bucket = adj.get(key)
      if (!bucket) { bucket = []; adj.set(key, bucket) }
      bucket.push(ri)
    }
  }
  adjCache.set(net, adj)
  return adj
}

function wayLength(net: RoadNetwork, ri: number): number {
  const r = net.roads[ri]
  let len = 0
  for (let i = r.start; i < r.start + r.count - 1; i++) {
    len += Math.hypot(net.x(i + 1) - net.x(i), net.z(i + 1) - net.z(i))
  }
  return len
}

/** Chain-ordered members of the span containing road `ri0`, plus deck data. */
function buildChain(net: RoadNetwork, terrain: Terrain, ri0: number): Map<number, ChainInfo> {
  const adj = endpointAdjacency(net)
  const chain: Array<{ ri: number; reverse: boolean }> = [{ ri: ri0, reverse: false }]
  const visited = new Set<number>([ri0])

  // Direction of travel at a chain end (unit), for straightest continuation.
  const endDir = (m: { ri: number; reverse: boolean }, atChainEnd: boolean): [number, number] => {
    const r = net.roads[m.ri]
    const s = r.start
    // Index of the endpoint we are leaving, and the index just inside it.
    const endI = atChainEnd ? (m.reverse ? s : s + r.count - 1) : (m.reverse ? s + r.count - 1 : s)
    const inI = atChainEnd ? (m.reverse ? s + 1 : s + r.count - 2) : (m.reverse ? s + r.count - 2 : s + 1)
    const dx = net.x(endI) - net.x(inI), dz = net.z(endI) - net.z(inI)
    const l = Math.hypot(dx, dz) || 1
    return [dx / l, dz / l]
  }
  const endPoint = (m: { ri: number; reverse: boolean }, atChainEnd: boolean): [number, number] => {
    const r = net.roads[m.ri]
    const i = atChainEnd ? (m.reverse ? r.start : r.start + r.count - 1) : (m.reverse ? r.start + r.count - 1 : r.start)
    return [net.x(i), net.z(i)]
  }

  // Next bridge way sharing the endpoint [x,z], straightest continuation.
  const pickNext = (
    x: number, z: number, dirX: number, dirZ: number, backward: boolean,
  ): { ri: number; reverse: boolean } | null => {
    const bucket = adj.get(`${x},${z}`)
    if (!bucket) return null
    let best: { ri: number; reverse: boolean } | null = null
    let bestScore = -Infinity
    for (const cand of bucket) {
      if (visited.has(cand)) continue
      const r = net.roads[cand]
      const atStart = net.x(r.start) === x && net.z(r.start) === z
      // The way we leave this shared node, in chain travel direction.
      const inI = atStart ? r.start + 1 : r.start + r.count - 2
      const outI = atStart ? r.start : r.start + r.count - 1
      let dx = net.x(outI) - net.x(inI), dz = net.z(outI) - net.z(inI)
      const l = Math.hypot(dx, dz) || 1
      dx /= l; dz /= l
      if (backward) { dx = -dx; dz = -dz } // score against reverse travel
      const score = dx * dirX + dz * dirZ
      if (score > bestScore) {
        bestScore = score
        // Forward extension traverses from the shared node onward; a
        // backward prepend ends at the shared node.
        const reverse = backward ? atStart : !atStart
        best = { ri: cand, reverse }
      }
    }
    return best
  }

  // Extend forward from ri0's end.
  while (chain.length < 64) {
    const last = chain[chain.length - 1]
    const [ex, ez] = endPoint(last, true)
    const [dx, dz] = endDir(last, true)
    const next = pickNext(ex, ez, dx, dz, false)
    if (!next) break
    visited.add(next.ri)
    chain.push(next)
  }
  // Extend backward from ri0's start (travel direction reversed).
  while (chain.length < 64) {
    const first = chain[0]
    const [sx, sz] = endPoint(first, false)
    const [dx, dz] = endDir(first, false)
    const prev = pickNext(sx, sz, -dx, -dz, true)
    if (!prev) break
    visited.add(prev.ri)
    chain.unshift(prev)
  }

  // Deck height from the chain's two abutment grounds and its lowest point.
  // Over water (channel dips below the banks) the deck just clears the
  // banks; over land — an overpass — it sits OVERPASS_CLEARANCE above.
  const [ax, az] = endPoint(chain[0], false)
  const [bx, bz] = endPoint(chain[chain.length - 1], true)
  const ha = terrain.meshHeightAt(ax, az)
  const hb = terrain.meshHeightAt(bx, bz)
  const bank = Math.max(ha, hb, 0.5)
  let low = Infinity
  for (const m of chain) {
    const r = net.roads[m.ri]
    for (let i = r.start; i < r.start + r.count - 1; i++) {
      const x0 = net.x(i), z0 = net.z(i), x1 = net.x(i + 1), z1 = net.z(i + 1)
      const segLen = Math.hypot(x1 - x0, z1 - z0)
      const steps = Math.max(1, Math.ceil(segLen / 10))
      for (let k = 0; k <= steps; k++) {
        const h = terrain.meshHeightAt(x0 + ((x1 - x0) * k) / steps, z0 + ((z1 - z0) * k) / steps)
        if (h < low) low = h
      }
    }
  }
  // "Spans water" means the ground along the span actually falls below
  // the water plane — NOT merely that the span dips >1.5 m below its banks.
  // The old relative test misclassified every overpass over a dry dip or
  // hollow as a water span and gave it bank+0.7 m: a deck skimming the
  // road below for no reason (measured: hundreds of ways <1 m clearance).
  const spansWater = low < CONFIG.world.seaLevel + 0.25
  const deckY = bank + (spansWater ? 0.7 : OVERPASS_CLEARANCE)

  let totalLen = 0
  const lens = chain.map((m) => { const l = wayLength(net, m.ri); totalLen += l; return l })
  const ramp = Math.min(45, Math.max(2.5, totalLen * 0.3))
  const out = new Map<number, ChainInfo>()
  let acc = 0
  for (let i = 0; i < chain.length; i++) {
    out.set(chain[i].ri, { deckY, totalLen, ramp, startDist: acc, reverse: chain[i].reverse, wayLen: lens[i] })
    acc += lens[i]
  }
  return out
}

function chainInfo(net: RoadNetwork, terrain: Terrain, ri: number): ChainInfo {
  // Defensive: only bridge ways belong to chains. (Callers filter, but a
  // stray non-bridge query must not poison the cache for real members.)
  if (!net.roads[ri]?.bridge) return { deckY: 0, totalLen: 0, ramp: 1, startDist: 0, reverse: false, wayLen: 0 }
  let byTerrain = chainCache.get(net)
  if (!byTerrain) { byTerrain = new WeakMap(); chainCache.set(net, byTerrain) }
  let byRoad = byTerrain.get(terrain)
  if (!byRoad) { byRoad = new Map(); byTerrain.set(terrain, byRoad) }
  let info = byRoad.get(ri)
  if (!info) {
    for (const [mri, minfo] of buildChain(net, terrain, ri)) byRoad.set(mri, minfo)
    info = byRoad.get(ri)!
  }
  return info
}

/** Height of a bridge chain's mid-span deck (see buildChain). */
export function bridgeDeckY(net: RoadNetwork, terrain: Terrain, ri: number): number {
  return chainInfo(net, terrain, ri).deckY
}

/**
 * Deck height at a point on a bridge span: flat at deckY across the span,
 * ramping down to the ground only at the chain's abutment ends. Shared
 * with the physics (World.ground), so feet follow the slope.
 */
/**
 * Where a point sits along a bridge way: the nearest segment and the arc
 * length from the way's start to that segment's start. This is the expensive
 * part (a linear scan of the way), so callers cache it — the HEIGHT itself
 * must still be evaluated per point, or a coarse cache turns the ramp into
 * a staircase (which is exactly what made cars flip on bridge approaches).
 */
export interface BridgeLoc {
  seg: number
  /** Arc length from the way's first point to `seg`'s first point. */
  before: number
  /** Arc length at the start of the neighbouring segments (for refinement). */
  prevBefore: number
  nextBefore: number
}

export function locateOnBridge(net: RoadNetwork, ri: number, x: number, z: number): BridgeLoc {
  const r = net.roads[ri]
  const s = r.start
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
  const segLen = Math.hypot(net.x(bestI + 1) - net.x(bestI), net.z(bestI + 1) - net.z(bestI))
  const prevLen = bestI > s ? Math.hypot(net.x(bestI) - net.x(bestI - 1), net.z(bestI) - net.z(bestI - 1)) : 0
  return { seg: bestI, before, prevBefore: Math.max(0, before - prevLen), nextBefore: before + segLen }
}

/** Exact deck height at (x,z) given the way location from locateOnBridge. */
export function bridgeHeightAtLoc(
  net: RoadNetwork, terrain: Terrain, ri: number, x: number, z: number, loc: BridgeLoc,
): number {
  const info = chainInfo(net, terrain, ri)
  // Refine the (cached) segment against its neighbours so the arc length —
  // and therefore the height — is exact at the query point, not quantised
  // to whatever cell the locate call was cached on.
  let bestI = loc.seg
  let before0 = loc.before
  {
    let bestD = Infinity
    const cands: Array<[number, number]> = [
      [loc.seg - 1, loc.prevBefore], [loc.seg, loc.before], [loc.seg + 1, loc.nextBefore],
    ]
    const r = net.roads[ri]
    for (const [i, b] of cands) {
      if (i < r.start || i >= r.start + r.count - 1) continue
      const ax = net.x(i), az = net.z(i), bx = net.x(i + 1), bz = net.z(i + 1)
      const dx = bx - ax, dz = bz - az
      const l2 = dx * dx + dz * dz
      let t = l2 > 0 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0
      t = t < 0 ? 0 : t > 1 ? 1 : t
      const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t))
      if (d < bestD) { bestD = d; bestI = i; before0 = b }
    }
  }
  const ax = net.x(bestI), az = net.z(bestI)
  const bx = net.x(bestI + 1), bz = net.z(bestI + 1)
  const dx = bx - ax, dz = bz - az
  const l2 = dx * dx + dz * dz
  let bestT = l2 > 0 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0
  bestT = bestT < 0 ? 0 : bestT > 1 ? 1 : bestT
  const before = before0 + Math.hypot(dx, dz) * bestT
  const sChain = info.reverse ? info.startDist + (info.wayLen - before) : info.startDist + before
  const toEnd = Math.min(sChain, info.totalLen - sChain)
  const t = toEnd >= info.ramp ? 1 : Math.max(0, toEnd) / info.ramp
  const ease = t * t * (3 - 2 * t)
  const nx = net.x(bestI) + (net.x(bestI + 1) - net.x(bestI)) * bestT
  const nz = net.z(bestI) + (net.z(bestI + 1) - net.z(bestI)) * bestT
  const ground = terrain.meshHeightAt(nx, nz)
  const levelH = Math.max(ground, ground + (info.deckY - ground) * ease)
  // Clearance floor: the level deck wins over valleys (stays high), but
  // where terrain rises through the level line the deck follows the
  // ground at the local clearance target instead of burying into it.
  // The target is per-point, not per-chain: a river chain's land
  // approaches/flyovers must still clear ground roads by the full
  // OVERPASS_CLEARANCE (the Sinak chain's east flyovers sat ~1 m over
  // the streets below under a chain-wide 0.9 m water floor). Blend
  // 0.9 → 5.2 across the shoreline ground band so the profile is
  // continuous where the span meets the water.
  const landBlend = smoothstep(CONFIG.world.seaLevel + 0.25, CONFIG.world.seaLevel + 1.75, ground)
  const minClearLocal = 0.9 + (OVERPASS_CLEARANCE - 0.9) * landBlend
  const h = Math.max(levelH, ground + minClearLocal * ease)
  // Abutment ends can land in the analytic channel (the carved Tigris is
  // offset from the real river in places, so a real bank-side abutment may
  // sit in modelled water). Never let deck hide below the surface: blend
  // in a floor that rises to 0.55 m above sea level as the ground falls
  // below the waterline, fading out exactly at the shoreline.
  if (ground < CONFIG.world.seaLevel) {
    const floor = CONFIG.world.seaLevel + 0.55 * smoothstep(0, -1.2, ground - CONFIG.world.seaLevel)
    return Math.max(h, floor)
  }
  return h
}

/** Exact deck height at a point on a bridge span (locates + evaluates). */
export function bridgeHeightAt(net: RoadNetwork, terrain: Terrain, ri: number, x: number, z: number): number {
  return bridgeHeightAtLoc(net, terrain, ri, x, z, locateOnBridge(net, ri, x, z))
}

/**
 * The bridge-deck floor sampler.
 *
 * Several decks can cover one (x,z): parallel carriageways, a ramp crossing
 * over a deck, divided spans. Every deck under the point is evaluated and
 * the HIGHEST one that is at or below the body (within a step tolerance) is
 * returned, so a player on the lower span stands on the lower span and a
 * player on the upper span stands on the upper one. Anything above the body
 * is ceiling, not floor — it is ignored, which is also what lets someone
 * walk under a bridge.
 *
 * Only the expensive locate step is cached; the height is evaluated at the
 * exact query point so ramps stay smooth slopes instead of 1 m stairs.
 */
export function makeBridgeDeckFloor(terrain: Terrain, net: RoadNetwork): (x: number, z: number, refY: number) => number {
  const locCache = new Map<string, BridgeLoc>()
  const ids: number[] = []
  const STEP_UP = 0.6 // a body this far below a deck can still step onto it
  return (x: number, z: number, refY: number): number => {
    net.bridgeRoadsAt(x, z, ids)
    if (ids.length === 0) return -Infinity
    let best = -Infinity
    for (const ri of ids) {
      const key = `${ri},${Math.round(x / 2)},${Math.round(z / 2)}`
      let loc = locCache.get(key)
      if (loc === undefined) {
        loc = locateOnBridge(net, ri, x, z)
        if (locCache.size > 40000) locCache.clear()
        locCache.set(key, loc)
      }
      const deck = bridgeHeightAtLoc(net, terrain, ri, x, z, loc)
      if (deck > refY + STEP_UP) continue // overhead: ceiling, not floor
      if (deck > best) best = deck
    }
    return best
  }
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

/** Facing edge point of line L at sample si, offset toward the other line. */
function facingEdge(L: SampleLine, si: number, other: SampleLine, so: number): [number, number] | null {
  if (si < 0 || si >= L.xs.length) return null
  const nx = si < L.xs.length - 1 ? si + 1 : si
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

        let prevA: [number, number] | null = null
        let prevB: [number, number] | null = null
        for (let k = 0; k < 26; k++) {
          const sa = a.si + da * k, sb = c.si + db * k
          if (sa < 0 || sa >= A.xs.length || sb < 0 || sb >= B.xs.length) break
          const sep = Math.hypot(A.xs[sa] - B.xs[sb], A.zs[sa] - B.zs[sb])
          if (k > 0 && sep > MAX_SEP) break
          const ea = facingEdge(A, sa, B, sb)
          const eb = facingEdge(B, sb, A, sa)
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

/** Deck-level triangle with explicit per-point heights, wound up (+Y). */
function triDeck(
  b: MeshBuilder,
  px: number, py: number, pz: number,
  qx: number, qy: number, qz: number,
  rx: number, ry: number, rz: number,
  color: number,
) {
  const area = (qx - px) * (rz - pz) - (rx - px) * (qz - pz)
  if (area <= 0) b.tri(px, py, pz, qx, qy, qz, rx, ry, rz, color, 1, 0, 1, 0)
  else b.tri(px, py, pz, rx, ry, rz, qx, qy, qz, color, 1, 0, 1, 0)
}

/**
 * Bridge gore fills: the deck-level twin of fillGores. Where two bridge
 * ways fork from a shared node (ramp splitting off a flyover), their deck
 * quads diverge and leave a wedge of sky between them — visible from
 * below as a cut through the soffit and from above as a notch in the
 * deck/parapet line. Walks both lines from the node like fillGores and
 * fills the strip between their facing edges at each line's own deck
 * height, wound both ways (deck top + soffit colour) so the hole is
 * sealed from above and below. Forks whose decks are at very different
 * heights (a flyover crossing another) are skipped.
 */
function fillBridgeGores(b: MeshBuilder, terrain: Terrain, net: RoadNetwork, lines: SampleLine[]) {
  const CELL = 12
  const grid = new Map<number, Array<{ li: number; si: number }>>()
  for (let li = 0; li < lines.length; li++) {
    const l = lines[li]
    if (!l.bridge) continue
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

        // Same-height fork only (a crossing flyover at another level
        // legitimately passes over/under without joining the deck).
        const hA = bridgeHeightAt(net, terrain, A.ri, ax, az)
        const hB = bridgeHeightAt(net, terrain, B.ri, bx, bz)
        if (Math.abs(hA - hB) > 3.0) continue

        let bestScore = 0, da = 1, db = 1
        for (const sa of [1, -1]) {
          for (const sb of [1, -1]) {
            const ka = a.si + sa * 3, kb = c.si + sb * 3
            if (ka < 0 || ka >= A.xs.length || kb < 0 || kb >= B.xs.length) continue
            const sep = Math.hypot(A.xs[ka] - B.xs[kb], A.zs[ka] - B.zs[kb])
            if (sep > bestScore) { bestScore = sep; da = sa; db = sb }
          }
        }
        if (bestScore < 6) continue

        const deckAt = (l: SampleLine, x: number, z: number) => bridgeHeightAt(net, terrain, l.ri, x, z)
        const fillTri = (
          p: [number, number], py: number,
          q: [number, number], qy: number,
          r: [number, number], ry: number,
        ) => {
          triDeck(b, p[0], py, p[1], q[0], qy, q[1], r[0], ry, r[1], DECK_COLOR)
          // Soffit side: same triangle wound down in soffit colour.
          triDeck(b, p[0], py - DECK_SKIRT, p[1], r[0], ry - DECK_SKIRT, r[1], q[0], qy - DECK_SKIRT, q[1], SOFFIT_COLOR)
        }

        let prevA: [number, number] | null = null
        let prevB: [number, number] | null = null
        for (let k = 0; k < 26; k++) {
          const sa = a.si + da * k, sb = c.si + db * k
          if (sa < 0 || sa >= A.xs.length || sb < 0 || sb >= B.xs.length) break
          const sep = Math.hypot(A.xs[sa] - B.xs[sb], A.zs[sa] - B.zs[sb])
          if (k > 0 && sep > MAX_SEP) break
          const ea = facingEdge(A, sa, B, sb)
          const eb = facingEdge(B, sb, A, sa)
          if (!ea || !eb) break
          if (prevA && prevB) {
            fillTri(prevA, deckAt(A, prevA[0], prevA[1]), prevB, deckAt(B, prevB[0], prevB[1]), eb, deckAt(B, eb[0], eb[1]))
            fillTri(prevA, deckAt(A, prevA[0], prevA[1]), eb, deckAt(B, eb[0], eb[1]), ea, deckAt(A, ea[0], ea[1]))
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

interface ChunkRect { minX: number; maxX: number; minZ: number; maxZ: number }

/** True when (x,z) is strictly inside the chunk (not a clip-boundary point). */
function insideChunk(rect: ChunkRect, x: number, z: number): boolean {
  return x > rect.minX + 0.05 && x < rect.maxX - 0.05 && z > rect.minZ + 0.05 && z < rect.maxZ - 0.05
}

/** Turn angle at a sample joint (rad). */
function jointTurn(xs: number[], zs: number[], i: number): number {
  const ax = xs[i] - xs[i - 1], az = zs[i] - zs[i - 1]
  const bx = xs[i + 1] - xs[i], bz = zs[i + 1] - zs[i]
  if (Math.hypot(ax, az) < 1e-3 || Math.hypot(bx, bz) < 1e-3) return 0
  return Math.abs(Math.atan2(ax * bz - az * bx, ax * bx + az * bz))
}

/**
 * Terrestrial run: draped ribbon, bend caps, dashes.
 *
 * Caps fill the wedge of bare ground that two ribbon segments (or two ways
 * meeting at a node) leave uncovered on the outside of a bend — the sharp
 * sand-coloured specks seen mid-road. Every real turn gets one (not just
 * sharp ones), and run ends inside the chunk get a round cap, which also
 * covers shallow Y/T joins between two different ways: the old code only
 * capped interior joints of a single way with turn > 0.22 rad, so way-to-
 * way joins and shallow forks kept their wedge gaps.
 */
function emitRun(b: MeshBuilder, dashes: MeshBuilder, terrain: Terrain, l: SampleLine, junctions: Junction[], rect: ChunkRect) {
  const { xs, zs, hw, lift, color } = l
  for (let i = 0; i + 1 < xs.length; i++) {
    ribbon(b, terrain, xs[i], zs[i], xs[i + 1], zs[i + 1], hw, lift, color)
  }
  for (let i = 1; i + 1 < xs.length; i++) {
    if (jointTurn(xs, zs, i) > 0.04) jointCap(b, terrain, xs[i], zs[i], hw, lift, color)
  }
  const n = xs.length
  if (n >= 2) {
    if (insideChunk(rect, xs[0], zs[0])) jointCap(b, terrain, xs[0], zs[0], hw, lift, color)
    if (insideChunk(rect, xs[n - 1], zs[n - 1])) jointCap(b, terrain, xs[n - 1], zs[n - 1], hw, lift, color)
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

// Parapet collider pieces: 0.75 m (was 3 m — a 3 m AABB around a diagonal
// wall segment overshoots the 0.18 m-thick visual wall by up to ~1.9 m
// laterally, measured). Shorter pieces hug the wall direction.
const PARAPET_PIECE = 0.75
const PARAPET_THICK = 0.22
/**
 * Below this deck clearance (m) a parapet is pointless — the deck is
 * essentially at grade (ramp toes, causeway approaches) and the wall
 * only reads as a barrier beside/along the road. Suppressed visually
 * and in colliders with the same bridgeHeightAt probe.
 */
const PARAPET_MIN_CLEAR = 1.25
function parapetClearanceOk(net: RoadNetwork, terrain: Terrain, ri: number, x: number, z: number): boolean {
  return bridgeHeightAt(net, terrain, ri, x, z) - terrain.meshHeightAt(x, z) >= PARAPET_MIN_CLEAR
}

/**
 * True when another bridge carriageway runs just beyond this side of the
 * deck — the median side of a dual carriageway. Those facing parapets
 * read as a white barrier down the middle of the road (screenshot
 * complaint), so both the visual parapet and its collider are suppressed
 * there; outer parapets stay. Same probe formula for mesh and colliders
 * (candidate ways from the 3×3 chunk neighbourhood) so they always agree.
 */
function adjacentBridgeSide(
  net: RoadNetwork, candidates: readonly number[], selfRi: number,
  px: number, pz: number, nx: number, nz: number, s: number, hw: number,
): boolean {
  const probeX = px + nx * s * (hw + 2.0)
  const probeZ = pz + nz * s * (hw + 2.0)
  for (const other of candidates) {
    if (other === selfRi) continue
    if (net.distToRoad(other, probeX, probeZ) < net.roads[other].width / 2 + 3.0) return true
  }
  return false
}

/** Bridge road indices in the 3×3 chunk neighbourhood (parapet probes). */
function bridgeCandidates(net: RoadNetwork, cx: number, cz: number): number[] {
  const out = new Set<number>()
  for (let dx = -1; dx <= 1; dx++) {
    for (let dz = -1; dz <= 1; dz++) {
      for (const ri of net.roadsInChunk(cx + dx, cz + dz)) {
        if (net.roads[ri].bridge) out.add(ri)
      }
    }
  }
  return [...out]
}

/**
 * Solid bits of the road network: bridge piers and parapets, as box colliders.
 * Parapets are chopped into ~3 m AABBs so a curve never blocks the whole deck.
 */
export function roadCollidersForChunk(
  terrain: Terrain, net: RoadNetwork, cx: number, cz: number,
): BoxCollider[] {
  const out: BoxCollider[] = []
  const candidates = bridgeCandidates(net, cx, cz)
  const minX = cx * ROAD_CHUNK, maxX = minX + ROAD_CHUNK
  const minZ = cz * ROAD_CHUNK, maxZ = minZ + ROAD_CHUNK
  for (const ri of net.roadsInChunk(cx, cz)) {
    const r = net.roads[ri]
    if (!r.bridge) continue
    const hw = r.width * 0.42
    const along = 1.1
    for (const p of pierSpots(terrain, net, ri, minX, maxX, minZ, maxZ)) {
      // The visual pier is a rectangle rotated to the road direction; a
      // single AABB around it balloons to 2.4–4.5× its footprint at
      // diagonal angles (measured), so the hitbox blocks empty air
      // beside the pier. Decompose into ≤1.6 m strips along the pier's
      // long (across-road) axis, one tight AABB per rotated strip
      // corner set — union approximates the rotated footprint closely.
      const nx = -p.uz, nz = p.ux
      const stripN = Math.max(1, Math.ceil((2 * hw) / 1.2))
      const stripW = (2 * hw) / stripN
      for (let k = 0; k < stripN; k++) {
        const dn0 = -hw + k * stripW, dn1 = dn0 + stripW
        let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
        for (const du of [-along, along]) {
          for (const dn of [dn0, dn1]) {
            const cxp = p.x + p.ux * du + nx * dn
            const czp = p.z + p.uz * du + nz * dn
            if (cxp < minX) minX = cxp
            if (cxp > maxX) maxX = cxp
            if (czp < minZ) minZ = czp
            if (czp > maxZ) maxZ = czp
          }
        }
        out.push({ minX, maxX, minZ, maxZ, height: p.top, base: p.gy - 0.4, kind: 'bridge' })
      }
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
            // Median-side parapets are suppressed when a parallel
            // carriageway runs alongside (see adjacentBridgeSide).
            if (adjacentBridgeSide(net, candidates, ri, (x0 + x1) / 2, (z0 + z1) / 2, nx, nz, s, r.width / 2)) continue
            if (!parapetClearanceOk(net, terrain, ri, (x0 + x1) / 2, (z0 + z1) / 2)) continue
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

/** Round deck-level fan filling the wedge at a deck bend / way joint. */
function deckFan(b: MeshBuilder, terrain: Terrain, net: RoadNetwork, ri: number, cx: number, cz: number, r: number) {
  const cy = bridgeHeightAt(net, terrain, ri, cx, cz)
  const seg = r > 8 ? 14 : 8
  let px = cx + r, pz = cz
  let py = bridgeHeightAt(net, terrain, ri, px, pz)
  for (let k = 1; k <= seg; k++) {
    const a = (k / seg) * Math.PI * 2
    const nx = cx + Math.cos(a) * r, nz = cz + Math.sin(a) * r
    const ny = bridgeHeightAt(net, terrain, ri, nx, nz)
    b.tri(cx, cy, cz, nx, ny, nz, px, py, pz, DECK_COLOR, 1, 0, 1, 0)
    px = nx; py = ny; pz = nz
  }
}

/** Bridge span: a level deck with side skirts and parapets. */
function emitBridge(b: MeshBuilder, dashes: MeshBuilder, terrain: Terrain, net: RoadNetwork, l: SampleLine, rect: ChunkRect, candidates: readonly number[]) {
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
      // Median-side parapets are suppressed where a parallel carriageway
      // runs alongside (see adjacentBridgeSide) — no white barrier down
      // the middle of a dual carriageway; the deck skirt still closes
      // the slab edge. Collider side uses the same predicate. Parapets
      // also vanish where the deck is near grade (ramp toes, causeways).
      if (adjacentBridgeSide(net, candidates, l.ri, (ax + bx) / 2, (az + bz) / 2, sx, sz, s, hw)) continue
      if (!parapetClearanceOk(net, terrain, l.ri, (ax + bx) / 2, (az + bz) / 2)) continue
      wallQuad(b, a0x + px, a0z + pz, a0y, a0y + PARAPET, a1x + px, a1z + pz, a1y, a1y + PARAPET, ox, oz, WALL_COLOR, 0.96)
      wallQuad(b, a1x + px, a1z + pz, a1y, a1y + PARAPET, a0x + px, a0z + pz, a0y, a0y + PARAPET, -ox, -oz, WALL_COLOR, 0.86)
      // Parapet cap: a thin strip across the wall top (absolute offsets, in
      // metres — the old scaled offsets stretched it across the whole deck).
      deckQuad(b, ax, az, ay + PARAPET, bx, bz, by + PARAPET, sx, sz,
        s > 0 ? hw - 0.18 : -hw, s > 0 ? hw : -(hw - 0.18), WALL_COLOR)
    }
  }
  // Bend / way-joint wedges on the deck itself get the same fan treatment
  // as terrestrial roads (deck quads alone leave a gap on the outside of a
  // turn and an overlap on the inside).
  for (let i = 1; i + 1 < xs.length; i++) {
    if (jointTurn(xs, zs, i) > 0.04) deckFan(b, terrain, net, l.ri, xs[i], zs[i], hw)
  }
  if (xs.length >= 2) {
    if (insideChunk(rect, xs[0], zs[0])) deckFan(b, terrain, net, l.ri, xs[0], zs[0], hw)
    if (insideChunk(rect, xs[xs.length - 1], zs[zs.length - 1])) deckFan(b, terrain, net, l.ri, xs[xs.length - 1], zs[zs.length - 1], hw)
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
  // Ground ribbons and bridge geometry build into separate meshes:
  // bridges cast shadows (decks/piers/parapets), ground ribbons lying
  // centimetres over the terrain must not (coincident-depth shimmer
  // in the shadow map along every road).
  const b = new MeshBuilder()
  const bBridge = new MeshBuilder()
  const dashes = new MeshBuilder()

  const lines: SampleLine[] = []
  for (const ri of net.roadsInChunk(cx, cz)) {
    const r = net.roads[ri]
    const style = ROAD_STYLES[r.cls]
    const lift = style.lift + tieBreak(ri)
    const hw = r.width / 2
    const deckY = r.bridge ? bridgeDeckY(net, terrain, ri) : 0
    if (r.bridge) emitPiers(bBridge, terrain, net, ri, minX, maxX, minZ, maxZ)
    for (const run of roadRunsInChunk(net, r, minX, maxX, minZ, maxZ)) {
      const { xs, zs } = resample(run, style.step)
      if (xs.length < 2) continue
      lines.push({ ri, hw, lift, color: style.color, bridge: r.bridge, deckY, style, xs, zs })
    }
  }

  // Junctions need every road's samples first, so dashes can skip them.
  const junctions = findJunctions(lines)

  const rect: ChunkRect = { minX, maxX, minZ, maxZ }
  const candidates = bridgeCandidates(net, cx, cz)
  for (const l of lines) {
    if (l.bridge) emitBridge(bBridge, dashes, terrain, net, l, rect, candidates)
    else emitRun(b, dashes, terrain, l, junctions, rect)
  }
  for (const j of junctions) drawJunction(b, terrain, j)
  fillGores(b, terrain, lines)
  fillBridgeGores(bBridge, terrain, net, lines)

  if (!b.isEmpty) {
    const mesh = new THREE.Mesh(b.build(), roadMaterial())
    mesh.name = 'roads'
    mesh.receiveShadow = true
    mesh.matrixAutoUpdate = false
    parent.add(mesh)
    added.push(mesh)
  }
  if (!bBridge.isEmpty) {
    const mesh = new THREE.Mesh(bBridge.build(), roadMaterial())
    mesh.name = 'bridge-decks'
    mesh.castShadow = true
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
