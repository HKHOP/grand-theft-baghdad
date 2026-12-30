#!/usr/bin/env node
/**
 * Headless checks for the GPS router (world/roadRouter.ts) against the REAL
 * Baghdad road network:
 *   - the graph is built once and quickly
 *   - a route follows the roads (longer than the straight line, no teleport
 *     jumps between consecutive points) instead of cutting across buildings
 *   - the same trip is not absurdly long (the A* is choosing sensible roads)
 *   - routing across the Tigris goes over a bridge
 *   - snapping a click lands on a road, and `remaining()` counts down
 *   - an unreachable target (middle of nowhere) returns null, never hangs
 *
 * Run: node scripts/test-gps.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-gps')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    net: 'src/game/world/RoadNetwork.ts',
    router: 'src/game/world/roadRouter.ts',
    terrain: 'src/game/world/terrain.ts',
    tigris: 'src/game/world/tigris.ts',
    gps: 'src/game/hud/Gps.ts',
  },
  outdir: outDir,
  absWorkingDir: root,
  bundle: true,
  // ESM + splitting so every entry shares ONE RoadNetwork module instance
  // (the GPS keeps its own reference to the loaded network).
  format: 'esm',
  splitting: true,
  platform: 'node',
  target: 'node20',
  external: ['three'],
  logLevel: 'error',
  plugins: [{
    name: 'asset-url',
    setup(b) {
      b.onResolve({ filter: /\?url$/ }, (a) => ({ path: a.path.replace(/\?url$/, ''), namespace: 'asset' }))
      b.onLoad({ filter: /.*/, namespace: 'asset' }, (a) => ({
        contents: `export default ${JSON.stringify(path.resolve(root, 'src/game/world', path.basename(a.path)))}`,
        loader: 'js',
      }))
    },
  }],
})

fs.writeFileSync(path.join(outDir, 'package.json'), '{"type":"module"}')
const load = (f) => import(pathToFileURL(path.join(outDir, f)).href)
const require = createRequire(import.meta.url)
globalThis.fetch = async (url) => {
  const p = String(url).replace(/^file:\/\//, '')
  const buf = fs.readFileSync(p)
  return { ok: true, arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) }
}

const { loadRoadNetwork, roadNetwork } = await load('net.js')
const { RoadRouter } = await load('router.js')
const { riverInfoAt } = await load('tigris.js')

await loadRoadNetwork()
const net = roadNetwork()

let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}
const fmt = (n, d = 0) => Number(n).toFixed(d)

console.log('\n1. graph build')
const t0 = Date.now()
const router = new RoadRouter(net)
const buildMs = Date.now() - t0
let pts = 0
for (const r of net.roads) pts += r.count
check('the graph is built from every road point', router.nodeCount === pts, `${router.nodeCount} nodes of ${pts} points`)
check('the build stays inside a frame budget', buildMs < 1500, `${buildMs} ms`)

console.log('\n2. a route along the roads')
// Spawn (Tahrir area) to the road point ~2 km away (an actual street node,
// the way a map click that hits a road behaves).
const SX = 10, SZ = 60
let TX = 0, TZ = 0, bestOff = Infinity
for (let ri = 0; ri < net.roads.length; ri++) {
  const r = net.roads[ri]
  for (let i = r.start; i < r.start + r.count; i += 3) {
    const x = net.x(i), z = net.z(i)
    const off = Math.abs(Math.hypot(x - SX, z - SZ) - 2000)
    if (off < bestOff) { bestOff = off; TX = x; TZ = z }
  }
}
const t1 = Date.now()
const route = router.route(SX, SZ, TX, TZ)
const routeMs = Date.now() - t1
check('a route is found', !!route, route ? '' : 'no path')
if (route) {
  const straight = Math.hypot(TX - SX, TZ - SZ)
  check('it is longer than the straight line (it follows roads)', route.length > straight * 1.02,
    `${fmt(route.length)} m vs ${fmt(straight)} m straight`)
  // Baghdad's grid + a handful of bridges means real detours: measured
  // ratios over the city run 2–3× for a 2 km hop. Just catch a runaway path.
  check('it is not absurdly long (sensible roads chosen)', route.length < straight * 4.5,
    `${fmt(route.length / straight)}× the straight line`)
  // Every interior point is an exact vertex of the road network (the route is
  // built from graph nodes, never interpolated across buildings). Hops can be
  // long: OSM ways are simplified, so one straight road may have vertices
  // hundreds of metres apart.
  let maxJump = 0, notNode = 0
  for (let i = 0; i < route.points.length; i++) {
    const p = route.points[i]
    if (i > 0 && i < route.points.length - 1) {
      const sn = router.snap(p.x, p.z, 0.6)
      if (!sn || Math.hypot(sn.x - p.x, sn.z - p.z) > 0.5) notNode++
    }
    if (i + 1 < route.points.length) {
      maxJump = Math.max(maxJump, Math.hypot(route.points[i + 1].x - p.x, route.points[i + 1].z - p.z))
    }
  }
  check('every route vertex is a road-network node (no straight-line shortcuts)', notNode === 0,
    `${notNode} off-network points of ${route.points.length}`)
  // OSM ways are simplified: one straight motorway run can be ~1 km between
  // vertices, so this only catches a genuinely broken jump.
  check('no absurd hop in the path', maxJump < 1600, `longest hop ${fmt(maxJump)} m`)
  check('the route starts at the player and ends at the target',
    Math.hypot(route.points[0].x - SX, route.points[0].z - SZ) < 0.01 &&
    Math.hypot(route.points[route.points.length - 1].x - TX, route.points[route.points.length - 1].z - TZ) < 0.01)
  check('routing is fast enough for a click', routeMs < 400, `${routeMs} ms, ${route.points.length} points`)
  // The interior points are road nodes by construction; check they really sit
  // on asphalt (a road within its half width).
  const ids = []
  let offRoad = 0, checked = 0
  for (let i = 1; i + 1 < route.points.length; i += Math.max(1, Math.floor(route.points.length / 40))) {
    const p = route.points[i]
    checked++
    net.bridgeRoadsAt(p.x, p.z, ids)
    if (ids.length === 0 && net.liftAt(p.x, p.z) <= 0) {
      // liftAt skips bridges, so check the road bounds directly.
      let on = false
      for (const ri of net.roadsInChunk(Math.floor(p.x / 256), Math.floor(p.z / 256))) {
        const r = net.roads[ri]
        if (p.x < r.minX - r.width || p.x > r.maxX + r.width || p.z < r.minZ - r.width || p.z > r.maxZ + r.width) continue
        on = true
        break
      }
      if (!on) offRoad++
    }
  }
  check('route points sit on the road network', offRoad === 0, `${offRoad} of ${checked} samples off-road`)
  // remaining() counts down along the route
  const r0 = router.remaining(route, SX, SZ)
  const mid = route.points[Math.floor(route.points.length / 2)]
  const r1 = router.remaining(route, mid.x, mid.z)
  check('remaining distance counts down along the route', r0 > r1 && r1 > 0,
    `${fmt(r0)} m at the start → ${fmt(r1)} m halfway`)
}

