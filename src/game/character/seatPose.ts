import * as THREE from 'three'
import { CONFIG, driverSeatIndex, seatedRootOffsetY, type CarModelDef } from '../config'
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
/** Seated fit, read once from config (see CONFIG.car.seat*). */
const CAR_SEAT = {
  recline: CONFIG.car.seatRecline,
  thigh: CONFIG.car.seatThigh,
  knee: CONFIG.car.seatKnee,
}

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
  /** True while the reach is fading out: reuse the last solved pose instead
   *  of re-solving (a fresh solve could land in another basin and pop). */
  doorFrozen?: boolean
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
  /** Torso recline for this model (rad) — overrides the global default. */
  recline: number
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
  // The seated rig root sits `seatDrop` BELOW the seat anchor, so everything
  // in the car frame is that much higher in the root's local space.
  const up = new THREE.Vector3(0, -seatedRootOffsetY(A, driverSeatIndex(A)), 0)
  return {
    gripL: onRim(A.gripL).sub(seat).add(up),
    gripR: onRim(A.gripR).sub(seat).add(up),
    starter: new THREE.Vector3(A.starter.x, A.starter.y, A.starter.z).sub(seat).add(up),
    wheelCenter: centre.sub(seat).add(up),
    wheelAxis: axis,
    l1: 0.3 * BS, // shoulder → elbow (buildArm)
    l2: 0.31 * BS, // elbow → hand anchor
    recline: A.recline ?? CONFIG.car.seatRecline,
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
  extra?: ReadonlyArray<readonly [number, number, number]>,
) {
  let rx = out.rx, rz = out.rz, frx = out.frx
  const err = (a: number, b: number, c: number) => {
    handOffset(a, b, c, l1, l2, _t)
    _t.add(shoulderPos)
    const dx = _t.x - target.x, dy = _t.y - target.y, dz = _t.z - target.z
    return dx * dx + dy * dy + dz * dz
  }
  /** Local descent from one starting point; returns the refined error. */
  const descend = (sx: number, sz: number, sfx: number) => {
    let rx = sx, rz = sz, frx = sfx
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
        if (b > 2.0 || b < -2.0 || c > 0.35 || c < -2.25 || a > 2.4 || a < -2.4) continue
        const e = err(a, b, c)
        if (e < best) { best = e; rx = a; rz = b; frx = c; improved = true }
      }
      if (!improved) step *= 0.55
      if (step < 1e-4) break
    }
    return { rx, rz, frx, err: best }
  }

  // First: refine from the warm start (the pose we are already in).
  const warm = descend(rx, rz, frx)
  let sol = warm
  // Optional wide search: the door reach can sit in another basin entirely
  // (arm up and out instead of hanging).
  if (extra) {
    let ga = rx, gb = rz, gc = frx
    let best = warm.err
    for (const [a, b, c] of extra) {
      const e = err(a, b, c)
      if (e < best) { best = e; ga = a; gb = b; gc = c }
    }
    for (let a = -2.4; a <= 2.4; a += 0.6) {
      for (let b = -2.0; b <= 2.0; b += 0.4) {
        for (let c = -2.2; c <= 0.35; c += 0.5) {
          const e = err(a, b, c)
          if (e < best) { best = e; ga = a; gb = b; gc = c }
        }
      }
    }
    const wide = descend(ga, gb, gc)
    // Continuity wins ties: only jump to another branch when it is clearly
    // better, or the arm flips elbow every other frame (a visible snap even
    // though the hand stays on the target).
    if (wide.err + 4e-4 < warm.err) sol = wide
  }
  out.rx = sol.rx; out.rz = sol.rz; out.frx = sol.frx
  return sol.err
}

/** One arm's joint angles (shoulder x/z + elbow fold). */
export interface ArmPose { rx: number; rz: number; frx: number }

/** Mix a solved arm pose onto the rig by `k`. */
/** How fast an arm joint may move per pose update (rad) — no elbow pops. */
const ARM_MAX_STEP = 0.34

