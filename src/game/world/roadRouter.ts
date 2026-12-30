/**
 * Road routing for the GPS: the shortest way along Baghdad's real road
 * network (the same `roads.bin` the world renders), not a straight line.
 *
 * The network is a bag of OSM ways, not a graph, so it is turned into one
 * once (lazily): every polyline point becomes a node, consecutive points of
 * a way become edges, and points of DIFFERENT ways that sit within
 * JUNCTION_M of each other are linked (OSM ways that meet usually share a
 * vertex, but highway splits often leave one way's endpoint a couple of
 * metres off the other's line — without those links every route would stop
 * dead at the first split).
 *
 * Edge cost is TIME, not distance: each class gets a speed, so the route
 * prefers the arterial over a lane of the same length — what a driver would
 * actually do. A* runs on top with a straight-line admissible heuristic.
 */
import type { RoadNetwork } from './RoadNetwork'

export interface RoadRoute {
  points: Array<{ x: number; z: number }>
  /** Driving distance along the route (m). */
  length: number
}

/** Junction links: points of different ways this close may be joined (m). */
const JUNCTION_M = 14
/**
 * Ways that END near another road. The OSM extract is simplified to 3–4 m and
 * split at highway changes, so a way's last vertex often sits several metres
 * off the road it joins. Without these links the network falls apart into
 * thousands of islands (measured: 23 767 components, the biggest holding only
 * 38% of the points) and most routes simply did not exist.
 */
const ENDPOINT_M = 60
/** Spatial hash cell (m). */
const CELL = 32
/** Class speeds in km/h (index = OSM class, see ROAD_CLASS_NAMES). */
const CLASS_KMH = [
  100, 90, 80, 70, 60, 40, 35, 20, // motorway … living_street
  70, 62, 60, 55, 50,               // *_link
]
const MAX_MS = 100 / 3.6

const CELL_BIAS = 100000

export class RoadRouter {
  private readonly n: number
  private readonly xs: Float32Array
  private readonly zs: Float32Array
  private readonly roadOf: Int32Array
  /** CSR adjacency. */
  private readonly adjStart: Int32Array
  private readonly adjTo: Int32Array
  private readonly adjW: Float32Array
  /** Spatial hash: cell → node indices (CSR again, built once). */
  private readonly cellStart: Map<number, number>
  private readonly cellCount: Map<number, number>
  private readonly cellNodes: Int32Array

  // A* scratch (reused, stamped so nothing is cleared).
  private readonly gScore: Float32Array
  private readonly cameFrom: Int32Array
  private readonly stamp: Int32Array
  private gen = 0
  private readonly heapF: number[] = []
  private readonly heapN: number[] = []

