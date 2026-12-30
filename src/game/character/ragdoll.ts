import * as THREE from 'three'
import { CONFIG } from '../config'
import type { CharacterRig } from './buildCharacter'
import {
  colliderClosestXZ, colliderContainsXZ, colliderToLocal, type Vec2,
} from '../world/obb'
import type { BoxCollider } from '../world/types'

/**
 * GTA V-style "active" ragdoll — a small position-based (PBD) particle
 * skeleton rebuilt from the character rig at the moment it is knocked over.
 *
 * It is NOT a sack of potatoes: like GTA's Euphoria the body keeps muscle
 * tone and behaviours while it is off its feet —
 *   - torso stays a stiff braced frame (shoulders + pelvis constraints),
 *   - limbs are pulled toward a loose braced posture (elbows/knees bent),
 *   - falling fast it throws its hands toward the ground to break the fall,
 *   - it lands, slides a little (ground friction), and then gets back up.
 *
 * Velocity is derived from the solved positions each substep (XPBD style),
 * so contact + joint corrections feed back into the motion instead of
 * fighting it — that is what keeps a landing from whipping the torso over.
 *
 * The simulation is deliberately standalone (no rendering): the Character
 * steps it and then writes its bone directions onto the rig.
 */

/** Particle indices (a 15-joint skeleton: the rig's own pivots). */
export const RB = {
  pelvis: 0, chest: 1, head: 2,
  shL: 3, shR: 4, elL: 5, elR: 6, handL: 7, handR: 8,
  hipL: 9, hipR: 10, kneeL: 11, kneeR: 12, footL: 13, footR: 14,
} as const
const N = 15

interface Dist {
  a: number
  b: number
  /** Rest distance. */
  rest: number
  /** 0..1 stiffness (1 = rigid bone). */
  k: number
  /** Optional allowed range (joint limits: knees/elbows). */
  min?: number
  max?: number
}

const _v1 = new THREE.Vector3()
const _v2 = new THREE.Vector3()
const _v3 = new THREE.Vector3()
const _v4 = new THREE.Vector3()
const _v5 = new THREE.Vector3()
const _qA = new THREE.Quaternion()
const _qB = new THREE.Quaternion()
const _qC = new THREE.Quaternion()
const _qD = new THREE.Quaternion()
const _qE = new THREE.Quaternion()
const _qF = new THREE.Quaternion()
const _qG = new THREE.Quaternion()
const _qH = new THREE.Quaternion()
const _qI = new THREE.Quaternion()
const _qJ = new THREE.Quaternion()
const _m = new THREE.Matrix4()

const UP = new THREE.Vector3(0, 1, 0)
const _ragLocal: Vec2 = { x: 0, z: 0 }
const _ragClosest: Vec2 = { x: 0, z: 0 }

export class Ragdoll {
  readonly pos: THREE.Vector3[] = []
  readonly vel: THREE.Vector3[] = []
  /** Radius of each particle's collision sphere (m). */
  readonly rad: number[] = []
  private prev: THREE.Vector3[] = []
  private cons: Dist[] = []
  private active = false
  /** 0..1: how "awake" (muscle tone) the body still is — decays after landing. */
  private toneAwake = 1
  /** Seconds spent lying still (drives the get-up). */
  private stillT = 0
  /** Lying still: the body is asleep and no tone/muscle force is applied,
   *  so it cannot slowly crawl away on its own. Wakes on a new impulse. */
  asleep = false
  /** Time since the ragdoll started. */
  elapsed = 0
  /** True once it has been down long enough to stand back up. */
  ready = false
  /**
   * Downward speed (m/s) of the ground contact that happened in the last
   * step(), or 0. Feeds fall damage: the walk controller only sees its own
   * landings, and every fall long enough to hurt ends up in a ragdoll.
   */
  landImpact = 0
  /** Was the whole body off the ground before this substep? */
  private airborne = true
  /** Average speed of the body (m/s) — for tests and effects. */
  speed = 0
  private near: BoxCollider[] = []
  private nearT = 0
  private stillRef = new THREE.Vector3()
  private stillChk = 0
  /** Ground/box contact flags per particle for this substep (for friction). */
  private touching: boolean[] = []
  /** Downward pelvis speed at the start of the current substep. */
  private fallSpeed = 0
  private hint: THREE.Vector3[] = []

