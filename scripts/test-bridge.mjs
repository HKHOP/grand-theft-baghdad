#!/usr/bin/env node
/**
 * Drive a car up a REAL Baghdad bridge, headless.
 *
 * Loads the shipped road network + analytic terrain, rebuilds the same
 * ground() and bridge colliders the game uses, points the car at a bridge
 * chain and holds the throttle. Prints the profile (deck height, speed,
 * collisions) so a "momentum vanishes on the bridge" bug can be measured
 * instead of guessed.
 *
 * Run: node scripts/test-bridge.mjs [--verbose]
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    car: 'src/game/vehicle/Car.ts',
    net: 'src/game/world/RoadNetwork.ts',
    mesh: 'src/game/world/roadMesh.ts',
    terrain: 'src/game/world/terrain.ts',
    char: 'src/game/character/Character.ts',
  },
  outdir: outDir,
  absWorkingDir: root,
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node20',
  external: ['three'],
  logLevel: 'error',
  outExtension: { '.js': '.cjs' },
  // Vite `?url` asset imports → the real file path, so the loader can read it.
  plugins: [{
    name: 'asset-url',
    setup(b) {
      b.onResolve({ filter: /\?url$/ }, (args) => ({ path: args.path.replace(/\?url$/, ''), namespace: 'asset' }))
      b.onLoad({ filter: /.*/, namespace: 'asset' }, (args) => ({
        contents: `export default ${JSON.stringify(path.resolve(root, 'src/game/world', path.basename(args.path)))}`,
        loader: 'js',
      }))
    },
  }],
})

const require = createRequire(import.meta.url)
// node's fetch cannot read file:// — point it at the filesystem instead.
globalThis.fetch = async (url) => {
  const p = String(url).replace(/^file:\/\//, '')
  const buf = fs.readFileSync(p)
  return { ok: true, arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) }
}

const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { Car } = require(path.join(outDir, 'car.cjs'))
const THREE = require('three')
const { loadRoadNetwork, roadNetwork } = require(path.join(outDir, 'net.cjs'))
const { roadCollidersForChunk, bridgeHeightAt } = require(path.join(outDir, 'mesh.cjs'))
const { getTerrain, groundAt } = require(path.join(outDir, 'terrain.cjs'))
const { Character } = require(path.join(outDir, 'char.cjs'))

await loadRoadNetwork()
const net = roadNetwork()
const terrain = getTerrain()

// Same ground() as World.ts (bridge deck when you are on it, terrain otherwise).
// Only the locate step is cached — the height is evaluated per point, so the
// ramp stays a smooth slope instead of a 1 m staircase.
const { makeBridgeDeckFloor } = require(path.join(outDir, 'mesh.cjs'))
// The real World.ts floor sampler: highest deck at or below the body (decks
// can stack, and a deck overhead is a ceiling, not a floor).
const bridgeDeckAt = makeBridgeDeckFloor(terrain, net)
const ground = (x, z, refY = Infinity) => {
  const base = groundAt(terrain, x, z) + net.liftAt(x, z)
  const deck = bridgeDeckAt(x, z, refY)
  return deck > base ? deck : base
}
// Same surfaceKindAt as World.ts (a deck is a road, not the river under it).
const surfaceKindAt = (x, z, y) => {
  if (y !== undefined && bridgeDeckAt(x, z, y) > groundAt(terrain, x, z) + 0.4) return 'asphalt'
  if (terrain.meshHeightAt(x, z) < -0.35) return 'water'
  return net.liftAt(x, z) > 0 ? 'asphalt' : 'sand'
}

// --- stacked decks: a body on a lower span must not fall through it -------
let stackedBroken = 0
{
  const ids = []
  let checked = 0, bad = 0
  let worst = ''
  for (const r of net.roads) {
    if (!r.bridge) continue
    for (let i = r.start; i < r.start + r.count && checked < 400; i += 6) {
      const x = net.x(i), z = net.z(i)
      net.bridgeRoadsAt(x, z, ids)
      if (ids.length < 2) continue
      const hs = ids.map((ri) => bridgeHeightAt(net, terrain, ri, x, z)).sort((a, b) => a - b)
      const lo = hs[0], hi = hs[hs.length - 1]
      if (hi - lo < 1.5) continue
      checked++
      const onLo = ground(x, z, lo)
      const onHi = ground(x, z, hi)
      const base = groundAt(terrain, x, z) + net.liftAt(x, z)
      const under = ground(x, z, base)
      const stacked = hi - lo > 1.5 && lo > base + 0.6
      if (stacked && (Math.abs(onLo - lo) > 0.05 || Math.abs(onHi - hi) > 0.05 || Math.abs(under - base) > 0.05)) {
        bad++
        if (!worst) worst = `(${x.toFixed(0)},${z.toFixed(0)}) decks ${lo.toFixed(1)}/${hi.toFixed(1)} → ground lo ${onLo.toFixed(1)} hi ${onHi.toFixed(1)} under ${under.toFixed(1)} (base ${base.toFixed(1)})`
      }
    }
  }
  stackedBroken = bad
  console.log(`stacked-deck spots checked: ${checked}, broken: ${bad}${worst ? ' — ' + worst : ''}`)
  if (bad > 0) console.log('FAIL: a body on a lower deck must stand on it, not fall through to the upper one / the terrain')
}

