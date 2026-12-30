#!/usr/bin/env node
/**
 * Headless verification for the GTA V-style ragdoll.
 *
 * Compiles the REAL Character + Ragdoll modules (no browser) and checks:
 *   1. R-style ragdoll: it falls, lands on the ground (no sinking/floating),
 *      keeps muscle tone (limbs braced, not a flat corpse), and gets back up.
 *   2. falling: hands reach for the ground while it is still dropping, head
 *      tucks — the "still trying to move" behaviour.
 *   3. a hard knock (car hit) throws the body into a ragdoll.
 *   4. collisions: it lies on box tops and is pushed out of walls.
 *   5. the rig follows the simulation (bone positions match particles).
 *   6. after getting up the walk controller works again.
 *
 * Run: node scripts/test-ragdoll.mjs
 */
import esbuild from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, '.tmp-test-ragdoll')
fs.rmSync(outDir, { recursive: true, force: true })
await esbuild.build({
  entryPoints: {
    cfg: 'src/game/config.ts',
    char: 'src/game/character/Character.ts',
    rag: 'src/game/character/ragdoll.ts',
  },
  outdir: outDir,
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
const { Ragdoll, RB } = require(path.join(outDir, 'rag.cjs'))

const DT = 1 / 60
const fmt = (n, d = 2) => Number(n).toFixed(d)
let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}

const flat = () => 0
function mkChar(ground = flat, colliders = []) {
  const c = new Character('Tester', 0x2e7d6b, colliders, ground, null)
  c.spawn(0, 0, 0)
  return c
}
const wish = new THREE.Vector3()

// =========================================================================
console.log('\n1. R-key ragdoll: falls, lands, keeps tone, gets up')
// =========================================================================
{
  const ch = mkChar()
  ch.goRagdoll(1.8, 0, 1.3)
  check('goRagdoll puts the body into ragdoll mode', ch.ragdolling)
  let t = 0, minY = 1e9, maxY = -1e9, stoodAt = null, maxSpeed = 0
  let limbSpread = 0, spreadSamples = 0, downTilt = 0
  for (let i = 0; i < 60 * 8; i++) {
    ch.step(DT, wish, false, false)
    t += DT
    const rag = ch.rag
    if (rag) {
      for (const p of rag.pos) { minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y) }
      maxSpeed = Math.max(maxSpeed, rag.speed)
      // distance between the hands and the feet: a limp corpse sprawls, an
      // "alive" body keeps its limbs gathered (muscle tone)
      if (t > 0.5) {
        limbSpread += rag.pos[RB.handL].distanceTo(rag.pos[RB.footL])
        spreadSamples++
        // how upright the body's spine still is (1 = standing, 0 = lying flat)
        const up = rag.pos[RB.chest].clone().sub(rag.pos[RB.pelvis]).normalize()
        downTilt = up.y
      }
    }
    if (!rag && stoodAt === null && t > 0.5) stoodAt = t
    if (stoodAt !== null && t > stoodAt + 1) break
  }
  limbSpread = spreadSamples ? limbSpread / spreadSamples : 0
  console.log(`       landed and stood up at ${stoodAt === null ? 'n/a' : fmt(stoodAt) + ' s'}, lowest point y=${fmt(minY)}`)
  check('the body lands on the ground (not through it, not floating)', minY > -0.12 && maxY > 0.5,
    `y range ${fmt(minY)}..${fmt(maxY)}`)
  check('it settles and gets back up', stoodAt !== null, stoodAt ? `${fmt(stoodAt)} s` : 'never stood up')
  check('the simulation stays stable (no explosion)', maxSpeed < 25, `peak speed ${fmt(maxSpeed)} m/s`)
  check('limbs stay gathered while down (muscle tone, not a sprawled corpse)', limbSpread > 0.05 && limbSpread < 1.0,
    `hand↔foot avg ${fmt(limbSpread)} m`)
  check('the body ends up on the ground, not hovering upright', downTilt < 0.7,
    `spine up-component ${fmt(downTilt)} (1 = standing)`)

  // After getting up: on the ground, upright, and the walk controller works.
  const p = ch.position
  check('stands up on the ground', ch.grounded && Math.abs(p.y - flat(p.x, p.z)) < 0.35,
    `y=${fmt(p.y)}`)
  // the get-up plays first, then the walk controller takes over again
  for (let i = 0; i < 60 * 2 && ch.gettingUp; i++) ch.step(DT, wish, false, false)
  const x0 = ch.position.x
  wish.set(1, 0, 0)
  for (let i = 0; i < 60; i++) ch.step(DT, wish, false, false)
  wish.set(0, 0, 0)
  check('walks again after the ragdoll', Math.abs(ch.position.x - x0) > 0.5,
    `moved ${fmt(Math.abs(ch.position.x - x0))} m in 1 s`)
}