  /** Last written world orientation per bone, for the render rate limiter. */
  private prevQ = new Map<string, THREE.Quaternion>()

  constructor() {
    for (let i = 0; i < N; i++) {
      this.pos.push(new THREE.Vector3())
      this.vel.push(new THREE.Vector3())
      this.prev.push(new THREE.Vector3())
      this.rad.push(0.07)
      this.touching.push(false)
      this.hint.push(new THREE.Vector3())
    }
  }

  get running() { return this.active }

  /** Capture the character's current pose as the ragdoll's starting shape. */
  start(rig: CharacterRig, vel: THREE.Vector3) {
    this.airborne = true
    this.landImpact = 0
    rig.group.updateMatrixWorld(true)
    const wp = (o: THREE.Object3D, out: THREE.Vector3) => o.getWorldPosition(out)
    // --- particles from the live rig --------------------------------------
    wp(rig.hips, this.pos[RB.pelvis])
    wp(rig.chest, this.pos[RB.chest])
    wp(rig.head, this.pos[RB.head])
    wp(rig.armL, this.pos[RB.shL])
    wp(rig.armR, this.pos[RB.shR])
    wp(rig.foreL, this.pos[RB.elL])
    wp(rig.foreR, this.pos[RB.elR])
    wp(rig.handL, this.pos[RB.handL])
    wp(rig.handR, this.pos[RB.handR])
    wp(rig.legL, this.pos[RB.hipL])
    wp(rig.legR, this.pos[RB.hipR])
    wp(rig.shinL, this.pos[RB.kneeL])
    wp(rig.shinR, this.pos[RB.kneeR])
    wp(rig.ankleL, this.pos[RB.footL])
    wp(rig.ankleR, this.pos[RB.footR])

    // Radii (metres, on the 0.68× body).
    const R = this.rad
    R[RB.pelvis] = 0.12; R[RB.chest] = 0.13; R[RB.head] = 0.11
    R[RB.shL] = 0.06; R[RB.shR] = 0.06
    R[RB.elL] = 0.05; R[RB.elR] = 0.05
    R[RB.handL] = 0.045; R[RB.handR] = 0.045
    R[RB.hipL] = 0.075; R[RB.hipR] = 0.075
    R[RB.kneeL] = 0.06; R[RB.kneeR] = 0.06
    R[RB.footL] = 0.06; R[RB.footR] = 0.06

    // --- constraints from the captured distances ---------------------------
    this.cons.length = 0
    const d = (a: number, b: number, k = 1, min?: number, max?: number) => {
      this.cons.push({ a, b, rest: this.pos[a].distanceTo(this.pos[b]), k, min, max })
    }
    // Torso: rigid frame (pelvis + chest + both shoulders = a braced box).
    d(RB.pelvis, RB.chest)
    d(RB.chest, RB.shL); d(RB.chest, RB.shR)
    d(RB.shL, RB.shR)
    d(RB.pelvis, RB.shL); d(RB.pelvis, RB.shR)
    d(RB.chest, RB.head)
    d(RB.pelvis, RB.hipL); d(RB.pelvis, RB.hipR)
    d(RB.hipL, RB.hipR)
    // Arms: two bones + an elbow that cannot fold through itself.
    d(RB.shL, RB.elL); d(RB.elL, RB.handL)
    d(RB.shR, RB.elR); d(RB.elR, RB.handR)
    {
      const rest = this.pos[RB.shL].distanceTo(this.pos[RB.handL])
      const straight = this.pos[RB.shL].distanceTo(this.pos[RB.elL]) + this.pos[RB.elL].distanceTo(this.pos[RB.handL])
      d(RB.shL, RB.handL, 0.35, rest * 0.38, Math.min(rest, straight * 0.985))
      const restR = this.pos[RB.shR].distanceTo(this.pos[RB.handR])
      const straightR = this.pos[RB.shR].distanceTo(this.pos[RB.elR]) + this.pos[RB.elR].distanceTo(this.pos[RB.handR])
      d(RB.shR, RB.handR, 0.35, restR * 0.38, Math.min(restR, straightR * 0.985))
    }
    // Legs: thigh + shin, knees bend one way (hip→foot distance clamped).
    d(RB.hipL, RB.kneeL); d(RB.kneeL, RB.footL)
    d(RB.hipR, RB.kneeR); d(RB.kneeR, RB.footR)
    {
      const legL = this.pos[RB.hipL].distanceTo(this.pos[RB.kneeL]) + this.pos[RB.kneeL].distanceTo(this.pos[RB.footL])
      d(RB.hipL, RB.footL, 0.35, legL * 0.42, legL * 0.985)
      const legR = this.pos[RB.hipR].distanceTo(this.pos[RB.kneeR]) + this.pos[RB.kneeR].distanceTo(this.pos[RB.footR])
      d(RB.hipR, RB.footR, 0.35, legR * 0.42, legR * 0.985)
    }
    // Limbs must not pass through the torso / each other (soft repulsion).
    d(RB.handL, RB.chest, 0.25, 0.1)
    d(RB.handR, RB.chest, 0.25, 0.1)
    d(RB.footL, RB.footR, 0.2, 0.08)
    d(RB.handL, RB.handR, 0.2, 0.08)
    d(RB.kneeL, RB.kneeR, 0.15, 0.08)

    // --- state --------------------------------------------------------------
    for (let i = 0; i < N; i++) {
      this.vel[i].copy(vel)
      this.prev[i].copy(this.pos[i])
    }
    // A knock adds a little spin about the body's own axis (feels alive).
    const spin = 0.24
    for (let i = 0; i < N; i++) {
      _v1.copy(this.pos[i]).sub(this.pos[RB.pelvis])
      this.vel[i].x += -_v1.z * spin
      this.vel[i].z += _v1.x * spin
    }
    this.prevQ.clear()
    this.active = true
    this.ready = false
    this.elapsed = 0
    this.stillT = 0
    this.stillChk = 0
    this.stillRef.copy(this.pos[RB.pelvis])
    this.toneAwake = 1
    this.asleep = false
    this.speed = vel.length()
  }

