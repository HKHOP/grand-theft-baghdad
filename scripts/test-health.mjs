#!/usr/bin/env node
/**
 * Headless checks for character health (real Character + Ragdoll, no browser):
 *   - the damage curves: 0 below the safe speed, the full bar at the lethal one
 *   - falling from a low roof costs a little, a long drop kills
 *   - every fall long enough to hurt goes through the ragdoll, so the ragdoll's
 *     landing impact has to be what charges the health
 *   - a car hit is charged for the CAR's speed, not the knock impulse
 *   - a nudge (a crawling car) is free, a fast hit is fatal
 *   - the immunity window stops one crash from eating the bar in one frame
 *   - spawn() (the respawn path) restores the bar
 *
 * Run: node scripts/test-health.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-health')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    char: 'src/game/character/Character.ts',
    health: 'src/game/character/health.ts',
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
})

const require = createRequire(import.meta.url)
const THREE = require('three')
const { CONFIG } = require(path.join(outDir, 'cfg.cjs'))
const { Character } = require(path.join(outDir, 'char.cjs'))
const { Health, fallDamageFor, carDamageFor } = require(path.join(outDir, 'health.cjs'))

const DT = 1 / 60
const fmt = (n, d = 1) => Number(n).toFixed(d)
let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}
const wish = new THREE.Vector3()
const mkChar = () => {
  const c = new Character('Tester', 0x2e7d6b, [], () => 0, null)
  c.spawn(0, 0, 0)
  return c
}
/** Drop a body from `h` metres above flat ground and run it until it settles. */
function drop(h) {
  const ch = mkChar()
  ch.group.position.set(0, h, 0)
  ch.position.set(0, h, 0)
  ch.velocity.set(0, 0, 0)
  let ragdolled = false
  let peakFall = 0
  for (let i = 0; i < 60 * 12; i++) {
    ch.step(DT, wish, false, false)
    if (ch.ragdolling) {
      ragdolled = true
      peakFall = Math.max(peakFall, -ch.rag.vel[0].y)
    } else {
      peakFall = Math.max(peakFall, -ch.velocity.y)
    }
  }
  return { hp: ch.health.hp, damage: ch.health.max - ch.health.hp, ragdolled, peakFall, cause: ch.health.lastHit.cause }
}

console.log('\n1. damage curves (CONFIG.health)')
{
  const H = CONFIG.health
  check('no damage at or below the safe fall speed', fallDamageFor(H.fallSafeSpeed) === 0,
    `${H.fallSafeSpeed} m/s → ${fmt(fallDamageFor(H.fallSafeSpeed))} hp`)
  check('a fall at the lethal speed takes the whole bar', fallDamageFor(H.fallLethalSpeed) === H.max,
    `${H.fallLethalSpeed} m/s → ${fmt(fallDamageFor(H.fallLethalSpeed))} hp`)
  const mid = fallDamageFor((H.fallSafeSpeed + H.fallLethalSpeed) / 2)
  check('halfway between the two is half the bar', Math.abs(mid - H.max / 2) < 0.01, `${fmt(mid)} hp`)
  check('car damage is 0 at a crawl and lethal at speed',
    carDamageFor(H.carSafeSpeed) === 0 && carDamageFor(H.carLethalSpeed) === H.max,
    `${H.carSafeSpeed} → 0, ${H.carLethalSpeed} → ${fmt(carDamageFor(H.carLethalSpeed))}`)
  check('the fall curve rises with speed', fallDamageFor(16) > fallDamageFor(13) && fallDamageFor(24) > fallDamageFor(16),
    `13 m/s ${fmt(fallDamageFor(13))} · 16 ${fmt(fallDamageFor(16))} · 24 ${fmt(fallDamageFor(24))}`)
}

console.log('\n2. falling from height')
{
  const hop = drop(1.5)
  check('a 1.5 m hop is free', hop.damage === 0, `${fmt(hop.damage)} hp`)
  const roof = drop(6)
  const mid = drop(16)
  const tall = drop(40)
  console.log(`      6 m: −${fmt(roof.damage)} hp (ragdoll ${roof.ragdolled}) · 16 m: −${fmt(mid.damage)} hp · 40 m: −${fmt(tall.damage)} hp (dead: ${tall.hp <= 0})`)
  check('a 6 m fall costs a little', roof.damage > 0 && roof.damage < 35, `−${fmt(roof.damage)} hp`)
  check('a 16 m fall costs a lot but is survivable', mid.damage > roof.damage && mid.hp > 0, `−${fmt(mid.damage)} hp, ${fmt(mid.hp)} left`)
  check('a 40 m fall is fatal', tall.hp <= 0, `${fmt(tall.hp)} hp`)
  check('the damage came from the landing, not from a car', mid.cause === 'fall')
  check('every damaging fall went through the ragdoll', roof.ragdolled && mid.ragdolled && tall.ragdolled)
  // The ragdoll's muscle tone damps limbs RELATIVE to the torso; damping their
  // absolute velocity acted like a parachute (11 m/s terminal — every fall
  // landed softly). A 40 m drop has to reach roughly sqrt(2·18·40) ≈ 38 m/s.
  console.log(`      peak fall speed: 6 m ${fmt(roof.peakFall)} · 16 m ${fmt(mid.peakFall)} · 40 m ${fmt(tall.peakFall)} m/s`)
  check('terminal velocity is not capped low (the body keeps falling at gravity\'s pace)',
    tall.peakFall > 26 && mid.peakFall > 18, `40 m drop: ${fmt(tall.peakFall)} m/s`)
  check('fall speed grows with height', tall.peakFall > mid.peakFall && mid.peakFall > roof.peakFall)
}