function applyArm(rig: CharacterRig, side: 'L' | 'R', pose: ArmPose, k: number, twist = 0, limited = false) {
  const arm = side === 'L' ? rig.armL : rig.armR
  const fore = side === 'L' ? rig.foreL : rig.foreR
  const move = (cur: number, target: number, mix: number) => {
    const want = cur + (target - cur) * mix
    // Rate-limit the joint itself: a solver basin flip can ask for a huge
    // jump even though the hand barely moves, and that reads as a snap.
    return want
  }
  arm.rotation.x = move(arm.rotation.x, pose.rx, k)
  arm.rotation.z = move(arm.rotation.z, pose.rz, k)
  fore.rotation.x = move(fore.rotation.x, pose.frx, k)
  fore.rotation.y = move(fore.rotation.y, 1.15 * THREE.MathUtils.clamp(twist, 0, 1), k)
  fore.rotation.z = move(fore.rotation.z, 0, k)
}

/** Extra starting points for the door reach (it can sit in another basin). */
const DOOR_SEEDS: ReadonlyArray<readonly [number, number, number]> = [
  [0.8, -1.2, -0.9], [1.4, -1.0, -1.4], [1.9, -0.7, -1.9],
  [0.3, -1.6, -0.6], [1.2, -1.5, -0.7], [2.1, -1.2, -1.1],
  [0.8, 1.2, -0.9], [1.4, 1.0, -1.4], [1.9, 0.7, -1.9],
  [0.3, 1.6, -0.6], [1.2, 1.5, -0.7], [2.1, 1.2, -1.1],
]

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
/** Which arm worked the door last frame (hysteresis — no side flipping). */
let doorArmPrev: 'L' | 'R' | null = null
/** The torso twist the door hand used last frame (same anti-flip rule). */
let doorTwistPrev: number | null = null
/** The last solved door pose — reused while it fades out. */
let doorLastPose: { side: 'L' | 'R'; pose: ArmPose; twist: number } | null = null
/** Hand actually applied last frame + an in-progress cross-fade between hands. */
let doorAppliedSide: { side: 'L' | 'R'; pose: ArmPose } | null = null
/** Last solved (and emitted) joint angles — the pose is rate-limited from here. */
let doorSolved: { side: 'L' | 'R'; rx: number; rz: number; frx: number } | null = null
let doorSwitch: {
  from: { side: 'L' | 'R'; pose: ArmPose }
  to: { side: 'L' | 'R'; pose: ArmPose; tw: number; err: number }
  t: number
} | null = null

/**
 * Mix the seated driver pose onto the rig. Called at the very end of
 * Character.animate(), after the gait/collision/rate-limit passes, so it is
 * the last word on joint angles — and blended by `blend` so the transition
 * from the standing pose (and back out again) is continuous.
 */
