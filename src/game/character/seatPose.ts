import * as THREE from 'three'
import { CONFIG, driverSeatIndex, type CarModelDef } from '../config'
import type { CharacterRig } from './buildCharacter'

/**
 * The seated-driver pose: a scripted replacement for the procedural gait
 * while a vehicle owns the character. Everything here is expressed as joint
 * angles in the SAME rig the walk cycle uses, so the two blend cleanly
 * (Character.animate() computes the normal pose first, then this pose is
 * mixed on top by `blend` — no snapping, no separate skeleton).
 *
 * The arms are solved, not hand-authored: a 2-link IK (shoulder + elbow)
 * puts each hand on a real point of the car — the steering rim (which the
 * hands ride as the wheel turns) and the dash START button.
 */
export interface SeatPoseParams {
  /** 0 = whatever the normal rig pose is, 1 = fully seated driver. */
  blend: number
  /** 0..1 knees-up tuck while climbing through the doorway. */
  tuck: number
  /** 0 = right hand on the steering rim, 1 = on the START button. */
  reach: number
  /** 0..1 forearm roll (the key twist) at the button. */
  twist: number
  /** Steering-wheel angle (rad) — the hands turn with the rim. */
  steer: number
  /** Extra forward torso lean (rad) — reaching for the dash. */
  lean: number
  /** false = passenger: hands rest on the lap instead of the steering rim. */
  driver?: boolean
  /** 0..1: one arm reaches for a door handle (works seated AND standing). */
  doorReach?: number
  /** The handle point, in the character root's local space. */
  doorTarget?: THREE.Vector3 | null
  /** Which rig arm does it: 'L' = the −X arm, 'R' = the +X arm. */
  doorArm?: 'L' | 'R'
  /** Side lean of the torso toward the door (rad, signed) — seated reach. */
  doorLean?: number
}

/** Root-local hand targets + limb lengths, derived once from config. */
export interface SeatRig {
  /** Hand targets in the character root's local space (root = car seat). */
  gripL: THREE.Vector3
  gripR: THREE.Vector3
  starter: THREE.Vector3
  /** Steering-wheel centre + axis, root-local (for the hands riding the rim). */
  wheelCenter: THREE.Vector3
  wheelAxis: THREE.Vector3
  /** Arm segment lengths (already × bodyScale, like the rig). */
  l1: number
  l2: number
}

export function makeSeatRig(def?: CarModelDef): SeatRig {
  // The model's own anchors (each car has its own seat, wheel and rim).
  const A = def ?? CONFIG.car.anchors
  const ds = A.seats[driverSeatIndex(A)]
  const seat = new THREE.Vector3(ds.x, ds.y, ds.z)
  const axis = new THREE.Vector3(...A.steerAxis).normalize()
  const centre = new THREE.Vector3(A.steer.x, A.steer.y, A.steer.z)
  // The wheel plane's two in-plane axes (e1 = car-left, e2 = up the rim).
  const e1 = new THREE.Vector3(1, 0, 0)
  // In-plane "up": perpendicular to both the wheel's left-right axis and
  // its spin axis. (axis × e1 tilts with the column, which is why a grip
  // at 24° sits above the hub rather than level with it.)
  const e2 = axis.clone().cross(e1).normalize()
  if (e2.y < 0) e2.negate()
  const onRim = (deg: number) => {
    const a = (deg * Math.PI) / 180
    return centre.clone()
      .addScaledVector(e1, Math.cos(a) * A.steerRim)
      .addScaledVector(e2, Math.sin(a) * A.steerRim)
  }
  const BS = CONFIG.player.bodyScale
  return {
    gripL: onRim(A.gripL).sub(seat),
    gripR: onRim(A.gripR).sub(seat),
    starter: new THREE.Vector3(A.starter.x, A.starter.y, A.starter.z).sub(seat),
    wheelCenter: centre.sub(seat),
    wheelAxis: axis,
    l1: 0.3 * BS, // shoulder → elbow (buildArm)
    l2: 0.31 * BS, // elbow → hand anchor
  }
}

const _t = new THREE.Vector3()
const _t2 = new THREE.Vector3()
const _q = new THREE.Quaternion()

/** Hand position in the spine's space for a given (shoulder x/z, elbow x). */
function handOffset(rx: number, rz: number, frx: number, l1: number, l2: number, out: THREE.Vector3) {
  const c1 = Math.cos(rx), s1 = Math.sin(rx)
  const cz = Math.cos(rz), sz = Math.sin(rz)
  const cf = Math.cos(frx), sf = Math.sin(frx)
  const reach = l1 + l2 * cf
  out.set(
    sz * reach,
    -reach * cz * c1 + l2 * sf * s1,
    -reach * cz * s1 - l2 * sf * c1,
  )
  return out
}