  /** Wake the body up (it was hit again while lying down). */
  wake() {
    this.asleep = false
    this.stillT = 0
  }

  /** Push every particle (a fresh hit on a body that is already down). */
  shove(dx: number, dy: number, dz: number) {
    this.asleep = false
    this.stillT = 0
    for (const v of this.vel) { v.x += dx; v.y += dy; v.z += dz }
  }

  /** Advance the simulation. */
  step(dt: number, ground: (x: number, z: number, refY?: number) => number, colliders: readonly BoxCollider[]) {
    if (!this.active) return
    const C = CONFIG.ragdoll
    this.elapsed += dt
    this.landImpact = 0

    // Nearby world boxes (refresh a few times a second — the list is huge).
    this.nearT -= dt
    if (this.nearT <= 0) {
      this.nearT = 0.15
      this.near = []
      const px = this.pos[RB.pelvis].x, pz = this.pos[RB.pelvis].z
      for (const c of colliders) {
        if (c.minX - 1.5 > px || c.maxX + 1.5 < px || c.minZ - 1.5 > pz || c.maxZ + 1.5 < pz) continue
        this.near.push(c)
      }
    }

    // Asleep: the body is lying still — nothing to simulate until it is
    // touched again (this is what stops the muscle tone crawling it around).
    if (this.asleep) {
      this.speed = 0
      return
    }

    const sub = 2
    const h = dt / sub
    for (let s = 0; s < sub; s++) this.substep(h, C, ground)

    // --- settle detection ---------------------------------------------------
    // Muscle tone keeps the particles jittering slightly even when the body
    // is down, so stillness is measured from how far the pelvis actually
    // travels over a short window — not from the raw particle speed.
    let sp = 0
    for (let i = 0; i < N; i++) sp += this.vel[i].lengthSq()
    this.speed = Math.sqrt(sp / N)
    this.stillChk += dt
    if (this.stillChk >= 0.12) {
      const moved = this.pos[RB.pelvis].distanceTo(this.stillRef) / this.stillChk
      this.stillRef.copy(this.pos[RB.pelvis])
      this.stillChk = 0
      if (moved < C.stillSpeed) this.stillT += 0.12
      else this.stillT = 0
    }
    if (this.stillT > C.sleepTime) this.asleep = true
    if (this.stillT > C.stillTime || this.elapsed > C.maxTime) this.ready = true
    // The muscle "wakes up" again before getting up (GTA: a beat on the
    // ground, then the body pushes itself up).
    this.toneAwake = this.elapsed < C.maxTime ? Math.max(0.35, 1 - this.elapsed * 0.25) : 0.35
  }