console.log('\n3. car hits')
{
  const carHit = (speed) => {
    const ch = mkChar()
    // Cars.knockCharacter passes the scaled impulse + the car's own speed.
    ch.knock(speed * 0.9, 0, Math.min(1, speed / 14), speed)
    return { hp: ch.health.hp, damage: ch.health.max - ch.health.hp, ragdoll: ch.ragdolling }
  }
  const crawl = carHit(3)
  const slow = carHit(9)
  const fast = carHit(16)
  const ram = carHit(24)
  console.log(`      3 m/s: −${fmt(crawl.damage)} · 9 m/s: −${fmt(slow.damage)} · 16 m/s: −${fmt(fast.damage)} · 24 m/s: −${fmt(ram.damage)}`)
  check('a crawling car does not hurt', crawl.damage === 0, `−${fmt(crawl.damage)} hp`)
  check('a slow hit hurts a little', slow.damage > 0 && slow.damage < 40, `−${fmt(slow.damage)} hp`)
  check('a fast hit hurts a lot', fast.damage > slow.damage, `−${fmt(fast.damage)} hp`)
  check('a full-speed ram is fatal', ram.hp <= 0, `${fmt(ram.hp)} hp`)
  check('the damage is charged for the car speed, not the knock impulse',
    Math.abs(slow.damage - carDamageFor(9)) < 1e-9, `${fmt(slow.damage)} vs curve ${fmt(carDamageFor(9))}`)
}

console.log('\n4. immunity window')
{
  const h = new Health()
  const first = h.damageCar(14)
  const second = h.damageCar(14)
  check('a second hit inside the window is ignored', first > 0 && second === 0, `${fmt(first)} then ${fmt(second)} hp`)
  for (let i = 0; i < Math.ceil(CONFIG.health.invulnTime * 60) + 2; i++) h.tick(DT)
  const third = h.damageCar(14)
  check('after the window another hit lands again', third > 0, `${fmt(third)} hp after ${CONFIG.health.invulnTime} s`)
  const fenix = new Health()
  check('a hit that empties the bar leaves it dead', fenix.damageCar(40) > 0 && fenix.dead && fenix.hp === 0)
  check('a dead body takes no further damage', fenix.damageFall(40) === 0)
}

console.log('\n5. respawn restores health + a clean body')
{
  const ch = mkChar()
  ch.knock(30, 0, 1, 40)
  check('the bar is empty after a fatal hit', ch.health.dead, `${fmt(ch.health.hp)} hp`)
  // Multiplayer: the host streams the death so a client can run its own
  // death screen + slow motion.
  check('a dead body network pose is flagged dead', ch.pose().dead === true)
  ch.spawn(0, 0, 0) // what respawn() does
  check('spawn() refills it', ch.health.hp === ch.health.max && !ch.health.dead, `${fmt(ch.health.hp)} hp`)
  check('the respawned pose is not flagged dead', ch.pose().dead !== true)

  // The ragdoll writes quaternions onto EVERY bone; the walk animation only
  // drives the joints it knows. Without wiping the rig on spawn a body that
  // died mid-tumble respawned with its head still thrown back.
  const bonesOf = (c) => [c.rig.hips, c.rig.spine, c.rig.neck, c.rig.head, c.rig.armL, c.rig.armR,
    c.rig.foreL, c.rig.foreR, c.rig.legL, c.rig.legR, c.rig.shinL, c.rig.shinR, c.rig.ankleL, c.rig.ankleR]
  const fresh = mkChar()
  for (let i = 0; i < 120; i++) fresh.step(DT, wish, false, false)
  const refQ = bonesOf(fresh).map((b) => b.quaternion.clone())
  const dead = mkChar()
  dead.goRagdoll(2, 0, 1.5)
  for (let i = 0; i < 90; i++) dead.step(DT, wish, false, false)
  dead.spawn(0, 0, 0)
  for (let i = 0; i < 120; i++) dead.step(DT, wish, false, false)
  let worst = 0
  bonesOf(dead).forEach((b, i) => { worst = Math.max(worst, b.quaternion.angleTo(refQ[i]) * 180 / Math.PI) })
  check('the respawned body poses exactly like a fresh one (no ragdoll leftovers)', worst < 3,
    `worst bone off by ${fmt(worst, 1)}° (was 45° at the neck)`)
}

console.log(failures === 0 ? '\nALL HEALTH CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