/**
 * 2-link arm IK into a target given in the SPINE's local space, returned as
 * (shoulder.x, shoulder.z, elbow.x) radians. Coordinate descent on the exact
 * forward kinematics above — 3 DOF, 40 sweeps, sub-millimetre at this scale,
 * and it cannot diverge (every step keeps the best error seen).
 */
function solveArm(
  shoulderPos: THREE.Vector3, target: THREE.Vector3,
  l1: number, l2: number,
  out: { rx: number; rz: number; frx: number },
) {
  let rx = out.rx, rz = out.rz, frx = out.frx
  const err = (a: number, b: number, c: number) => {
    handOffset(a, b, c, l1, l2, _t)
    _t.add(shoulderPos)
    const dx = _t.x - target.x, dy = _t.y - target.y, dz = _t.z - target.z
    return dx * dx + dy * dy + dz * dz
  }
  let best = err(rx, rz, frx)
  let step = 0.5
  for (let i = 0; i < 40 && best > 1e-7; i++) {
    let improved = false
    for (const [k, s] of [[0, step], [0, -step], [1, step], [1, -step], [2, step], [2, -step]] as const) {
      const a = rx + (k === 0 ? s : 0)
      const b = rz + (k === 1 ? s : 0)
      const c = frx + (k === 2 ? s : 0)
      // Keep the joints inside human ranges. The elbow is a hinge that
      // only folds ONE way: in this rig a negative forearm angle brings the
      // hand forward/in (the walk cycle's arms bend to about -0.9).
      if (b > 1.5 || b < -1.5 || c > 0.35 || c < -2.25 || a > 2.4 || a < -2.4) continue
      const e = err(a, b, c)
      if (e < best) { best = e; rx = a; rz = b; frx = c; improved = true }
    }
    if (!improved) step *= 0.55
    if (step < 1e-4) break
  }
  out.rx = rx; out.rz = rz; out.frx = frx
}

// Warm-start store (per side) so consecutive frames converge in a few sweeps.
const armSeed = {
  L: { rx: -0.9, rz: 0.2, frx: 0.7 },
  R: { rx: -0.9, rz: -0.2, frx: 0.7 },
}
// Its own warm start: the door hand and the steering hand must not share one,
// or each frame's solve would start from the other pose and wobble.
const doorSeed = {
  L: { rx: -0.9, rz: 0.2, frx: 0.7 },
  R: { rx: -0.9, rz: -0.2, frx: 0.7 },
}

const _shoulder = new THREE.Vector3()
const _target = new THREE.Vector3()
const _arm = new THREE.Vector3()

/**
 * Mix the seated driver pose onto the rig. Called at the very end of
 * Character.animate(), after the gait/collision/rate-limit passes, so it is
 * the last word on joint angles — and blended by `blend` so the transition
 * from the standing pose (and back out again) is continuous.
 */
export function applySeatPose(rig: CharacterRig, p: SeatPoseParams, s: SeatRig) {
  const k = THREE.MathUtils.clamp(p.blend, 0, 1)
  const doorReach = THREE.MathUtils.clamp(p.doorReach ?? 0, 0, 1)
  if (k > 0.0005) applySeatedBody(rig, p, s, k)
  // The door hand runs independently of the seat blend: the same reach is
  // used seated (inner handle) and standing outside (outer handle).
  if (doorReach > 0.001 && p.doorTarget) {
    const side: 'L' | 'R' = p.doorArm ?? (p.doorTarget.x >= 0 ? 'R' : 'L')
    solveHand(rig, side, p.doorTarget, s, side === 'L' ? rig.armL : rig.armR, doorReach, 0, doorSeed)
  }
}