  private substep(h: number, C: typeof CONFIG.ragdoll, ground: (x: number, z: number, refY?: number) => number) {
    const P = this.pos, V = this.vel, X0 = this.prev

    // --- behaviours (accelerations) ----------------------------------------
    const pelvis = P[RB.pelvis], chest = P[RB.chest]
    // body frame: up (pelvis→chest) and left/right shoulder line
    const up = _v1.copy(chest).sub(pelvis)
    if (up.lengthSq() < 1e-6) up.set(0, 1, 0)
    up.normalize()
    const xAxis = _v2.copy(P[RB.shR]).sub(P[RB.shL])
    xAxis.addScaledVector(up, -xAxis.dot(up))
    if (xAxis.lengthSq() < 1e-6) xAxis.set(1, 0, 0)
    xAxis.normalize()
    const fwd = _v3.crossVectors(xAxis, up).normalize()

    // Propensity to fall towards the ground: the head's clearance.
    const gyHead = ground(P[RB.head].x, P[RB.head].z, P[RB.head].y)
    const clearance = P[RB.head].y - gyHead
    const falling = V[RB.pelvis].y < -1.2

    // Muscle tone: limbs drift toward a loose braced shape while the torso
    // stays a rigid frame (GTA's "not a rag" feel).
    const tone = C.tone * this.toneAwake
    const toneDamp = C.toneDamp

    // The muscle tone holds the LIMBS in a braced shape, so its damping is
    // taken RELATIVE to the torso. Damping the limbs' absolute velocity acted
    // like a parachute: the bone constraints then dragged the whole body down
    // to an ~11 m/s terminal speed, so a fall from any height landed softly
    // (and took forever). Relative damping keeps the braced limbs and lets
    // the body keep falling at gravity's pace.
    const torsoV = V[RB.pelvis]
    const toneKeep = 1 - toneDamp * h
    const limbTone = (i: number, tx: number, ty: number, tz: number) => {
      const v = V[i]
      v.x += (tx - P[i].x) * tone * h
      v.y += (ty - P[i].y) * tone * h
      v.z += (tz - P[i].z) * tone * h
      v.x = torsoV.x + (v.x - torsoV.x) * toneKeep
      v.y = torsoV.y + (v.y - torsoV.y) * toneKeep
      v.z = torsoV.z + (v.z - torsoV.z) * toneKeep
    }

    // Arms: elbows tucked, hands slightly forward of the chest.
    const shL = P[RB.shL], shR = P[RB.shR], chestP = P[RB.chest]
    for (const side of [0, 1]) {
      const sh = side === 0 ? shL : shR
      const el = P[side === 0 ? RB.elL : RB.elR]
      const sx = side === 0 ? -1 : 1
      // Target elbow: out and down from the shoulder, slightly forward.
      limbTone(side === 0 ? RB.elL : RB.elR,
        sh.x + xAxis.x * 0.13 * sx + fwd.x * 0.05 - up.x * 0.14,
        sh.y + xAxis.y * 0.13 * sx + fwd.y * 0.05 - up.y * 0.14,
        sh.z + xAxis.z * 0.13 * sx + fwd.z * 0.05 - up.z * 0.14)
      // Target hand: in front of the chest (classic "brace" pose).
      limbTone(side === 0 ? RB.handL : RB.handR,
        el.x + fwd.x * 0.14 - up.x * 0.02 + xAxis.x * 0.05 * sx,
        el.y + fwd.y * 0.14 - up.y * 0.02 + xAxis.y * 0.05 * sx,
        el.z + fwd.z * 0.14 - up.z * 0.02 + xAxis.z * 0.05 * sx)
    }
    // Legs: knees bent, feet tucked a little under the hips.
    for (const side of [0, 1]) {
      const hip = P[side === 0 ? RB.hipL : RB.hipR]
      const kn = P[side === 0 ? RB.kneeL : RB.kneeR]
      limbTone(side === 0 ? RB.kneeL : RB.kneeR,
        hip.x + fwd.x * 0.12 - up.x * 0.26, hip.y + fwd.y * 0.12 - up.y * 0.26, hip.z + fwd.z * 0.12 - up.z * 0.26)
      limbTone(side === 0 ? RB.footL : RB.footR,
        kn.x - fwd.x * 0.1 - up.x * 0.22, kn.y - fwd.y * 0.1 - up.y * 0.22, kn.z - fwd.z * 0.1 - up.z * 0.22)
    }

    // Hinges: knees fold BACK (the knee stays on the front of the hip→foot
    // line) and elbows fold FORWARD (elbow behind the shoulder→hand line).
    // Applied as a velocity nudge, not a position jump, so it cannot fight
    // the distance solver or pump energy into the body.
    for (const side of [0, 1]) {
      const hip = P[side === 0 ? RB.hipL : RB.hipR]
      const kn = P[side === 0 ? RB.kneeL : RB.kneeR]
      const ft = P[side === 0 ? RB.footL : RB.footR]
      const front = _v1.copy(kn).sub(_v2.copy(hip).add(ft).multiplyScalar(0.5)).dot(fwd)
      if (front < 0.03) V[side === 0 ? RB.kneeL : RB.kneeR].addScaledVector(fwd, (0.03 - front) * C.hinge * h)
      const sh = P[side === 0 ? RB.shL : RB.shR]
      const el = P[side === 0 ? RB.elL : RB.elR]
      const hd = P[side === 0 ? RB.handL : RB.handR]
      const back = _v1.copy(el).sub(_v2.copy(sh).add(hd).multiplyScalar(0.5)).dot(fwd)
      if (back > -0.03) V[side === 0 ? RB.elL : RB.elR].addScaledVector(fwd, -(0.03 + back) * C.hinge * h)
    }

    // Brace: close to the ground and still falling → hands reach for it.
    if (falling && clearance < C.braceHeight) {
      const t = 1 - Math.max(0, clearance) / C.braceHeight
      for (const hi of [RB.handL, RB.handR]) {
        const gx = P[hi].x, gz = P[hi].z
        const gy = ground(gx, gz, P[hi].y) + 0.05
        V[hi].x += (gx - P[hi].x) * 6 * t * h
        V[hi].y += (gy - P[hi].y) * 14 * t * h
        V[hi].z += (gz - P[hi].z) * 6 * t * h
      }
    }

    // --- predict ------------------------------------------------------------
    const g = C.gravity
    for (let i = 0; i < N; i++) {
      V[i].y += g * h
      V[i].multiplyScalar(1 - C.airDamp * h)
      X0[i].copy(P[i])
      P[i].addScaledVector(V[i], h)
      this.touching[i] = false
    }

    // --- constraints (PBD, solved on positions) -----------------------------
    // Torso particles are heavier (they hold the frame), limbs are lighter.
    const W = (i: number) => (i === RB.pelvis || i === RB.chest ? 0.3 : 0.6)
    for (let it = 0; it < C.iterations; it++) {
      for (const c of this.cons) {
        const pa = P[c.a], pb = P[c.b]
        _v1.subVectors(pb, pa)
        const d = _v1.length()
        if (d < 1e-6) continue
        let target = c.rest
        if (c.max !== undefined && d > c.max) target = c.max
        if (c.min !== undefined && d < c.min) target = c.min
        const corr = ((d - target) / d) * c.k
        const wa = W(c.a), wb = W(c.b)
        const tot = wa + wb
        pa.addScaledVector(_v1, corr * (wa / tot))
        pb.addScaledVector(_v1, -corr * (wb / tot))
      }
      // Neck: the head cannot fold away from the spine (soft cone, applied
      // inside the solver so it bends rather than teleporting the head).
      {
        const cp = P[RB.chest], hd = P[RB.head], pv = P[RB.pelvis]
        const spine = _v1.copy(cp).sub(pv).normalize()
        const headV = _v2.copy(hd).sub(cp)
        const len = headV.length()
        if (len > 1e-5) {
          const dir = _v5.copy(headV).multiplyScalar(1 / len)
          const cosA = dir.dot(spine)
          const maxA = C.neckAngle
          if (cosA < Math.cos(maxA)) {
            const perp = dir.addScaledVector(spine, -cosA).normalize()
            dir.copy(spine).multiplyScalar(Math.cos(maxA)).addScaledVector(perp, Math.sin(maxA))
            _v4.copy(cp).addScaledVector(dir, len)
            _v2.copy(_v4).sub(hd).multiplyScalar(0.3 / C.iterations)
            hd.add(_v2)
            this.hint[RB.head].add(_v2)
          }
        }
      }
    }
    // Back the hint displacements out of the previous positions so they are
    // pose corrections only — no velocity, no energy pumped into the body.
    for (let i = 0; i < N; i++) {
      if (this.hint[i].lengthSq() > 0) {
        X0[i].add(this.hint[i])
        this.hint[i].set(0, 0, 0)
      }
    }

    // How fast the body was falling when it hit: the pelvis carries the body's
    // downward momentum, so its pre-collision velocity is the impact speed.
    this.fallSpeed = -V[RB.pelvis].y

    // --- collisions ---------------------------------------------------------
    for (let i = 0; i < N; i++) {
      const p = P[i], r = this.rad[i]
      // ground
      const gy = ground(p.x, p.z, p.y)
      if (p.y < gy + r) {
        p.y = gy + r
        this.touching[i] = true
      }
      // world boxes (walls, kerbs, buildings, cars) — sphere vs AABB/OBB
      for (const c of this.near) {
        const base = c.base ?? 0
        if (p.y + r < base || p.y - r > c.height) continue
        // top surface: treat as ground while we are above it
        if (colliderContainsXZ(c, p.x, p.z)) {
          if (p.y < c.height + r) {
            if (p.y > c.height - 0.25) {
              p.y = c.height + r
              this.touching[i] = true
            } else {
              // inside the wall body: push out through the nearest face
              const o = c.obb
              if (o) {
                colliderToLocal(c, p.x, p.z, _ragLocal)
                const dL = _ragLocal.x + o.hw, dR = o.hw - _ragLocal.x
                const dB = _ragLocal.z + o.hl, dF = o.hl - _ragLocal.z
                const m = Math.min(dL, dR, dB, dF)
                const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
                if (m === dL) { p.x -= co * (dL + r); p.z += si * (dL + r) }
                else if (m === dR) { p.x += co * (dR + r); p.z -= si * (dR + r) }
                else if (m === dB) { p.x -= si * (dB + r); p.z -= co * (dB + r) }
                else { p.x += si * (dF + r); p.z += co * (dF + r) }
              } else {
                const dL = p.x - c.minX, dR = c.maxX - p.x
                const dB = p.z - c.minZ, dF = c.maxZ - p.z
                const m = Math.min(dL, dR, dB, dF)
                if (m === dL) p.x = c.minX - r
                else if (m === dR) p.x = c.maxX + r
                else if (m === dB) p.z = c.minZ - r
                else p.z = c.maxZ + r
              }
            }
          }
          continue
        }
        colliderClosestXZ(c, p.x, p.z, _ragClosest)
        const dx = p.x - _ragClosest.x, dz = p.z - _ragClosest.z
        const d2 = dx * dx + dz * dz
        if (d2 < r * r && d2 > 1e-9) {
          const d = Math.sqrt(d2)
          p.x = _ragClosest.x + (dx / d) * r
          p.z = _ragClosest.z + (dz / d) * r
          this.touching[i] = true
        }
      }
    }

    // --- landing impact -----------------------------------------------------
    // Any particle touching is a contact; the ONE that ends an airborne
    // stretch is the landing, and its impact speed is the fall damage input.
    let grounded = false
    for (let i = 0; i < N; i++) if (this.touching[i]) { grounded = true; break }
    if (grounded && this.airborne) this.landImpact = Math.max(this.landImpact, this.fallSpeed)
    this.airborne = !grounded

    // --- velocities from the solved positions (XPBD) ------------------------
    // Constraint + contact corrections now feed back into the velocity, so
    // the body absorbs a landing instead of fighting it.
    const inv = 1 / h
    const maxV = C.maxSpeed
    for (let i = 0; i < N; i++) {
      V[i].copy(P[i]).sub(X0[i]).multiplyScalar(inv)
      // HORIZONTAL speed cap: a body flung sideways faster than this can step
      // into a wall box and be pushed out the far face ("bounced to the other
      // side"). Vertical is left alone so real falls keep their speed.
      const hs = Math.hypot(V[i].x, V[i].z)
      if (hs > maxV) {
        const k = maxV / hs
        V[i].x *= k
        V[i].z *= k
      }
      if (this.touching[i]) {
        // dry friction on the contact: scrub the horizontal slide
        const fr = Math.max(0, 1 - C.groundFriction * h)
        V[i].x *= fr
        V[i].z *= fr
        if (V[i].y < 0) V[i].y = -V[i].y * C.restitution
      }
    }
  }