// --- pick a bridge chain with a long straight run ------------------------
let best = null
for (let ri = 0; ri < net.roads.length; ri++) {
  const r = net.roads[ri]
  if (!r.bridge) continue
  const pts = []
  for (let i = r.start; i < r.start + r.count; i++) pts.push([net.x(i), net.z(i)])
  if (pts.length < 6) continue
  // Longest straight-ish stretch (turning < 12° over 60 m).
  let run = [pts[0]]
  for (let i = 1; i < pts.length; i++) {
    run.push(pts[i])
    if (run.length >= 4) {
      const [ax, az] = run[0], [bx, bz] = run[run.length - 1]
      if (Math.hypot(bx - ax, bz - az) > 90) {
        if (!best || run.length > best.count) best = { ri, pts: run.map((p) => p.slice()), count: run.length }
        break
      }
    }
  }
}
if (!best) { console.error('no bridge found in the road network'); process.exit(1) }
const road = net.roads[best.ri]
console.log(`bridge chain ${best.ri}: "${road.name}" width ${road.width} m, ${best.pts.length} pts, ` +
  `deck ${bridgeHeightAt(net, terrain, best.ri, best.pts[1][0], best.pts[1][1]).toFixed(1)} m over ` +
  `ground ${terrain.meshHeightAt(best.pts[1][0], best.pts[1][1]).toFixed(1)} m`)

// --- the colliders around the run (piers + parapets) --------------------
const cols = []
const seenChunk = new Set()
for (const [x, z] of best.pts) {
  const cx = Math.floor(x / 256), cz = Math.floor(z / 256)
  const k = `${cx},${cz}`
  if (seenChunk.has(k)) continue
  seenChunk.add(k)
  cols.push(...roadCollidersForChunk(terrain, net, cx, cz))
}
console.log(`colliders around the run: ${cols.length}`)

// --- drive it -------------------------------------------------------------
const _def = CONFIG.car.models.charger
const rig = {
  root: new THREE.Group(),
  tilt: new THREE.Group(),
  doors: _def.doors.map(() => new THREE.Group()),
  steer: new THREE.Group(),
  seats: _def.seats.map(() => new THREE.Group()),
  wheels: [],
  gripL: new THREE.Vector3(), gripR: new THREE.Vector3(), starter: new THREE.Vector3(),
  lights: { brake: [], head: [] },
  def: _def,
}
rig.root.add(rig.tilt, rig.steer)
rig.doors.forEach((d) => rig.tilt.add(d))
rig.seats.forEach((s) => rig.tilt.add(s))
const car = new Car(rig)
const [x0, z0] = best.pts[0]
const [x1, z1] = best.pts[1]
const yaw = Math.atan2(x1 - x0, z1 - z0)
car.placeAt(x0, z0, yaw, ground)
car.engineOn = true
car.speed = Number(process.env.SPEED ?? 30)

const DT = 1 / 60
const verbose = process.argv.includes('--verbose')
// Keep it on the road: pure-pursuit onto a point 20 m further along the
// bridge polyline (otherwise the car simply drives off the side).
const steerTo = () => {
  let bi = 0, bd = Infinity
  for (let i = 0; i < best.pts.length - 1; i++) {
    const [ax, az] = best.pts[i], [bx, bz] = best.pts[i + 1]
    const dx = bx - ax, dz = bz - az
    const l2 = dx * dx + dz * dz
    let t = l2 > 0 ? ((car.x - ax) * dx + (car.z - az) * dz) / l2 : 0
    t = Math.max(0, Math.min(1, t))
    const d = Math.hypot(car.x - (ax + dx * t), car.z - (az + dz * t))
    if (d < bd) { bd = d; bi = i + t }
  }
  let target = null
  let acc = 0
  for (let i = 0; i < best.pts.length - 1; i++) {
    const [ax, az] = best.pts[i], [bx, bz] = best.pts[i + 1]
    const len = Math.hypot(bx - ax, bz - az)
    if (i + 1 > bi + 0.0001) {
      if (acc + len >= 12) { target = [bx, bz]; break }
      acc += len
      target = [bx, bz]
    }
  }
  if (!target) return 0
  let err = Math.atan2(target[0] - car.x, target[1] - car.z) - car.yaw
  while (err > Math.PI) err -= Math.PI * 2
  while (err < -Math.PI) err += Math.PI * 2
  return Math.max(-1, Math.min(1, -err * 3.2 - car.yawRate * 0.25))
}
let minSpeed = car.speed
let stalls = 0
let steps = 0
let peakAir = 0
let airFrames = 0
let maxImpact = 0, hits = 0
for (let i = 0; i < 60 * 14; i++) {
  car.step(DT, { throttle: 1, steer: steerTo(), handbrake: false }, cols, ground, surfaceKindAt)
  steps++
  minSpeed = Math.min(minSpeed, car.speed)
  if (car.speed < 4) stalls++
  if (car.airborne) { airFrames++; peakAir = Math.max(peakAir, car.y - ground(car.x, car.z)) }
  if (car.lastHit) { maxImpact = Math.max(maxImpact, car.lastHit.impact); hits++ }
  if (verbose && i % 15 === 0) {
    console.log(`  t=${(i * DT).toFixed(2)} x=${car.x.toFixed(1)} z=${car.z.toFixed(1)} ` +
      `y=${car.y.toFixed(2)} surface=${ground(car.x, car.z).toFixed(2)} ` +
      `deck=${bridgeDeckAt(car.x, car.z, car.y) === -Infinity ? 'off' : bridgeDeckAt(car.x, car.z, car.y).toFixed(2)} ` +
      `v=${(car.speed * 3.6).toFixed(0)} km/h${car.airborne ? ' AIR' : ''} roll=${(car.rollAngle * 57.3).toFixed(0)} vy=${car.p.vy.toFixed(1)}${car.flipped ? ' FLIPPED' : ''}` +
      ` surf=${car.surface} skid=${car.skid.toFixed(2)}`)
  }
}
console.log(`bridge hits: ${hits}, max impact ${maxImpact.toFixed(1)} m/s`)
console.log(`after ${(steps * DT).toFixed(1)} s: ${(car.speed * 3.6).toFixed(0)} km/h, ` +
  `lowest speed ${(minSpeed * 3.6).toFixed(0)} km/h, frames under 4 m/s: ${stalls}, air ${airFrames} frames (peak ${peakAir.toFixed(2)} m)`)