/** The seated body itself (pelvis, legs, head, and the driver's hands). */
function applySeatedBody(rig: CharacterRig, p: SeatPoseParams, s: SeatRig, k: number) {
  const mix = (obj: THREE.Object3D, axis: 'x' | 'y' | 'z', target: number) => {
    obj.rotation[axis] += (target - obj.rotation[axis]) * k
  }

  // --- torso + legs ------------------------------------------------------
  const lean = p.lean
  const tuck = p.tuck
  // Pelvis tips back a touch when seated; the spine pays for the reach lean.
  mix(rig.hips, 'x', THREE.MathUtils.lerp(-0.07, -0.16, tuck))
  mix(rig.spine, 'x', lean + 0.06 + 0.3 * tuck)
  mix(rig.spine, 'z', 0)
  mix(rig.spine, 'y', 0)

  // Thighs forward, knees bent, feet on the floor / pedals — with the knees
  // drawn up by `tuck` while climbing through the doorway.
  const thigh = THREE.MathUtils.lerp(-1.34, -1.66, tuck)
  const knee = THREE.MathUtils.lerp(1.16, 1.92, tuck)
  mix(rig.legL, 'x', thigh)
  mix(rig.legR, 'x', thigh)
  mix(rig.legL, 'z', 0.1 * (1 - tuck * 0.6))
  mix(rig.legR, 'z', -0.1 * (1 - tuck * 0.6))
  mix(rig.shinL, 'x', knee)
  mix(rig.shinR, 'x', knee)
  // Soles level with the floor (ankle = -(thigh + shin)), toes slightly out.
  const ankle = -(thigh + knee)
  mix(rig.ankleL, 'x', ankle)
  mix(rig.ankleR, 'x', ankle)
  mix(rig.ankleL, 'y', 0.1)
  mix(rig.ankleR, 'y', -0.1)

  // A hand going for the door leans the torso that way so the shoulder gets
  // the last few centimetres the short arm needs.
  const leanZ = p.doorReach ? (p.doorLean ?? 0) * THREE.MathUtils.clamp(p.doorReach * 2, 0, 1) : 0
  if (leanZ) {
    mix(rig.spine, 'z', leanZ)
    mix(rig.neck, 'z', -leanZ * 0.55)
  }

  // Head stays level when the torso leans / tucks (same split the walker uses).
  rig.neck.rotation.x -= (lean + 0.06 + 0.3 * tuck) * 0.3
  rig.head.rotation.x -= (lean + 0.06 + 0.3 * tuck) * 0.45

  // --- passengers: hands rest on the lap (no steering wheel to hold) -----
  if (p.driver === false) {
    // The arm is at local −X (rig L) / +X (rig R); a small inward roll and a
    // deep elbow fold puts each hand on the thigh.
    mix(rig.armL, 'x', -0.42)
    mix(rig.armL, 'z', 0.16)
    mix(rig.foreL, 'x', -1.05)
    mix(rig.armR, 'x', -0.42)
    mix(rig.armR, 'z', -0.16)
    mix(rig.foreR, 'x', -1.05)
    return
  }

  // --- arms: IK onto the wheel rim / the START button --------------------
  // Targets live in the root's local space; the spine space is where the
  // shoulder chain is defined, so convert through world once per hand.
  const root = rig.group
  const gripRot = (grip: THREE.Vector3, out: THREE.Vector3) => {
    out.copy(grip).sub(s.wheelCenter)
    if (Math.abs(p.steer) > 1e-4) {
      _q.setFromAxisAngle(s.wheelAxis, p.steer)
      out.applyQuaternion(_q)
    }
    return out.add(s.wheelCenter)
  }
  // Side mapping: the rig names its limbs by X sign (armL sits at local
  // −X, armR at +X). With the body facing +Z, −X is the driver's RIGHT
  // hand — which is the hand that works the dash. Targets are picked by
  // which side of the car they are on, not by the rig's label.
  //  -X arm: the −X rim grip, and the START button (dash, right of column).
  gripRot(s.gripR, _t2).lerp(s.starter, p.reach)
  solveHand(rig, 'L', _t2, s, rig.armL, k, p.twist)
  // +X arm: the +X rim grip, and it stays there.
  gripRot(s.gripL, _t2)
  solveHand(rig, 'R', _t2, s, rig.armR, k)
}

/**
 * Solve one arm onto a root-local target and mix the result in by `k`.
 * `twist` rolls the forearm about its own axis (the key turn) — the hand
 * anchor sits on that axis, so the roll costs no reach.
 */
function solveHand(
  rig: CharacterRig, side: 'L' | 'R', targetLocal: THREE.Vector3,
  s: SeatRig, arm: THREE.Group, k: number, twist = 0,
  seeds: Record<'L' | 'R', { rx: number; rz: number; frx: number }> = armSeed,
) {
  const fore = side === 'L' ? rig.foreL : rig.foreR
  _target.copy(targetLocal)
  rig.group.localToWorld(_target)
  rig.spine.worldToLocal(_target)
  _shoulder.copy(arm.position)
  const seed = seeds[side]
  solveArm(_shoulder, _target, s.l1, s.l2, seed)
  arm.rotation.x += (seed.rx - arm.rotation.x) * k
  arm.rotation.z += (seed.rz - arm.rotation.z) * k
  fore.rotation.x += (seed.frx - fore.rotation.x) * k
  fore.rotation.y += (1.15 * THREE.MathUtils.clamp(twist, 0, 1) - fore.rotation.y) * k
  fore.rotation.z += (0 - fore.rotation.z) * k
}