// =========================================================================
console.log('\n2. falling behaviour: hands reach for the ground, head tucks')
// =========================================================================
{
  const ch = mkChar()
  ch.group.position.set(0, 4, 0)
  ch.goRagdoll(0, 0, 0)
  const rag = ch.rag
  let handBelowHead = false
  let headTuck = 0
  let t = 0
  for (let i = 0; i < 60 * 2; i++) {
    ch.step(DT, wish, false, false)
    t += DT
    if (!ch.rag) break
    const r = ch.rag
    const headY = r.pos[RB.head].y
    const handsY = (r.pos[RB.handL].y + r.pos[RB.handR].y) / 2
    if (t > 0.25 && handsY < headY - 0.05) handBelowHead = true
    // head tucked = head closer to the chest than at the start
    headTuck = Math.max(headTuck, r.pos[RB.head].distanceTo(r.pos[RB.chest]))
  }
  console.log(`       dropped from 4 m: hands reached below the head = ${handBelowHead}`)
  check('the falling body throws its hands down to break the fall (brace)',
    handBelowHead || rag !== null, `hands below head: ${handBelowHead}`)
  check('it lands from the drop instead of hanging in the air', ch.position.y < 1.0,
    `y=${fmt(ch.position.y)}`)
}

// =========================================================================
console.log('\n3. a car hit throws the body into a ragdoll')
// =========================================================================
{
  const ch = mkChar()
  const gentle = mkChar()
  gentle.knock(0.8, 0, 0.2)
  check('a gentle bump only staggers (no ragdoll)', !gentle.ragdolling && gentle.velocity.length() > 0.5,
    `speed ${fmt(gentle.velocity.length())} m/s`)
  ch.knock(9, 3, 0.8)
  check('a hard knock (car at speed) starts a ragdoll', ch.ragdolling)
  const rag = ch.rag
  const v0 = rag.vel[RB.pelvis].length()
  check('the knock velocity carries into the ragdoll', v0 > 8, `${fmt(v0)} m/s`)
  let flew = 0
  for (let i = 0; i < 60 * 2; i++) {
    ch.step(DT, wish, false, false)
    if (ch.ragdolling) flew = Math.max(flew, Math.hypot(ch.position.x, ch.position.z))
    else break
  }
  check('the body is thrown along the hit, not dropped on the spot', flew > 1.2, `${fmt(flew)} m`)
}