  constructor(net: RoadNetwork) {
    // --- nodes ------------------------------------------------------------
    let n = 0
    for (const r of net.roads) n += r.count
    this.n = n
    this.xs = new Float32Array(n)
    this.zs = new Float32Array(n)
    this.roadOf = new Int32Array(n)
    let k = 0
    for (let ri = 0; ri < net.roads.length; ri++) {
      const r = net.roads[ri]
      for (let i = 0; i < r.count; i++) {
        this.xs[k] = net.x(r.start + i)
        this.zs[k] = net.z(r.start + i)
        this.roadOf[k] = ri
        k++
      }
    }

    // --- spatial hash -----------------------------------------------------
    const cellCount = new Map<number, number>()
    const cellOf = (i: number) =>
      Math.floor(this.xs[i] / CELL) * CELL_BIAS + Math.floor(this.zs[i] / CELL)
    for (let i = 0; i < n; i++) {
      const c = cellOf(i)
      cellCount.set(c, (cellCount.get(c) ?? 0) + 1)
    }
    this.cellStart = new Map()
    this.cellCount = cellCount
    this.cellNodes = new Int32Array(n)
    let off = 0
    const cursor = new Map<number, number>()
    for (const [c, cnt] of cellCount) {
      this.cellStart.set(c, off)
      cursor.set(c, off)
      off += cnt
    }
    for (let i = 0; i < n; i++) {
      const c = cellOf(i)
      const at = cursor.get(c)!
      this.cellNodes[at] = i
      cursor.set(c, at + 1)
    }

    // --- edges ------------------------------------------------------------
    // Pass 1: count degrees (road segments + junction links).
    const deg = new Int32Array(n)
    const roadEdges: Array<[number, number, number]> = []
    // Node offsets per road (prefix sums) — needed to index nodes directly.
    const roadBase = new Int32Array(net.roads.length + 1)
    for (let ri = 0; ri < net.roads.length; ri++) roadBase[ri + 1] = roadBase[ri] + net.roads[ri].count

    const linkOf: Array<[number, number, number]> = []
    for (let ri = 0; ri < net.roads.length; ri++) {
      const r = net.roads[ri]
      const base = roadBase[ri]
      const ms = (CLASS_KMH[Math.min(r.cls, CLASS_KMH.length - 1)] ?? 40) / 3.6
      for (let p = 0; p + 1 < r.count; p++) {
        const a = base + p, b = base + p + 1
        const d = Math.hypot(this.xs[b] - this.xs[a], this.zs[b] - this.zs[a])
        if (d < 0.01) continue
        roadEdges.push([a, b, d / ms])
        deg[a]++; deg[b]++
      }
    }
    for (let i = 0; i < n; i++) {
      const cx = Math.floor(this.xs[i] / CELL), cz = Math.floor(this.zs[i] / CELL)
      let best: number[] = []
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          const c = (cx + dx) * CELL_BIAS + (cz + dz)
          const start = this.cellStart.get(c)
          if (start === undefined) continue
          const count = cellCount.get(c)!
          for (let t = 0; t < count; t++) {
            const j = this.cellNodes[start + t]
            if (j === i || this.roadOf[j] === this.roadOf[i]) continue
            const d = Math.hypot(this.xs[j] - this.xs[i], this.zs[j] - this.zs[i])
            if (d <= JUNCTION_M) best.push(j, d)
          }
        }
      }
      // Cap the links per node: a junction cluster must not become a clique.
      if (best.length > 6) {
        const pairs: Array<[number, number]> = []
        for (let t = 0; t < best.length; t += 2) pairs.push([best[t], best[t + 1]])
        pairs.sort((a, b) => a[1] - b[1])
        best = []
        for (let t = 0; t < 3 && t < pairs.length; t++) best.push(pairs[t][0], pairs[t][1])
      }
      for (let t = 0; t < best.length; t += 2) {
        const j = best[t], d = best[t + 1]
        // A junction hop costs its distance plus a small turn penalty so the
        // route does not zig-zag through every stub it touches.
        const w = d / (MAX_MS * 0.5) + 0.35
        linkOf.push([i, j, w])
        deg[i]++; deg[j]++
      }
    }

    // Way endpoints: join each one to the closest point of a DIFFERENT road
    // within ENDPOINT_M, which is what stitches the split OSM ways back into
    // one drivable network.
    const rings = Math.ceil(ENDPOINT_M / CELL)
    for (let ri = 0; ri < net.roads.length; ri++) {
      const r = net.roads[ri]
      if (r.count < 2) continue
      for (const i of [roadBase[ri], roadBase[ri] + r.count - 1]) {
        const cx = Math.floor(this.xs[i] / CELL), cz = Math.floor(this.zs[i] / CELL)
        let bj = -1, bd = ENDPOINT_M
        for (let dx = -rings; dx <= rings; dx++) {
          for (let dz = -rings; dz <= rings; dz++) {
            const c = (cx + dx) * CELL_BIAS + (cz + dz)
            const start = this.cellStart.get(c)
            if (start === undefined) continue
            const count = cellCount.get(c)!
            for (let t = 0; t < count; t++) {
              const j = this.cellNodes[start + t]
              if (this.roadOf[j] === ri) continue
              const d = Math.hypot(this.xs[j] - this.xs[i], this.zs[j] - this.zs[i])
              if (d < bd) { bd = d; bj = j }
            }
          }
        }
        if (bj >= 0) {
          const w = bd / (MAX_MS * 0.5) + 0.5
          linkOf.push([i, bj, w])
          deg[i]++; deg[bj]++
        }
      }
    }

    // Pass 2: fill the CSR arrays.
    this.adjStart = new Int32Array(n + 1)
    for (let i = 0; i < n; i++) this.adjStart[i + 1] = this.adjStart[i] + deg[i]
    const total = this.adjStart[n]
    this.adjTo = new Int32Array(total)
    this.adjW = new Float32Array(total)
    const fill = this.adjStart.slice(0, n)
    const put = (a: number, b: number, w: number) => {
      const at = fill[a]++
      this.adjTo[at] = b
      this.adjW[at] = w
    }
    for (const [a, b, w] of roadEdges) { put(a, b, w); put(b, a, w) }
    for (const [a, b, w] of linkOf) { put(a, b, w); put(b, a, w) }

    this.gScore = new Float32Array(n)
    this.cameFrom = new Int32Array(n)
    this.stamp = new Int32Array(n)
  }

  get nodeCount() { return this.n }

  /** Node index closest to (x, z) within maxDist, or -1. */
  nearestNode(x: number, z: number, maxDist = 120): number {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL)
    const rings = Math.max(1, Math.ceil(maxDist / CELL))
    let best = -1, bestD = maxDist
    for (let r = 0; r <= rings; r++) {
      let found = false
      for (let dx = -r; dx <= r; dx++) {
        for (let dz = -r; dz <= r; dz++) {
          if (r > 0 && Math.abs(dx) !== r && Math.abs(dz) !== r) continue
          const c = (cx + dx) * CELL_BIAS + (cz + dz)
          const start = this.cellStart.get(c)
          if (start === undefined) continue
          const count = this.cellCount.get(c)!
          for (let t = start; t < start + count; t++) {
            const j = this.cellNodes[t]
            const d = Math.hypot(this.xs[j] - x, this.zs[j] - z)
            if (d < bestD) { bestD = d; best = j; found = true }
          }
        }
      }
      // One extra ring past the first hit guards against a neighbour closer
      // than the first ring's best.
      if (found && r >= 1) break
    }
    return best
  }

  /** Snap a map click onto the nearest road point (what the pin sits on). */
  snap(x: number, z: number, maxDist = 160): { x: number; z: number } | null {
    const i = this.nearestNode(x, z, maxDist)
    return i < 0 ? null : { x: this.xs[i], z: this.zs[i] }
  }

  /**
   * Shortest drive from (fx,fz) to (tx,tz). Both ends are snapped to the
   * network; the raw points are prepended/appended so the drawn line starts
   * at the player and ends at the pin.
   */
  route(fx: number, fz: number, tx: number, tz: number): RoadRoute | null {
    const a = this.nearestNode(fx, fz, 200)
    const b = this.nearestNode(tx, tz, 200)
    if (a < 0 || b < 0) return null
    const path = this.astar(a, b)
    if (!path) return null
    const points: Array<{ x: number; z: number }> = [{ x: fx, z: fz }]
    let length = 0
    let px = fx, pz = fz
    for (const i of path) {
      const x = this.xs[i], z = this.zs[i]
      length += Math.hypot(x - px, z - pz)
      points.push({ x, z })
      px = x; pz = z
    }
    length += Math.hypot(tx - px, tz - pz)
    points.push({ x: tx, z: tz })
    return { points, length }
  }

  /** Metres still to drive along `route` from the point nearest (x, z). */
  remaining(route: RoadRoute, x: number, z: number): number {
    const pts = route.points
    if (pts.length < 2) return 0
    let bi = 0, bd = Infinity
    for (let i = 0; i < pts.length; i++) {
      const d = (pts[i].x - x) ** 2 + (pts[i].z - z) ** 2
      if (d < bd) { bd = d; bi = i }
    }
    let left = 0
    for (let i = bi; i + 1 < pts.length; i++) {
      left += Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z)
    }
    return left
  }

  /** A* over the graph. Returns the node path (start…goal) or null. */
  private astar(a: number, b: number): number[] | null {
    if (a === b) return [a]
    const gen = ++this.gen
    const g = this.gScore
    const stamp = this.stamp
    const came = this.cameFrom
    const heapF = this.heapF
    const heapN = this.heapN
    heapF.length = 0
    heapN.length = 0
    const tx = this.xs[b], tz = this.zs[b]

    const push = (f: number, node: number) => {
      let i = heapF.length
      heapF.push(f); heapN.push(node)
      while (i > 0) {
        const p = (i - 1) >> 1
        if (heapF[p] <= heapF[i]) break
        ;[heapF[p], heapF[i]] = [heapF[i], heapF[p]]
        ;[heapN[p], heapN[i]] = [heapN[i], heapN[p]]
        i = p
      }
    }
    const pop = (): number => {
      const top = heapN[0]
      const lf = heapF.pop()!, ln = heapN.pop()!
      if (heapF.length) {
        heapF[0] = lf; heapN[0] = ln
        let i = 0
        for (;;) {
          const l = i * 2 + 1, r = l + 1
          let m = i
          if (l < heapF.length && heapF[l] < heapF[m]) m = l
          if (r < heapF.length && heapF[r] < heapF[m]) m = r
          if (m === i) break
          ;[heapF[m], heapF[i]] = [heapF[i], heapF[m]]
          ;[heapN[m], heapN[i]] = [heapN[i], heapN[m]]
          i = m
        }
      }
      return top
    }

    stamp[a] = gen
    g[a] = 0
    came[a] = -1
    push(Math.hypot(this.xs[a] - tx, this.zs[a] - tz) / MAX_MS, a)

    while (heapF.length) {
      const cur = pop()
      if (cur === b) {
        const out: number[] = []
        for (let i = b; i !== -1; i = came[i]) out.push(i)
        out.reverse()
        return out
      }
      const gc = g[cur]
      const astart = this.adjStart[cur], aend = this.adjStart[cur + 1]
      for (let e = astart; e < aend; e++) {
        const nb = this.adjTo[e]
        const ng = gc + this.adjW[e]
        if (stamp[nb] === gen && g[nb] <= ng) continue
        stamp[nb] = gen
        g[nb] = ng
        came[nb] = cur
        push(ng + Math.hypot(this.xs[nb] - tx, this.zs[nb] - tz) / MAX_MS, nb)
      }
    }
    return null
  }
}

let cached: RoadRouter | null = null
/** The shared router (built once, on the first GPS request). */
export function roadRouter(net: RoadNetwork): RoadRouter {
  if (!cached || cached.nodeCount === 0) cached = new RoadRouter(net)
  return cached
}