  /**
   * Write the simulated skeleton onto the rig: place the root at the pelvis
   * and aim every bone at its particle partner (twist left alone). Orientations
   * are rate-limited to `maxRate` so a hard landing cannot whip the body round.
   */
  writeToRig(rig: CharacterRig, dt: number) {
    const P = this.pos
    const C = CONFIG.ragdoll
    const limit = (o: THREE.Object3D, target: THREE.Quaternion, out: THREE.Quaternion) => {
      const key = o.uuid
      let prev = this.prevQ.get(key)
      if (!prev) { prev = target.clone(); this.prevQ.set(key, prev) }
      const ang = prev.angleTo(target)
      const maxA = C.maxRate * Math.max(dt, 1e-4)
      if (ang > maxA && ang > 1e-5) {
        // step toward the target and KEEP that as the new reference, or the
        // limiter would crawl from the same stale pose forever
        prev.slerp(target, maxA / ang)
        out.copy(prev)
      } else {
        prev.copy(target)
        out.copy(target)
      }
      return out
    }

    // Pelvis frame from the HIP line, torso frame from the SHOULDER line —
    // the two can twist against each other, so the spine has to be solved
    // separately or the legs hang off a twisted frame.
    const up = _v1.copy(P[RB.chest]).sub(P[RB.pelvis]).normalize()
    const xHip = _v2.copy(P[RB.hipR]).sub(P[RB.hipL])
    xHip.addScaledVector(up, -xHip.dot(up))
    if (xHip.lengthSq() < 1e-6) xHip.set(1, 0, 0)
    xHip.normalize()
    const fwd = _v3.crossVectors(xHip, up).normalize()
    _m.makeBasis(xHip, up, fwd)
    _qA.setFromRotationMatrix(_m)
    const qRoot = limit(rig.group, _qA, _qJ)

    rig.group.quaternion.copy(qRoot)
    rig.group.position.copy(P[RB.pelvis])
      .sub(_v1.copy(rig.hips.position).applyQuaternion(qRoot))
    rig.hips.quaternion.identity()

    // Aim a bone: rotate its rest direction (in the parent's frame) onto the
    // particle direction, then convert the world rotation to a local one.
    const bone = (
      o: THREE.Object3D, parentQ: THREE.Quaternion,
      dir: THREE.Vector3, restDir: THREE.Vector3, out: THREE.Quaternion,
    ) => {
      if (dir.lengthSq() < 1e-8) return out.copy(parentQ)
      const restWorld = _v4.copy(restDir).applyQuaternion(parentQ)
      _qB.setFromUnitVectors(restWorld, dir)
      _qC.copy(_qB).multiply(parentQ)                    // target world orientation
      limit(o, _qC, out)
      o.quaternion.copy(parentQ).invert().multiply(out)  // → local
      return out
    }

    const nUp = UP
    const nDown = _v3.set(0, -1, 0)
    const qSpine = _qD, qNeck = _qE, qArm = _qF, qLeg = _qG

    // Spine: full orientation from the shoulder line + TORSO direction
    // (pelvis→chest, not pelvis→head — a tilted head must never bend the
    // whole torso; the neck aims separately below).
    const upTorso = _v1.copy(P[RB.chest]).sub(P[RB.pelvis]).normalize()
    const xSh = _v4.copy(P[RB.shR]).sub(P[RB.shL])
    xSh.addScaledVector(upTorso, -xSh.dot(upTorso))
    if (xSh.lengthSq() < 1e-6) xSh.set(1, 0, 0)
    xSh.normalize()
    const fwdSh = _v5.crossVectors(xSh, upTorso).normalize()
    _m.makeBasis(xSh, upTorso, fwdSh)
    _qC.setFromRotationMatrix(_m)
    limit(rig.spine, _qC, qSpine)
    rig.spine.quaternion.copy(qRoot).invert().multiply(qSpine)

    // neck / head (bones point +Y in their local space)
    const headDir = _v2.copy(P[RB.head]).sub(P[RB.chest]).normalize()
    bone(rig.neck, qSpine, headDir, nUp, qNeck)
    bone(rig.head, qNeck, headDir, nUp, _qH)

    // arms (bones point −Y)
    bone(rig.armL, qSpine, _v1.copy(P[RB.elL]).sub(P[RB.shL]).normalize(), nDown, qArm)
    bone(rig.foreL, qArm, _v1.copy(P[RB.handL]).sub(P[RB.elL]).normalize(), nDown, _qH)
    bone(rig.armR, qSpine, _v1.copy(P[RB.elR]).sub(P[RB.shR]).normalize(), nDown, qArm)
    bone(rig.foreR, qArm, _v1.copy(P[RB.handR]).sub(P[RB.elR]).normalize(), nDown, _qH)

    // legs (bones point −Y)
    bone(rig.legL, qRoot, _v1.copy(P[RB.kneeL]).sub(P[RB.hipL]).normalize(), nDown, qLeg)
    bone(rig.shinL, qLeg, _v1.copy(P[RB.footL]).sub(P[RB.kneeL]).normalize(), nDown, _qH)
    bone(rig.ankleL, _qH, _v1.copy(P[RB.footL]).sub(P[RB.kneeL]).normalize(), nDown, _qI)
    bone(rig.legR, qRoot, _v1.copy(P[RB.kneeR]).sub(P[RB.hipR]).normalize(), nDown, qLeg)
    bone(rig.shinR, qLeg, _v1.copy(P[RB.footR]).sub(P[RB.kneeR]).normalize(), nDown, _qH)
    bone(rig.ankleR, _qH, _v1.copy(P[RB.footR]).sub(P[RB.kneeR]).normalize(), nDown, _qI)

    rig.group.updateMatrixWorld(true)
  }

  /** Is the body lying on a surface (ready to get up)? */
  get canGetUp() { return this.ready }

  /** Pelvis world position (for the camera / get-up bookkeeping). */
  get center(): THREE.Vector3 { return this.pos[RB.pelvis] }

  stop() {
    this.active = false
    this.ready = false
  }
}