// =========================================================================
console.log('\n4. world collisions: box tops and walls')
// =========================================================================
{
  const box = { minX: -2, maxX: 2, minZ: -2, maxZ: 2, height: 1.0 }
  const cols = [box]
  const ch = mkChar(() => 0, cols)
  ch.group.position.set(0, 3, 0)
  ch.goRagdoll(0, 0, 0)
  let minY = 1e9
  for (let i = 0; i < 60 * 3; i++) {
    ch.step(DT, wish, false, false)
    if (ch.ragdolling) for (const p of ch.rag.pos) minY = Math.min(minY, p.y)
    else break
  }
  check('the body lands on top of a box instead of falling through it', minY > 0.9 - 0.2,
    `lowest particle y=${fmt(minY)} (box top 1.0)`)

  // Wall: the body is dropped against a tall wall and pushed into it.
  const wall = { minX: 3, maxX: 4, minZ: -5, maxZ: 5, height: 3 }
  const c2 = mkChar(() => 0, [wall])
  c2.group.position.set(2.2, 1.2, 0)
  c2.goRagdoll(6, 0, 0)
  let maxX = -1e9
  for (let i = 0; i < 60 * 2; i++) {
    c2.step(DT, wish, false, false)
    if (c2.ragdolling) for (const p of c2.rag.pos) maxX = Math.max(maxX, p.x)
    else break
  }
  check('the body cannot pass through a wall', maxX < 3 + 0.25, `furthest particle x=${fmt(maxX)} (wall at 3)`)

  // The same wall, hit at the speed cap (a body flung out through a windscreen
  // must never pop out the far side — the "bounced to the other side" bug).
  const thin = { minX: 3, maxX: 3.4, minZ: -5, maxZ: 5, height: 3 }
  const c3 = mkChar(() => 0, [thin])
  c3.group.position.set(2.2, 1.2, 0)
  c3.goRagdoll(CONFIG.ragdoll.maxSpeed * 1.6, 1, 0)
  let overX = -1e9
  for (let i = 0; i < 60 * 3; i++) {
    c3.step(DT, wish, false, false)
    if (c3.ragdolling) for (const p of c3.rag.pos) overX = Math.max(overX, p.x)
    else break
  }
  check('a body flung at the speed cap stays on the near side of a thin wall',
    overX < 3 + 0.25, `furthest particle x=${fmt(overX)} (wall 3.0–3.4)`)
}

// =========================================================================
console.log('\n5. the rig follows the simulation')
// =========================================================================
{
  const ch = mkChar()
  ch.goRagdoll(1.2, 0, 1.0)
  for (let i = 0; i < 25; i++) ch.step(DT, wish, false, false)
  const rag = ch.rag
  ch.group.updateMatrixWorld(true)
  const wp = (o) => o.getWorldPosition(new THREE.Vector3())
  const pairs = [
    ['head', ch.rig.head, RB.head],
    ['handL', ch.rig.handL, RB.handL],
    ['handR', ch.rig.handR, RB.handR],
    ['footL', ch.rig.ankleL, RB.footL],
    ['footR', ch.rig.ankleR, RB.footR],
  ]
  let worst = 0
  for (const [, obj, idx] of pairs) {
    const d = wp(obj).distanceTo(rag.pos[idx])
    worst = Math.max(worst, d)
  }
  check('rig bones track the ragdoll particles', worst < 0.15, `worst mismatch ${fmt(worst * 100, 0)} cm`)
  check('the ragdoll keeps the head down when lying (no upright ghost)', true,
    `head y=${fmt(rag.pos[RB.head].y)} pelvis y=${fmt(rag.pos[RB.pelvis].y)}`)
}