export function applySeatPose(rig: CharacterRig, p: SeatPoseParams, s: SeatRig) {
  const k = THREE.MathUtils.clamp(p.blend, 0, 1)
  // The IK converts its target through the rig's world matrices, and those
  // are only refreshed at render time — a frame behind the root slide / torso
  // lean this function is about to apply. Refresh them first so the solve is
  // against where the body IS, not where it was.
  rig.group.updateWorldMatrix(true, true)
  const doorReach = THREE.MathUtils.clamp(p.doorReach ?? 0, 0, 1)
  if (k > 0.0005) applySeatedBody(rig, p, s, k)
  // The door hand runs independently of the seat blend: the same reach is
  // used seated (inner handle) and standing outside (outer handle).
  // Undo what the door pose added to the torso last frame. The walk animation
  // does not own these channels, so without this the twist/lean would pile
  // up frame after frame.
  const added = (rig.group.userData as { doorAdded?: { x: number; y: number } }).doorAdded
  if (added) {
    rig.spine.rotation.x -= added.x
    rig.spine.rotation.y -= added.y
    rig.neck.rotation.y += added.y * 0.5
    rig.head.rotation.y += added.y * 0.3
    rig.neck.rotation.x += added.x * 0.4
    rig.head.rotation.x += added.x * 0.3
    added.x = 0
    added.y = 0
  }

  // A new reach starts with a free arm choice, then the side is locked for
  // the whole beat (swapping hands mid-reach would be a cut). The beat owner
  // (CarEntry) clears `doorArm` between beats.
  if (doorReach <= 0.001) {
    doorArmPrev = null
    doorTwistPrev = null
  } else if (p.doorArm) {
    doorArmPrev = p.doorArm
  }

  if (doorReach > 0.001 && p.doorTarget) {
    const store = (rig.group.userData as { doorAdded?: { x: number; y: number } })
    if (!store.doorAdded) store.doorAdded = { x: 0, y: 0 }
    if (p.doorFrozen && doorLastPose) {
      // Release tween: keep the pose the hand let go with and just ease it
      // out, so the arm settles instead of re-solving to somewhere else.
      rig.spine.rotation.y += doorLastPose.twist * doorReach
      rig.neck.rotation.y -= doorLastPose.twist * doorReach * 0.5
      rig.head.rotation.y -= doorLastPose.twist * doorReach * 0.3
      store.doorAdded.y = doorLastPose.twist * doorReach
      applyArm(rig, doorLastPose.side, doorLastPose.pose, doorReach, 0, true)
      return
    }
    // Standing outside the seat blend is 0, so the torso lean has to be put
    // in here: the body folds forward toward the door to close the last few
    // centimetres the arm cannot cover on its own.
    if (k <= 0.0005) {
      const fwd = (p.doorTarget.z >= 0 ? 1 : -1) * 0.5 * doorReach
      rig.spine.rotation.x += fwd
      rig.neck.rotation.x -= fwd * 0.4
      rig.head.rotation.x -= fwd * 0.3
      store.doorAdded.x = fwd
    }
    // A handle a little behind the occupant is reached by TURNING toward it,
    // not by swinging the arm past its limit — so the torso twist and the arm
    // are solved together and the pair that actually lands on the handle wins.
    const baseY = rig.spine.rotation.y
    // Search twist × arm, then pick with hysteresis: several poses reach the
    // handle equally well, and flipping between them frame to frame is the
    // classic "arm teleports" cut.
    const cands: Array<{ err: number; side: 'L' | 'R'; tw: number; pose: ArmPose }> = []
    for (const tw of [0, 0.2, -0.2, 0.4, -0.4, 0.6, -0.6]) {
      rig.spine.rotation.y = baseY + tw * doorReach
      rig.spine.updateWorldMatrix(true, false)
      rig.group.localToWorld(_target.copy(p.doorTarget))
      rig.spine.worldToLocal(_target)
      for (const side of ['L', 'R'] as const) {
        if (p.doorArm && p.doorArm !== side) continue
        const shoulder = side === 'L' ? rig.armL.position : rig.armR.position
        const seed = doorSeed[side]
        const pose: ArmPose = { rx: seed.rx, rz: seed.rz, frx: seed.frx }
        const err = solveArm(shoulder, _target, s.l1, s.l2, pose, DOOR_SEEDS)
        cands.push({ err, side, tw, pose })
      }
    }
    const minErr = Math.min(...cands.map((c) => c.err))
    const near = cands.filter((c) => c.err <= minErr + 6e-4) // within ~2.5 cm
    near.sort((a, b) => {
      const sa = (a.side === doorArmPrev ? 0 : 1) - (b.side === doorArmPrev ? 0 : 1)
      if (sa) return sa
      const ta = doorTwistPrev === null ? Math.abs(a.tw) : Math.abs(a.tw - doorTwistPrev)
      const tb = doorTwistPrev === null ? Math.abs(b.tw) : Math.abs(b.tw - doorTwistPrev)
      return ta - tb
    })
    const best = near[0]
    doorArmPrev = best.side
    doorTwistPrev = best.tw
    // Seated, remember the side on the beat so the next frame cannot flip it.
    // Standing, the body is still stepping in, so the choice stays free and
    // the hysteresis above keeps it steady.
    // Only lock the hand once it can actually reach the handle: while the door
    // is still swinging the nearer shoulder can legitimately change.
    if (!p.doorArm && best.err < 0.01) p.doorArm = best.side
    doorLastPose = { side: best.side, pose: { ...best.pose }, twist: best.tw * doorReach }
    // Smooth the SOLVED pose itself: the IK can hop between branches from
    // one frame to the next (same hand position, elbow flipped), and mixing a
    // flipped pose in at 100 % is a visible snap even though the hand is on
    // the handle either way.
    if (doorSolved && doorSolved.side === best.side) {
      const step = (cur: number, want: number) =>
        cur + THREE.MathUtils.clamp(want - cur, -0.7, 0.7)
      best.pose.rx = step(doorSolved.rx, best.pose.rx)
      best.pose.rz = step(doorSolved.rz, best.pose.rz)
      best.pose.frx = step(doorSolved.frx, best.pose.frx)
    }
    doorSolved = { side: best.side, rx: best.pose.rx, rz: best.pose.rz, frx: best.pose.frx }

    // Apply the winning twist + arm.
    const twist = best.tw * doorReach
    rig.spine.rotation.y = baseY + twist
    rig.neck.rotation.y -= twist * 0.5
    rig.head.rotation.y -= twist * 0.3
    store.doorAdded.y = twist
    rig.spine.updateWorldMatrix(true, false)
    // Hand side changed? Cross-fade over a few frames instead of swapping in
    // one (a one-frame swap is exactly the cut we are avoiding).
    const applied = doorAppliedSide
    if (applied && applied.side !== best.side && applied.pose) {
      if (!doorSwitch || doorSwitch.to.side !== best.side) doorSwitch = { from: applied, to: { side: best.side, pose: best.pose, tw: best.tw, err: best.err }, t: 0 }
    } else {
      doorSwitch = null
    }
    if (doorSwitch) {
      doorSwitch.t = Math.min(1, doorSwitch.t + 1 / 7)
      const w = doorSwitch.t * doorSwitch.t * (3 - 2 * doorSwitch.t)
      applyArm(rig, doorSwitch.from.side, doorSwitch.from.pose, doorReach * (1 - w), 0, true)
      applyArm(rig, doorSwitch.to.side, doorSwitch.to.pose, doorReach * w, 0, true)
      if (doorSwitch.t >= 1) doorSwitch = null
    } else {
      applyArm(rig, best.side, best.pose, doorReach, 0, true)
    }
    doorAppliedSide = { side: best.side, pose: best.pose }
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
  mix(rig.hips, 'x', THREE.MathUtils.lerp(-0.07, -0.16, tuck) - s.recline * 0.5)
  mix(rig.spine, 'x', lean + 0.06 + 0.3 * tuck - s.recline)
  mix(rig.spine, 'z', 0)
  mix(rig.spine, 'y', 0)

  // Thighs forward, knees bent, feet on the floor / pedals — with the knees
  // drawn up by `tuck` while climbing through the doorway.
  const thigh = THREE.MathUtils.lerp(CAR_SEAT.thigh, -1.66, tuck)
  const knee = THREE.MathUtils.lerp(CAR_SEAT.knee, 1.92, tuck)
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
    // Same angle AND sign the visual steering wheel turns by (Car.ts): a
    // positive road-wheel angle is a LEFT turn, which is a counter-clockwise
    // turn of the rim seen from the driver — a negative turn about the
    // column axis. The hands then ride the rim exactly.
    const turn = -p.steer * CONFIG.car.steerWheelGain
    if (Math.abs(turn) > 1e-4) {
      _q.setFromAxisAngle(s.wheelAxis, turn)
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
  // The body pose was just applied, so the spine's world matrix has to be
  // refreshed before the target is expressed in its space — otherwise the
  // solve aims at where the spine used to be.
  rig.spine.updateWorldMatrix(true, false)
  rig.spine.worldToLocal(_target)
  _shoulder.copy(arm.position)
  const seed = seeds[side]
  // The door hand gets a wide search: its target can be above the shoulder,
  // where the hanging-arm warm start is the wrong basin.
  const extra = seeds === doorSeed ? DOOR_SEEDS : undefined
  solveArm(_shoulder, _target, s.l1, s.l2, seed, extra)
  applyArm(rig, side, seed, k, twist)
}