// --- the ramp must be a SMOOTH slope, not a staircase ---------------------
// (the deck height used to be cached per metre: 20 cm steps every metre that
//  threw cars off the approach).
{
  let maxSlope = 0, prev = null, bad = 0
  const STEP = 0.25
  for (let i = 0; i + 1 < best.pts.length; i++) {
    const [ax, az] = best.pts[i], [bx, bz] = best.pts[i + 1]
    const len = Math.hypot(bx - ax, bz - az)
    for (let d = 0; d < len; d += STEP) {
      const t = d / len
      const h = bridgeDeckAt(ax + (bx - ax) * t, az + (bz - az) * t, Infinity)
      if (h === -Infinity) { prev = null; continue }
      if (prev !== null) {
        const slope = Math.abs(h - prev) / STEP
        maxSlope = Math.max(maxSlope, slope)
        if (slope > 0.45) { bad++; if (bad < 4) console.log(`   step at ${(ax + (bx - ax) * t).toFixed(1)}, ${(az + (bz - az) * t).toFixed(1)}: ${prev.toFixed(2)} → ${h.toFixed(2)} (${(slope * 100).toFixed(0)}%) ri=${net.bridgeRoadAt(ax + (bx - ax) * t, az + (bz - az) * t)}`) }
      }
      prev = h
    }
  }
  console.log(`ramp profile: max slope ${(maxSlope * 100).toFixed(0)}% over 25 cm samples, ${bad} stair steps`)
  if (bad > 0) { console.log('FAIL: the bridge ramp is stepped, not a slope'); process.exit(1) }
}
// --- on foot: standing on a lower deck with another one overhead ----------
let walkBroken = 0
{
  const ids = []
  let spot = null
  for (const r of net.roads) {
    if (!r.bridge) continue
    for (let i = r.start; i < r.start + r.count && !spot; i += 8) {
      const x = net.x(i), z = net.z(i)
      net.bridgeRoadsAt(x, z, ids)
      if (ids.length < 2) continue
      const hs = ids.map((ri) => bridgeHeightAt(net, terrain, ri, x, z)).sort((a, b) => a - b)
      if (hs[hs.length - 1] - hs[0] > 1.5 && hs[0] > groundAt(terrain, x, z) + 1) spot = { x, z, lo: hs[0], hi: hs[hs.length - 1] }
    }
  }
  if (!spot) {
    console.log('walk test: no stacked deck found (skipped)')
  } else {
    const char = new Character('WalkTest', 0x2e7d6b, [], ground, null)
    char.spawn(spot.x, spot.z, 0)
    char.position.y = spot.lo // stand on the LOWER span, upper deck overhead
    char.velocity.set(0, 0, 0)
    let minY = Infinity, maxY = -Infinity
    for (let i = 0; i < 180; i++) {
      char.step(1 / 60, new THREE.Vector3(0, 0, 0), false, false, false)
      minY = Math.min(minY, char.position.y)
      maxY = Math.max(maxY, char.position.y)
    }
    walkBroken = Math.abs(char.position.y - spot.lo) > 0.25 ? 1 : 0
    console.log(`walk test at (${spot.x.toFixed(0)},${spot.z.toFixed(0)}): decks ${spot.lo.toFixed(1)}/${spot.hi.toFixed(1)}, ` +
      `body y ${minY.toFixed(2)}..${maxY.toFixed(2)}, ended ${char.position.y.toFixed(2)} — ` +
      `${walkBroken ? 'FAIL (fell off the lower deck)' : 'OK'}`)
  }
}
if (stackedBroken > 0 || walkBroken > 0) process.exit(1)
console.log('bridge deck floor: OK')