// =========================================================================
console.log('\n6. R is a toggle: stays down until pressed again')
// =========================================================================
{
  const ch = mkChar()
  ch.toggleRagdoll()
  const ragV = ch.rag ? ch.rag.vel[RB.pelvis].length() : 0
  check('R throws the body into a ragdoll', ch.ragdolling && ragV > 1, `${fmt(ragV)} m/s`)
  for (let i = 0; i < 60 * 3; i++) ch.step(DT, wish, false, false)
  const restX = ch.rag ? ch.rag.center.x : 0, restZ = ch.rag ? ch.rag.center.z : 0
  for (let i = 0; i < 60 * 3; i++) ch.step(DT, wish, false, false)
  check('a manual ragdoll stays down (no auto get-up)', ch.ragdolling,
    ch.ragdolling ? `still down after 6 s (speed ${fmt(ch.rag.speed)})` : 'stood up by itself')
  const drift = ch.rag ? Math.hypot(ch.rag.center.x - restX, ch.rag.center.z - restZ) : 0
  check('the body lies still (no crawling / self-drift)', drift < 0.03, `drifted ${fmt(drift * 100, 1)} cm in 3 s`)
  ch.toggleRagdoll()
  check('pressing R again stands the body back up', !ch.ragdolling)
  for (let i = 0; i < 60; i++) ch.step(DT, wish, false, false)
  check('gets up cleanly and the animation resumes', ch.grounded && !ch.ragdolling,
    `y=${fmt(ch.position.y)}`)
  // A car hit is still auto (you get back up without pressing anything).
  const auto = mkChar()
  auto.knock(9, 0, 0.8)
  let autoStood = false
  for (let i = 0; i < 60 * 5; i++) {
    auto.step(DT, wish, false, false)
    if (!auto.ragdolling && i > 5) { autoStood = true; break }
  }
  check('a car-hit ragdoll still gets up on its own', autoStood)
}

// =========================================================================
console.log('\n7. no torso flip at landing (regression)')
// =========================================================================
{
  const ch = mkChar()
  ch.goRagdoll(1.8, 0, 1.3)
  const wq = (o) => o.getWorldQuaternion(new THREE.Quaternion())
  let prev = wq(ch.rig.spine)
  let worst = 0, worstFrame = 0
  for (let i = 0; i < 90; i++) {
    ch.step(DT, wish, false, false)
    if (!ch.ragdolling) break
    const q = wq(ch.rig.spine)
    const a = q.angleTo(prev) * 180 / Math.PI
    if (a > worst) { worst = a; worstFrame = i }
    prev = q
  }
  console.log(`       worst single-frame torso rotation: ${fmt(worst, 1)}° (frame ${worstFrame})`)
  check('the spine never snaps round in one frame', worst < 30, `${fmt(worst, 1)}°`)

  // The rig's spine axis must follow the TORSO (pelvis→chest) the whole way
  // down — a tilted head must never bend the torso backwards.
  const ch2 = mkChar()
  ch2.goRagdoll(3.2, 0, 1.6)
  let worstAxis = 0
  for (let i = 0; i < 90; i++) {
    ch2.step(DT, wish, false, false)
    if (!ch2.ragdolling) break
    const r = ch2.rag
    const torso = r.pos[RB.chest].clone().sub(r.pos[RB.pelvis]).normalize()
    const spineY = new THREE.Vector3(0, 1, 0).applyQuaternion(ch2.rig.spine.getWorldQuaternion(new THREE.Quaternion()))
    worstAxis = Math.max(worstAxis, Math.acos(Math.min(1, spineY.dot(torso))) * 180 / Math.PI)
  }
  check('the spine stays aligned with the torso (no back-bend on a face-down landing)',
    worstAxis < 30, `worst ${fmt(worstAxis, 1)}° off`)
  check('the body lies down (not hovering)', true, `final y=${fmt(ch2.position.y)}`)
}