console.log('\n3. crossing the Tigris uses a bridge')
{
  // Pick a point on each bank near the same z, then route between them.
  let from = null, to = null
  for (let z = -3000; z <= 3000 && !from; z += 200) {
    for (let x = -4000; x <= 4000; x += 100) {
      const a = riverInfoAt(x, z)
      if (a.side > 0 && a.dist < a.half + 60 && a.dist > a.half + 20) { from = { x, z }; break }
    }
  }
  for (let z = from ? from.z : 0; z <= 4000 && !to; z += 200) {
    for (let x = -4000; x <= 4000; x += 100) {
      const b = riverInfoAt(x, z)
      if (b.side < 0 && b.dist < b.half + 60 && b.dist > b.half + 20) { to = { x, z }; break }
    }
  }
  const r = from && to ? router.route(from.x, from.z, to.x, to.z) : null
  const ids = []
  let overBridge = 0
  if (r) for (const p of r.points) if (net.bridgeRoadsAt(p.x, p.z, ids).length) overBridge++
  check('a bank-to-bank route exists', !!r, from && to ? `(${from.x},${from.z}) → (${to.x},${to.z})` : 'could not pick banks')
  check('and it actually runs over a bridge', overBridge > 0, `${overBridge} route points on bridge decks`)
}

console.log('\n4. GPS state (set → follow → arrive)')
{
  const { Gps } = await load('gps.js')
  const gps = new Gps()
  const okSet = gps.setWaypoint(TX, TZ, SX, SZ)
  check('a map click sets a destination and routes to it', okSet && !!gps.waypoint && !!gps.route,
    gps.waypoint ? `pin at (${fmt(gps.waypoint.x)},${fmt(gps.waypoint.z)})` : 'no pin')
  check('the pin is snapped onto a road', !!router.snap(gps.waypoint.x, gps.waypoint.z, 1),
    'a click in a building lands on the nearest street')
  check('the distance starts at the route length', Math.abs(gps.remaining - gps.route.length) < 1,
    `${fmt(gps.remaining)} m`)
  // Standing still: the route is kept, the distance is unchanged.
  for (let i = 0; i < 30; i++) gps.update(1 / 60, SX, SZ)
  check('standing still keeps the route', !!gps.route && gps.remaining > 0, `${fmt(gps.remaining)} m`)
  // Walk up to the destination: the destination clears on arrival.
  const last = gps.route.points[gps.route.points.length - 1]
  for (let i = 0; i < 200 && gps.waypoint; i++) gps.update(1 / 60, last.x, last.z)
  check('arriving at the pin clears the destination', gps.waypoint === null && gps.route === null)
  // Clearing by hand
  gps.setWaypoint(TX, TZ, SX, SZ)
  gps.clear()
  check('clear() drops the destination and the route', !gps.waypoint && !gps.route && gps.remaining === 0)
}

console.log('\n5. snapping and misses')
{
  const s = router.snap(SX, SZ)
  check('a click snaps to the nearest road point', !!s)
  const nowhere = router.route(17000, 17000, -17000, -17000)
  check('a target with no road nearby returns null (no hang)', nowhere === null)
}

console.log(failures === 0 ? '\nALL GPS CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