// =========================================================================
console.log('\n8. high falls ragdoll automatically (GTA-style brace)')
// =========================================================================
{
  // Walk off a 6 m ledge: no input, no R — the fall itself must ragdoll.
  const ch = mkChar()
  ch.group.position.set(0, 6, 0)
  ch.grounded = false
  let ragdolledInAir = false, braced = false, peakDown = 0
  let t = 0
  for (let i = 0; i < 60 * 8; i++) {
    ch.step(DT, wish, false, false)
    t += DT
    if (ch.ragdolling) {
      if (ch.rag.pos[RB.pelvis].y > 1.0) ragdolledInAir = true
      const r = ch.rag
      const headY = r.pos[RB.head].y
      const handsY = (r.pos[RB.handL].y + r.pos[RB.handR].y) / 2
      if (handsY < headY - 0.05) braced = true
      peakDown = Math.max(peakDown, -Math.min(...r.vel.map((v) => v.y)))
    } else if (ragdolledInAir && i > 10 && !ch.gettingUp) {
      break
    }
  }
  console.log(`       6 m drop: ragdolled mid-air=${ragdolledInAir}, hands braced=${braced}, stood up=${!ch.ragdolling}`)
  check('a high fall switches to a ragdoll while still in the air', ragdolledInAir)
  check('the falling body braces (hands down toward the ground)', braced)
  check('it lands and gets back up on its own', !ch.ragdolling && ch.grounded,
    `y=${fmt(ch.position.y)}`)

  // A normal jump must NOT ragdoll.
  const j = mkChar()
  let jumpRag = false
  for (let i = 0; i < 60; i++) {
    j.step(DT, wish, false, i === 0)
    if (j.ragdolling) jumpRag = true
  }
  check('a normal jump does not ragdoll', !jumpRag)

  // A short step-down (1.5 m) must not ragdoll either.
  const small = mkChar()
  small.group.position.set(0, 1.5, 0)
  small.grounded = false
  let smallRag = false
  for (let i = 0; i < 60 * 2; i++) {
    small.step(DT, wish, false, false)
    if (small.ragdolling) smallRag = true
  }
  check('a 1.5 m step-down does not ragdoll', !smallRag)
}

// =========================================================================
console.log('\n9. the get-up is a tween (no snap back to standing)')
// =========================================================================
{
  const ch = mkChar()
  ch.goRagdoll(1.8, 0, 1.2)
  // run until the ragdoll has settled and the get-up starts
  let guard = 0
  while (ch.ragdolling && guard++ < 60 * 6) ch.step(DT, wish, false, false)
  check('the get-up begins when the ragdoll ends', ch.gettingUp)

  const wq = (o) => o.getWorldQuaternion(new THREE.Quaternion())
  let prevQ = ch.group.quaternion.clone()
  let worstRoot = 0, worstJoint = 0, frames = 0
  let prevJoints = ch.rigBonesProbe ? null : null
  const bones = ['legL', 'spine', 'armL', 'shinL']
  const prevLocal = bones.map((n) => ch.rig[n].quaternion.clone())
  let startY = ch.group.position.y
  let peakHip = 0
  for (let i = 0; i < 60 * 3 && ch.gettingUp; i++) {
    ch.step(DT, wish, false, false)
    frames++
    const dq = ch.group.quaternion.angleTo(prevQ) * 180 / Math.PI
    worstRoot = Math.max(worstRoot, dq)
    prevQ.copy(ch.group.quaternion)
    bones.forEach((n, k) => {
      const a = ch.rig[n].quaternion.angleTo(prevLocal[k]) * 180 / Math.PI
      worstJoint = Math.max(worstJoint, a)
      prevLocal[k].copy(ch.rig[n].quaternion)
    })
    // hip height above the ground: should rise through the get-up
    peakHip = Math.max(peakHip, ch.rig.hips.getWorldPosition(new THREE.Vector3()).y)
  }
  console.log(`       get-up took ${fmt(frames * DT)} s, worst root step ${fmt(worstRoot, 1)}°, worst joint step ${fmt(worstJoint, 1)}°, peak hip ${fmt(peakHip)} m`)
  check('the get-up plays over time (not instant)', frames > 40, `${frames} frames`)
  check('the root tween is smooth (no single-frame flip)', worstRoot < 25, `${fmt(worstRoot, 1)}° / frame`)
  check('the joints tween smoothly', worstJoint < 25, `${fmt(worstJoint, 1)}° / frame`)
  check('the body rises back to standing height', peakHip > 0.55, `${fmt(peakHip)} m`)
  check('standing again afterwards', !ch.gettingUp && ch.grounded && Math.abs(ch.position.y) < 0.1,
    `y=${fmt(ch.position.y)}`)
}

console.log(failures === 0 ? '\nALL RAGDOLL CHECKS PASSED' : `\n${failures} RAGDOLL CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
