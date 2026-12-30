import * as THREE from 'three'
import { CONFIG } from '../config'
import { buildCharacter, type CharacterRig } from './buildCharacter'
import { buildBodySegments, findWorstPenetration, type BodySegment } from './bodyCollision'
import { applySeatPose, makeSeatRig, type SeatPoseParams, type SeatRig } from './seatPose'
import { Ragdoll } from './ragdoll'
import { Health } from './health'
import { applyGetUpPose, sampleGetUp } from './getUpPose'
import {
  colliderClosestXZ, colliderContainsXZ, colliderToLocal,
  type Vec2,
} from '../world/obb'
import type { BoxCollider } from '../world/types'

export interface NetworkPose {
  x: number; y: number; z: number; yaw: number; speed: number; grounded: boolean; run: boolean
  /** World velocity (m/s): lets clients extrapolate between snapshots. */
  vx?: number; vy?: number; vz?: number
  /** True while F2 flight is active (clients render the flight pose). */
  flying?: boolean
  /** Camera look direction so remote avatars' heads track their own view. */
  camYaw?: number; camPitch?: number
  /** True while a vehicle owns this body: the receiver seats it in the car. */
  seated?: boolean
  /** Full rig pose while ragdolled / getting up (root pos+quat + bone quats). */
  rag?: number[]
  /** Host: this body is down from fatal damage (clients run the death screen). */
  dead?: boolean
}
const _posePos = new THREE.Vector3()
const _poseQuat = new THREE.Quaternion()
const _cLocal: Vec2 = { x: 0, z: 0 }
const _cClosest: Vec2 = { x: 0, z: 0 }

const P = CONFIG.player
const V = CONFIG.world.bound
const CEIL = CONFIG.world.ceiling
const STEP = 0.7 // max ledge/step height walked up automatically (0.6 m platforms included)
/** Body scale (see config): every anatomical length below is ×BS to match the baked rig. */
const BS = CONFIG.player.bodyScale
const HIP_Y = 0.96 * BS

/** A sphere collider glued to a rig node (pelvis, chest, head, feet…). */
interface BodyPart {
  obj: THREE.Object3D
  off: THREE.Vector3 // centre offset in the node's local space
  r: number
  /** How much resolving this part shoves the whole body (1 = rigid core, <1 = limb absorbs) */
  auth: number
  /** Core parts kill velocity into walls and can trigger stagger */
  core: boolean
}
const _center = new THREE.Vector3()
const _shoulder = new THREE.Vector3()
const _dirW = new THREE.Vector3()
const _grabL = new THREE.Vector3()
const _grabR = new THREE.Vector3()
const _q1 = new THREE.Quaternion()
const _q2 = new THREE.Quaternion()
const _getUpQ = new THREE.Quaternion()
const _getUpMix = new THREE.Quaternion()
const _sa = new THREE.Vector3()
const _sb = new THREE.Vector3()
const _midA = new THREE.Vector3()
const _midB = new THREE.Vector3()
const _deriv = new THREE.Vector3()
const _down = new THREE.Vector3(0, -1, 0)

interface MantleState {
  t: number; dur: number
  from: THREE.Vector3; to: THREE.Vector3; yaw: number
  /** Point on the top edge the hands grip (world space) */
  grab: THREE.Vector3
  /** Character's right-hand direction while mantling (world space) */
  right: THREE.Vector3
}

const clamp = THREE.MathUtils.clamp
const damp = (dt: number, rate: number) => 1 - Math.exp(-rate * dt)
const UP_AXIS = new THREE.Vector3(0, 1, 0)
const smooth01 = (x: number) => x * x * (3 - 2 * x)
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)

function angleDelta(a: number, b: number) {
  let d = (b - a) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return d
}
function angleLerp(a: number, b: number, t: number) { return a + angleDelta(a, b) * t }

/**
 * One avatar, two modes sharing everything:
 *  - local/host: rigidbody-feel kinematic controller — momentum-based
 *    horizontal velocity, gravity, step-ups, standing on block tops,
 *    wall impacts. The body reacts to the surface it touches.
 *  - remote puppet: interpolated toward the host's poses, but the
 *    SAME animation system runs (slope tilt, landing crouch from the
 *    fall speed, lean, idle life) driven by the network pose.
 *
 * Animation is procedural and environment-driven: gait phase from
 * actual speed, spine lean from acceleration/turning/slope, landing
 * crouch scaled by impact velocity, stagger on wall hits, air poses
 * from vertical velocity, idle breathing/weight-shift/head look.
 */
export class Character {
  rig: CharacterRig
  group: THREE.Group
  velocity = new THREE.Vector3()
  yaw = Math.PI
  grounded = true
  running = false
  speed = 0
  name: string

  /** Fired when a foot plants (one call per step) — used for footstep audio. */
  onFootstep: ((speed: number) => void) | null = null

  /** F2 flight: gravity off, free 3D movement, world collision still on. */
  flying = false
  private flyBlend = 0

  /** Swimming: the Tigris. Buoyancy instead of gravity — you only swim up. */
  swimming = false
  private swimBlend = 0
  private swimPhase = 0

  // --- dynamic animation state ---
  private time = 0
  private phase = 0
  private lastStepIndex = 0
  private prevSpeed = 0
  private accelSmooth = 0
  private prevYawAnim = 0
  private yawVelSmooth = 0
  private slopePitch = 0
  private slopeRoll = 0
  private lookYaw = 0
  private lookPitch = 0
  private camLook = false
  private camLookYaw = 0
  private camLookPitch = 0
  private landT = 99
  private landStrength = 0
  private landSmooth = 0 // smoothed landing envelope (attack over ~3 frames, no torso snap)
  private prevJoint = new Map<string, number>() // last frame's final joint angles (rate limiter)
  private staggerT = 99
  private staggerStrength = 0
  /** Seconds left of being thrown by a car / explosion (steering is off). */
  private knockT = 0

  // --- health (falls + car hits; death is handled by the session) ---------
  readonly health = new Health()

  // --- ragdoll (R to test, car hits trigger it) ---------------------------
  private rag: Ragdoll | null = null
  /** R-key ragdoll: stays down until R is pressed again (no auto get-up). */
  private ragManual = false
  /** Highest point (world Y) since the feet last left the ground. */
  private airPeakY = 0
  /** Short lock-out after standing up so a fall ragdoll cannot re-trigger. */
  private ragCooldown = 0
  /** Did this ragdoll touch down, or is it ending mid-air (fall timeout)? */
  private ragLanded = false
  /** Local joint rotations frozen when the ragdoll lets go, for the get-up blend. */
  private ragPose = new Map<string, THREE.Quaternion>()
  /** Get-up animation clock (−1 = not getting up). */
  private getUpT = -1
  private getUpDur = 0
  private getUpStartPos = new THREE.Vector3()
  private getUpStartQ = new THREE.Quaternion()
  private getUpEndPos = new THREE.Vector3()
  private getUpEndQ = new THREE.Quaternion()
  /** Animated pose each frame of the get-up, for the cross-fade out. */
  private getUpAnimQ = new Map<string, THREE.Quaternion>()
  private airTime = 0
  private footDiffL = 0 // smoothed ground-height diff under each foot
  private footDiffR = 0
  private footLiftL = 0 // smoothed IK clearance lift over the next tread
  private footLiftR = 0
  private cautionSmooth = 1 // foothold speed scale: 1 = confident, ~0.45 = at an edge
  private balanceAmt = 0 // 1 - caution (0 = confident, 1 = at an edge/short tread)
  private mantle: MantleState | null = null // active ledge pull-up
  private mantleBlend = 0
  private pendingJumpT = 0 // >0 while in the pre-jump crouch anticipation
  private crouchAmt = 0 // smoothed crouch depth: rises during anticipation, releases smoothly into the jump
  private jumpBufferT = 0 // jump pressed slightly before landing still fires
  private coyoteT = 0 // grace window to jump just after walking off a ledge
  private mantleGrab = new THREE.Vector3() // last ledge grab point (hands stay aimed here while blend decays)
  private mantleRight = new THREE.Vector3(1, 0, 0)
  private mantleInward = new THREE.Vector3(0, 0, 1) // facing direction of the mantle (for release timing)
  private moveBlend = 0 // 0 = idle pose, 1 = full gait (smoothed so stops don't snap)
  private airBlend = 0 // 0 = grounded pose, 1 = air pose
  // Latched air-pose values: vertical velocity resets to 0 the frame we
  // touch down, so reading it live while airBlend is still fading made
  // the limbs/ankles snap on landing. Held constant through the blend.
  private airVyLatch = 0
  private airFallLatch = 0

  // --- scripted vehicle seat (see seatPose.ts) ---
  /** True while a vehicle owns this body: step() is not used and the
   *  scripted transform must not be shoved by body-part collision. */
  scripted = false
  private seatParams: SeatPoseParams = { blend: 0, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0 }
  private seatRig: SeatRig | null = null
  private seatRigs = new Map<string, SeatRig>()
  private descentRate = 0 // constant speed for the current step-down (m/s)
  private netGrounded = true
  /** Remote side: the body is currently mirroring a host-streamed ragdoll. */
  netRagdoll = false
  /**
   * Stream the full rig even when not ragdolled: used while a scripted car
   * entry / exit choreography owns the body (clients mirror the host's beats).
   */
  netScriptedRig = false
  private netAge = 0

  private parts: BodyPart[]
  private segments: BodySegment[]

  constructor(
    name: string,
    shirtColor: number,
    private colliders: BoxCollider[],
    /** Walkable terrain height (world Y) at (x,z); flat 0 by default (test course). */
    private ground: (x: number, z: number, refY?: number) => number = () => 0,
    /** Water body, if any: surface height and depth of water over the bed. */
    private water: { level: number; depth: (x: number, z: number) => number } | null = null,
  ) {
    this.name = name
    this.rig = buildCharacter(shirtColor)
    this.group = this.rig.group
    this.segments = buildBodySegments(this.rig)
    const r = this.rig
    const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
    this.parts = [
      { obj: r.hips, off: V3(0, -0.02 * BS, 0), r: 0.24 * BS, auth: 1, core: true },
      { obj: r.chest, off: V3(0, 0, 0), r: 0.26 * BS, auth: 1, core: true },
      { obj: r.head, off: V3(0, 0.16 * BS, 0), r: 0.16 * BS, auth: 1, core: true },
      { obj: r.shinL, off: V3(0, -0.2 * BS, 0), r: 0.12 * BS, auth: 0.55, core: false },
      { obj: r.shinR, off: V3(0, -0.2 * BS, 0), r: 0.12 * BS, auth: 0.55, core: false },
      { obj: r.footL, off: V3(0, 0, 0), r: 0.15 * BS, auth: 0.55, core: false },
      { obj: r.footR, off: V3(0, 0, 0), r: 0.15 * BS, auth: 0.55, core: false },
      { obj: r.handL, off: V3(0, 0, 0), r: 0.09 * BS, auth: 0.4, core: false },
      { obj: r.handR, off: V3(0, 0, 0), r: 0.09 * BS, auth: 0.4, core: false },
    ]
  }

  get position() { return this.group.position }

  /**
   * Aim the head toward where this character's camera is looking.
   * `camYaw` is the world gaze yaw (forward = (sin, cos), same convention
   * as the body); `camPitch` is + looking down. The relative yaw is clamped
   * every frame in animate(), so a camera swung behind/front of the body
   * stops at a comfortable neck limit instead of spinning the head round.
   */
  /**
   * External shove (a car hitting you): throws the body along (vx, vz) and
   * staggers it. Steering is disabled for a beat while the knock plays out.
   */
  knock(vx: number, vz: number, strength: number, impactSpeed = Math.hypot(vx, vz)) {
    if (this.flying || this.swimming || this.scripted) return
    // Health first: a rear-ended pedestrian takes damage from the CAR's
    // speed (the knock itself is a scaled impulse, not the impact).
    this.health.damageCar(impactSpeed)
    // Already tumbling: a car hitting it again just shoves the particles on
    // (restarting the ragdoll every frame would pin it in place).
    if (this.rag) {
      this.rag.shove(vx * 0.35, 0.35, vz * 0.35)
      return
    }
    const speed = Math.hypot(vx, vz)
    // A hard hit (a car at speed) throws the body into a ragdoll, GTA style;
    // a gentle bump just staggers him.
    if (speed > CONFIG.ragdoll.knockThreshold) {
      this.goRagdoll(vx, vz, 1.0 + strength * 2.4)
      return
    }
    this.velocity.x = vx
    this.velocity.z = vz
    this.velocity.y = Math.max(this.velocity.y, 1.2 + strength * 3.4)
    this.grounded = false
    this.knockT = 0.45 + strength * 0.55
    this.staggerT = 0
    this.staggerStrength = clamp(0.5 + strength * 0.5, 0.3, 1)
  }

  setCameraLook(camYaw: number, camPitch: number) {
    this.camLook = true
    this.camLookYaw = camYaw
    this.camLookPitch = camPitch
  }

  /** Fall back to the procedural move/idle head look (no camera). */
  clearCameraLook() {
    this.camLook = false
  }

  spawn(x: number, z: number, yaw: number) {
    this.group.position.set(x, this.ground(x, z, -Infinity), z)
    this.yaw = yaw
    this.prevYawAnim = yaw
    this.velocity.set(0, 0, 0)
    this.grounded = true
    this.speed = 0
    this.prevSpeed = 0
    this.landT = 99; this.staggerT = 99; this.knockT = 0
    this.landSmooth = 0
    this.prevJoint.clear()
    this.lookYaw = 0; this.lookPitch = 0
    this.moveBlend = 0; this.airBlend = 0; this.airVyLatch = 0; this.airFallLatch = 0
    this.swimming = false; this.swimBlend = 0; this.swimPhase = 0
    this.descentRate = 0
    this.footDiffL = 0; this.footDiffR = 0
    this.footLiftL = 0; this.footLiftR = 0
    this.cautionSmooth = 1; this.balanceAmt = 0
    this.mantle = null; this.mantleBlend = 0
    this.pendingJumpT = 0; this.jumpBufferT = 0; this.coyoteT = 0; this.crouchAmt = 0
    this.group.rotation.set(0, yaw, 0)
    // Wipe the ragdoll's leftover skeleton. The walk animation only writes the
    // joints it drives, and the ragdoll has just written quaternions onto ALL
    // of them — without this a body that died mid-tumble respawns standing
    // with its head still thrown back (the neck kept the ragdoll's aim).
    for (const o of this.rigBones()) {
      o.rotation.set(0, 0, 0)
      o.quaternion.set(0, 0, 0, 1)
    }
    this.health.reset()
    this.rag?.stop()
    this.rag = null
    this.ragManual = false
    this.ragPose.clear()
    this.getUpT = -1
    this.getUpAnimQ.clear()
    this.netRagdoll = false
    this.airPeakY = this.group.position.y
    this.ragCooldown = 0
  }

  /** True while the body is being simulated as a ragdoll. */
  get ragdolling(): boolean { return this.rag !== null }
  /** True while the scripted get-up animation is playing. */
  get gettingUp(): boolean { return this.getUpT >= 0 }

  /**
   * R: toggle the ragdoll. First press throws the body (and holds it down
   * until the next press), second press stands it back up.
   */
  toggleRagdoll() {
    if (this.scripted || this.netRagdoll) return
    if (this.rag) { this.endRagdoll(); return }
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
    this.goRagdoll(this.velocity.x + fx * 1.8, this.velocity.z + fz * 1.8, 1.3, true)
  }

  /**
   * Throw the character into a GTA V-style ragdoll. `manual` keeps the body
   * down until it is released (R toggle); otherwise it gets up on its own
   * once it has settled (car hits).
   */
  goRagdoll(vx = this.velocity.x, vz = this.velocity.z, vy = 0, manual = false) {
    if (this.scripted) return
    if (!this.rag) this.rag = new Ragdoll()
    this.ragManual = manual
    this.mantle = null
    this.pendingJumpT = 0
    this.flying = false
    this.swimming = false
    this.grounded = false
    this.knockT = 0
    this.getUpT = -1
    this.ragPose.clear()
    this.velocity.set(vx, vy, vz)
    this.ragLanded = false
    this.rag.start(this.rig, this.velocity)
    this.speed = Math.hypot(vx, vz)
  }

  /** Impact speed an equivalent drop `drop` metres would produce (m/s). */
  private ragDropSpeed(drop: number): number {
    return Math.sqrt(Math.max(0, -2 * CONFIG.ragdoll.gravity * drop))
  }

  /** Step the ragdoll; hands back to the walk controller when it is done. */
  private stepRagdoll(dt: number) {
    const r = this.rag!
    r.step(dt, this.ground, this.colliders)
    // A ragdoll landing carries the fall damage (the walk controller never
    // sees these landings — the fall ragdoll took over long before). The
    // ragdoll's own damping caps its free fall at ~11 m/s, so its velocity
    // says nothing about the height: charge the DROP, converted to the
    // energy-equivalent impact speed under the ragdoll's gravity.
    if (r.landImpact > 0 && !this.ragLanded) {
      this.ragLanded = true
      this.health.damageFall(this.ragDropSpeed(this.airPeakY - r.pos[0].y))
    }
    r.writeToRig(this.rig, dt)
    this.speed = r.speed
    this.velocity.set(0, 0, 0)
    this.grounded = false
    // Manual (R) ragdolls stay down until R is pressed again.
    // A dead body never stands itself up — the session respawns it instead.
    if (r.canGetUp && !this.ragManual && !this.health.dead) this.endRagdoll()
  }

  /**
   * Start the get-up: freeze the ragdoll's pose, work out where the body
   * will stand, and hand over to the get-up tween (see stepGetUp).
   */
  private endRagdoll() {
    const r = this.rag!
    // Freeze the ragdoll's joint rotations (the get-up morphs out of these).
    this.ragPose.clear()
    for (const o of this.rigBones()) this.ragPose.set(o.uuid, o.quaternion.clone())

    const p = r.center
    // Stand up on the surface the body is actually lying on. The plain
    // terrain sampler would drop the character through a roof onto the
    // street inside the building (buildings are colliders, not terrain).
    const gy = this.supportHeightAt(p.x, p.z, p.y)
    // Ended without touching down (the ragdoll's max-time bail-out): the
    // whole drop still has to be paid for.
    if (!this.ragLanded) this.health.damageFall(this.ragDropSpeed(this.airPeakY - gy))
    // Where the body was pointing: the pelvis' lateral axis projected flat.
    const xAxis = new THREE.Vector3(1, 0, 0).applyQuaternion(this.group.quaternion)
    xAxis.y = 0
    if (xAxis.lengthSq() < 1e-4) xAxis.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw))
    xAxis.normalize()
    this.yaw = Math.atan2(-xAxis.z, xAxis.x)

    this.getUpStartPos.copy(this.group.position)
    this.getUpStartQ.copy(this.group.quaternion)
    this.getUpEndPos.set(p.x, gy, p.z)
    this.getUpEndQ.setFromAxisAngle(UP_AXIS, this.yaw)
    this.getUpDur = CONFIG.ragdoll.getUpTime
    this.getUpT = 0

    this.velocity.set(0, 0, 0)
    this.speed = 0
    this.airPeakY = gy
    r.stop()
    this.rag = null
    this.ragManual = false
    this.ragCooldown = 0.35
  }

  /**
   * The get-up: tween the root from the lying transform to standing, play the
   * procedural get-up sequence (hands → sit → knee → crouch → stand), and
   * cross-fade from the frozen ragdoll pose in and the walk pose out.
   */
  private stepGetUp(dt: number) {
    const R = CONFIG.ragdoll
    this.getUpT += dt
    const u = clamp(this.getUpT / Math.max(0.05, this.getUpDur), 0, 1)

    // Root: pivot up on the spot, then rise (rotation leads the rise).
    const er = smooth01(clamp01(u / 0.82))
    const ep = smooth01(clamp01((u - 0.04) / 0.96))
    this.group.quaternion.copy(this.getUpStartQ).slerp(this.getUpEndQ, er)
    this.group.position.lerpVectors(this.getUpStartPos, this.getUpEndPos, ep)
    this.velocity.set(0, 0, 0)
    this.speed = 0
    this.grounded = true

    // Clean slate → base animation → get-up override.
    for (const o of this.rigBones()) o.rotation.set(0, 0, 0)
    this.animate(dt)
    this.applyGetUpPose(u)

    if (this.getUpT >= this.getUpDur) {
      this.getUpT = -1
      this.group.position.copy(this.getUpEndPos)
      this.group.quaternion.copy(this.getUpEndQ)
      this.group.rotation.set(0, this.yaw, 0)
      this.ragPose.clear()
      this.getUpAnimQ.clear()
      this.landT = 99
      this.landStrength = 0
      this.landSmooth = 0
    }
  }

  /** Write the get-up pose, blended from the ragdoll and into the animation. */
  private applyGetUpPose(u: number) {
    const R = CONFIG.ragdoll
    const bones = this.rigBones()
    // Remember the animation pose (cross-fade target).
    for (const o of bones) {
      let q = this.getUpAnimQ.get(o.uuid)
      if (!q) { q = new THREE.Quaternion(); this.getUpAnimQ.set(o.uuid, q) }
      q.setFromEuler(o.rotation)
    }
    applyGetUpPose(this.rig, sampleGetUp(u))
    const blendIn = clamp01(this.getUpT / Math.max(0.01, R.getUpBlendIn))
    const tOut = this.getUpDur - R.getUpBlendOut
    const blendOut = clamp01((this.getUpT - tOut) / Math.max(0.01, R.getUpBlendOut))
    for (const o of bones) {
      _getUpQ.setFromEuler(o.rotation) // the get-up pose
      const rag = this.ragPose.get(o.uuid)
      if (rag && blendIn < 1) {
        // slerp(ragdoll → get-up). Uses a separate temp so the target is
        // not overwritten by the copy.
        _getUpMix.copy(rag).slerp(_getUpQ, blendIn)
        _getUpQ.copy(_getUpMix)
      }
      if (blendOut > 0) {
        const anim = this.getUpAnimQ.get(o.uuid)
        if (anim) _getUpQ.slerp(anim, blendOut)
      }
      o.quaternion.copy(_getUpQ)
    }
  }

  /** Joints the ragdoll writes and the get-up blend has to mix. */
  private rigBones(): THREE.Object3D[] {
    const r = this.rig
    return [r.hips, r.spine, r.neck, r.head, r.armL, r.armR, r.foreL, r.foreR,
      r.legL, r.legR, r.shinL, r.shinR, r.ankleL, r.ankleR]
  }

  /** Highest surface top at (x,z) reachable from refY (step-up aware), else 0. */
  private supportHeightAt(x: number, z: number, refY: number): number {
    return this.supportInfoAt(x, z, refY).height
  }

  /**
   * Support surface under a point, with its foothold margin: distance
   * to the nearest edge of that surface. Narrow margins (beam edges,
   * small treads, ledges) drive the caution/balance system; the flat
   * ground plane reports a huge margin (nothing to be careful about).
   */
  private supportInfoAt(x: number, z: number, refY: number) {
    // Terrain is the base floor; the world bounds still act as the edge of
    // the walkable sheet for foothold margins.
    let support = this.ground(x, z, refY)
    let cx = x, cz = z
    let margin = Math.min(V - Math.abs(x), V - Math.abs(z))
    let rect: BoxCollider = { minX: -V, maxX: V, minZ: -V, maxZ: V, height: 0 }
    let onCollider = false
    for (const c of this.colliders) {
      if (!colliderContainsXZ(c, x, z)) continue
      if (!(c.height > support && c.height <= refY + STEP)) continue
      support = c.height
      const o = c.obb
      if (o) {
        cx = o.cx; cz = o.cz
        colliderToLocal(c, x, z, _cLocal)
        margin = Math.min(o.hw - Math.abs(_cLocal.x), o.hl - Math.abs(_cLocal.z))
      } else {
        cx = (c.minX + c.maxX) / 2
        cz = (c.minZ + c.maxZ) / 2
        margin = Math.min(x - c.minX, c.maxX - x, z - c.minZ, c.maxZ - z)
      }
      rect = c
      onCollider = true
    }
    return { height: support, margin, cx, cz, rect, onCollider }
  }

  /** Local/host simulation step. wishDir is world-space, length ≤ 1 (analog magnitude).
   *  `jump` is the edge-triggered jump press; `jumpHeld` enables ledge-grabbing. */
  step(dt: number, wishDir: THREE.Vector3, run: boolean, jump: boolean, jumpHeld = false, descend = false) {
    this.running = run
    this.health.tick(dt)
    // Client mirroring a host-streamed ragdoll: the host owns the body.
    if (this.netRagdoll) return
    // Ragdoll owns the body: simulate the skeleton, no walk controller.
    if (this.rag) {
      this.stepRagdoll(dt)
      return
    }
    // Getting up off the ground after a ragdoll (scripted, no input).
    if (this.getUpT >= 0) {
      this.stepGetUp(dt)
      return
    }
    const pos = this.group.position
    if (this.flying) {
      this.stepFlight(dt, wishDir, run, jumpHeld, descend)
      return
    }
    // Water: swim once most of the body is under, never for a splash on the
    // ankles. Leaving happens when the water thins out or the feet find the bed.
    if (this.water) {
      const wl = this.water.level
      const depth = this.water.depth(pos.x, pos.z)
      if (!this.swimming) {
        if (depth >= P.swimEnterDepth && pos.y <= wl - 0.35) this.swimming = true
      } else if (depth < P.swimExitDepth || pos.y <= wl - depth + 0.02) {
        this.swimming = false
      }
      if (this.swimming) {
        this.stepSwim(dt, wishDir, run, jump || jumpHeld)
        return
      }
    }
    // --- high-fall ragdoll (GTA: a big drop goes limp and braces) ---------
    // Track the highest point since the feet left the ground; once the drop
    // below it is bigger than the trigger (and there is still further to
    // fall), throw the body into a brace ragdoll.
    if (this.grounded) {
      this.airPeakY = pos.y
    } else {
      if (pos.y > this.airPeakY) this.airPeakY = pos.y
      if (!this.rag && this.ragCooldown <= 0 && !this.scripted) {
        const drop = this.airPeakY - pos.y
        // Measure the drop to the surface that will CATCH the body: a roof
        // is a platform, so a fall that ends on a rooftop is short.
        const gy = this.supportHeightAt(pos.x, pos.z, pos.y)
        const total = this.airPeakY - gy
        const R = CONFIG.ragdoll
        const dry = !this.water || this.water.depth(pos.x, pos.z) < 1.2
        if (dry && total > R.fallHeight && drop > 0.5 && this.velocity.y < -R.fallSpeed) {
          this.goRagdoll(this.velocity.x, this.velocity.z, 0)
          return
        }
      }
    }
    this.ragCooldown = Math.max(0, this.ragCooldown - dt)

    const wasGrounded = this.grounded
    const wishLen = clamp(wishDir.length(), 0, 1)

    // Mantle in progress: physics off, body follows the pull-up path
    if (this.mantle) {
      const m = this.mantle
      m.t += dt
      const p = clamp(m.t / m.dur, 0, 1)
      const e = p * p * (3 - 2 * p)
      pos.lerpVectors(m.from, m.to, e)
      pos.y += Math.sin(p * Math.PI) * 0.1 // slight arc over the edge
      this.velocity.set(0, 0, 0)
      this.speed = 0
      this.grounded = false
      this.yaw = angleLerp(this.yaw, m.yaw, damp(dt, 12))
      this.group.rotation.y = this.yaw
      if (p >= 1) {
        pos.y = m.to.y
        this.mantle = null
        this.grounded = true
      }
      this.animate(dt)
      return
    }

    // Slope resistance: sampling the ground ahead of the body slows
    // you uphill (steps/ramps) and slightly speeds you downhill.
    let slopeScale = 1
    if (this.grounded && wishLen > 0.05) {
      const fx = wishDir.x / wishLen, fz = wishDir.z / wishLen
      const hAhead = this.supportHeightAt(pos.x + fx * 0.55, pos.z + fz * 0.55, pos.y)
      const hHere = this.supportHeightAt(pos.x, pos.z, pos.y)
      const grade = (hAhead - hHere) / 0.55
      slopeScale = clamp(1 - grade * 0.18, 0.75, 1.12)
    }

    // Momentum model: steer velocity toward the wish (wishDir already
    // carries analog magnitude), fast on ground, loosely in air — you
    // keep your momentum when you jump or turn.
    // Foothold caution: margin to the nearest edge of the surface under
    // you scales speed (narrow treads/beams/ledges slow you to ~45%,
    // wide surfaces let you breeze at full speed) and drives balance
    // pose — arms out, leaning toward the surface centre.
    if (this.grounded) {
      const info = this.supportInfoAt(pos.x, pos.z, pos.y)
      // Effective foothold margin = the SMALLER of the distance to the
      // edge ahead/behind (tread depth — short treads force care) and
      // the distance to the side edges (width/beams). Ray-to-rect exit
      // distances handle diagonal movement correctly.
      const rayExit = (dx: number, dz: number) => {
        let t = Infinity
        const o = info.rect.obb
        if (o) {
          const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
          const px = pos.x - o.cx, pz = pos.z - o.cz
          const lx = px * co - pz * si, lz = px * si + pz * co
          const dlx = dx * co - dz * si, dlz = dx * si + dz * co
          if (dlx > 1e-4) t = Math.min(t, (o.hw - lx) / dlx)
          else if (dlx < -1e-4) t = Math.min(t, (-o.hw - lx) / dlx)
          if (dlz > 1e-4) t = Math.min(t, (o.hl - lz) / dlz)
          else if (dlz < -1e-4) t = Math.min(t, (-o.hl - lz) / dlz)
          return t
        }
        if (dx > 1e-4) t = Math.min(t, (info.rect.maxX - pos.x) / dx)
        else if (dx < -1e-4) t = Math.min(t, (info.rect.minX - pos.x) / dx)
        if (dz > 1e-4) t = Math.min(t, (info.rect.maxZ - pos.z) / dz)
        else if (dz < -1e-4) t = Math.min(t, (info.rect.minZ - pos.z) / dz)
        return t
      }
      const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
      const rxv = Math.cos(this.yaw), rzv = -Math.sin(this.yaw)
      // Stairs: an edge that has the next step (or the tread you just
      // left) right beyond it is a continuation, NOT a fall edge — don't
      // slow down for it. Only short treads (< 0.5 m deep, steep flights)
      // stay cautious longitudinally; lateral edges (narrow stairs,
      // beams, ledges) still count in full.
      const here = this.supportHeightAt(pos.x, pos.z, pos.y)
      const hasStepAhead = (dx: number, dz: number) => {
        const g1 = this.supportHeightAt(pos.x + dx * 0.32, pos.z + dz * 0.32, pos.y)
        const g2 = this.supportHeightAt(pos.x + dx * 0.55, pos.z + dz * 0.55, pos.y)
        const up = (g: number) => g > here + 0.04 && g <= here + STEP
        const down = (g: number) => g < here - 0.04 && g > 0.05
        return up(g1) || up(g2) || down(g1) || down(g2)
      }
      const exitF = rayExit(fx, fz), exitB = rayExit(-fx, -fz)
      const exitL = rayExit(-rxv, -rzv), exitR = rayExit(rxv, rzv)
      const deepTread = exitF + exitB >= 0.5
      const mF = deepTread && hasStepAhead(fx, fz) ? 1.2 : exitF
      const mB = deepTread && hasStepAhead(-fx, -fz) ? 1.2 : exitB
      const mL = exitL, mR = exitR
      const effMargin = Math.min(mF, mB, mL, mR)
      const target = clamp(0.45 + effMargin * 0.80, 0.45, 1)
      this.cautionSmooth += (target - this.cautionSmooth) * damp(dt, 6)
      this.balanceAmt = 1 - this.cautionSmooth
      // Caution is speed control only — no lateral torso lean toward the
      // surface centre (it read as tipping sideways on stair treads/edges).
    } else {
      this.cautionSmooth += (1 - this.cautionSmooth) * damp(dt, 3)
      this.balanceAmt = 1 - this.cautionSmooth
    }

    const baseSpeed = (run ? P.runSpeed : P.walkSpeed) * slopeScale * (this.grounded ? this.cautionSmooth : 1)
    const k = damp(dt, this.grounded ? (wishLen > 0.05 ? 9 : 11) : 1.6)
    if (this.knockT > 0) {
      // Thrown by something (a car, a blast): no steering, just slide out.
      this.knockT = Math.max(0, this.knockT - dt)
      const drag = damp(dt, this.grounded ? 1.4 : 0.9)
      this.velocity.x -= this.velocity.x * drag
      this.velocity.z -= this.velocity.z * drag
    } else {
      this.velocity.x += (wishDir.x * baseSpeed - this.velocity.x) * k
      this.velocity.z += (wishDir.z * baseSpeed - this.velocity.z) * k
    }

    // Jump with a short crouch anticipation, then launch — momentum is
    // KEPT through the crouch so sprint-jumps flow into long jumps.
    // Variable height: holding jump rises full, releasing cuts it short.
    // Coyote time + input buffering so edge presses aren't eaten.
    if (this.grounded) this.coyoteT = 0.1
    else this.coyoteT = Math.max(0, this.coyoteT - dt)
    if (this.pendingJumpT > 0) {
      this.pendingJumpT -= dt
      if (this.pendingJumpT <= 0) {
        this.pendingJumpT = 0
        this.velocity.y = P.jumpVelocity
        this.grounded = false
        this.coyoteT = 0
      }
    } else if (jump && this.grounded) {
      this.pendingJumpT = 0.08
    } else if (jump && this.coyoteT > 0 && this.velocity.y <= 0.5) {
      // Coyote jump: just walked off a ledge — launch immediately, no crouch
      this.velocity.y = P.jumpVelocity
      this.grounded = false
      this.coyoteT = 0
    } else if (!this.grounded) {
      if (jump) this.jumpBufferT = 0.15
      else this.jumpBufferT = Math.max(0, this.jumpBufferT - dt)
      const gravScale = this.velocity.y < 0
        ? P.fallGravityMultiplier
        : (jumpHeld ? 1 : P.lowJumpGravityMultiplier)
      this.velocity.y += P.gravity * gravScale * dt
    } else {
      this.velocity.y = 0
    }

    const prevY = pos.y
    pos.x += this.velocity.x * dt
    pos.z += this.velocity.z * dt
    pos.y += this.velocity.y * dt
    if (pos.y > CEIL) {
      pos.y = CEIL
      if (this.velocity.y > 0) this.velocity.y = 0
    }

    // World bounds act like walls too (with impact)
    let wallImpact = 0
    if (pos.x > V) { wallImpact = Math.max(wallImpact, this.velocity.x); pos.x = V; this.velocity.x = Math.min(0, this.velocity.x) }
    if (pos.x < -V) { wallImpact = Math.max(wallImpact, -this.velocity.x); pos.x = -V; this.velocity.x = Math.max(0, this.velocity.x) }
    if (pos.z > V) { wallImpact = Math.max(wallImpact, this.velocity.z); pos.z = V; this.velocity.z = Math.min(0, this.velocity.z) }
    if (pos.z < -V) { wallImpact = Math.max(wallImpact, -this.velocity.z); pos.z = -V; this.velocity.z = Math.max(0, this.velocity.z) }

    wallImpact = Math.max(wallImpact, this.resolvePartCollisions(pos))

    // Ledge grab takes priority over support landing: holding jump near
    // a reachable top (even slightly over its edge, where the hands
    // are) starts the pull-up instead of snapping onto the surface.
    let mantledNow = false
    if (!this.grounded && jumpHeld) mantledNow = this.tryMantle(pos, wishDir, wishLen)

    // Vertical: land on / step onto / step down to the support surface.
    // Walking up a step RISES smoothly (rate scales with speed) instead
    // of teleporting to tread height the frame the center crosses it.
    // (Skipped entirely on the frame a mantle starts.)
    if (!mantledNow) {
      let support = this.supportHeightAt(pos.x, pos.z, prevY)
      // Anticipate LARGE step-ups only (platforms/hurdles, not stair
      // treads): when moving toward a surface >0.45 m above support,
      // start rising before the centre crosses the edge — knees
      // otherwise cross the face plane below the top.
      if (wasGrounded) {
        const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
        const fSpeed = this.velocity.x * fx + this.velocity.z * fz
        if (fSpeed > 0.5) {
          const aheadG = this.supportHeightAt(pos.x + fx * 0.5, pos.z + fz * 0.5, prevY)
          if (aheadG > support + 0.45) support = aheadG
        }
      }
      if (this.velocity.y <= 0 && pos.y <= support) {
        if (!wasGrounded) {
          // Falling/passing below the top of a surface whose edge we just
          // crossed within step height: don't pop up to the top — catch
          // the edge and climb onto it (same pull-up as a mantle).
          if (support - prevY > 0.12 && this.startLedgeCatch(pos, prevY, support)) {
            this.velocity.set(0, 0, 0)
            // grounded stays false; the mantle path drives pos from next frame
          } else {
            if (this.velocity.y < -3) this.triggerLand(clamp(-this.velocity.y / 13, 0.25, 1))
            // Landing hard enough to hurt (a short drop stays on its feet).
            if (this.velocity.y < 0) this.health.damageFall(-this.velocity.y)
            pos.y = support
            // Buffered jump pressed just before touchdown: crouch into it
            if (this.jumpBufferT > 0) { this.pendingJumpT = 0.08; this.jumpBufferT = 0 }
            this.velocity.y = 0
            this.grounded = true
            this.descentRate = 0
          }
        } else if (pos.y < support) {
          const horiz = Math.hypot(this.velocity.x, this.velocity.z)
          const riseRate = clamp(1.4 + horiz * 0.5, 1.4, 4.2)
          pos.y = Math.min(support, pos.y + riseRate * dt)
          this.velocity.y = 0
          this.grounded = true
          this.descentRate = 0
        } else {
          pos.y = support
          this.velocity.y = 0
          this.grounded = true
          this.descentRate = 0
        }
      } else if (wasGrounded && this.velocity.y <= 0 && prevY - support <= 0.6 && support < prevY) {
        // Step down: let gravity carry the body onto the lower tread
        // (accelerating drop, ~0.13 s for a 0.3 m stair step) while the
        // pose stays grounded so the legs keep tracking the ground and
        // the leading foot reaches down to the next tread. A constant-
        // speed/latched descent read as floating; a one-frame snap
        // jack-knifed the trailing knee. descentRate holds the current
        // downward speed (>0 while stepping down) for the leg IK.
        const g = -P.gravity * P.fallGravityMultiplier
        this.descentRate = Math.min(this.descentRate + g * dt, 7)
        pos.y -= this.descentRate * dt
        if (pos.y <= support) {
          pos.y = support
          this.velocity.y = 0
          this.descentRate = 0
        }
        this.grounded = true
      } else {
        this.grounded = false
        this.descentRate = 0
      }
    }

    if (wallImpact > 4.5 && this.staggerT > 0.3) {
      this.staggerT = 0
      this.staggerStrength = clamp(wallImpact / 11, 0.3, 1)
    }

    this.speed = Math.hypot(this.velocity.x, this.velocity.z)
    if (wishLen > 0.08 && this.speed > 0.5) {
      const targetYaw = Math.atan2(this.velocity.x, this.velocity.z)
      this.yaw = angleLerp(this.yaw, targetYaw, Math.min(1, P.turnRate * dt))
    } else if (wishLen > 0.08) {
      this.yaw = angleLerp(this.yaw, Math.atan2(wishDir.x, wishDir.z), Math.min(1, P.turnRate * dt))
    }
    this.group.rotation.y = this.yaw
    this.animate(dt)
  }

  /**
   * Swimming: the body floats with the water line across the chest and the
   * feet hang below. Buoyancy replaces gravity, and it only ever pushes UP —
   * holding jump rides higher out of the water, there is no dive input. The
   * same per-part collision and world bounds still apply, so you swim into a
   * bridge pier like you walk into it.
   */
  private stepSwim(dt: number, wishDir: THREE.Vector3, run: boolean, ascend: boolean) {
    const pos = this.group.position
    const w = this.water!
    const wl = w.level
    const depth = w.depth(pos.x, pos.z)
    const bed = wl - depth
    const speed = run ? P.swimSprint : P.swimSpeed
    // Water has real drag: slow to get going, but you keep gliding.
    const k = damp(dt, wishDir.lengthSq() > 0.01 ? 2.6 : 1.7)
    this.velocity.x += (wishDir.x * speed - this.velocity.x) * k
    this.velocity.z += (wishDir.z * speed - this.velocity.z) * k

    // Ride the surface: feet hang swimFloatDepth under it at rest, less when
    // holding jump (the body climbs so the water line drops to the waist).
    const hang = ascend ? P.swimSurfaceDepth : P.swimFloatDepth
    const floatFeet = Math.max(bed, wl - hang)
    const buoyancy = clamp((floatFeet - pos.y) * 3.4, -P.swimClimb, P.swimClimb)
    this.velocity.y += (buoyancy - this.velocity.y) * damp(dt, 5)

    pos.x += this.velocity.x * dt
    pos.z += this.velocity.z * dt
    pos.y += this.velocity.y * dt
    if (pos.y > CEIL) {
      pos.y = CEIL
      if (this.velocity.y > 0) this.velocity.y = 0
    }

    // World bounds and solid geometry still stop you.
    if (pos.x > V) { pos.x = V; this.velocity.x = Math.min(0, this.velocity.x) }
    if (pos.x < -V) { pos.x = -V; this.velocity.x = Math.max(0, this.velocity.x) }
    if (pos.z > V) { pos.z = V; this.velocity.z = Math.min(0, this.velocity.z) }
    if (pos.z < -V) { pos.z = -V; this.velocity.z = Math.max(0, this.velocity.z) }
    this.resolvePartCollisions(pos)

    // Never sink through the bed.
    if (pos.y < bed) {
      pos.y = bed
      if (this.velocity.y < 0) this.velocity.y = 0
    }
    this.grounded = false
    this.descentRate = 0

    this.speed = Math.hypot(this.velocity.x, this.velocity.z)
    if (wishDir.lengthSq() > 0.01) {
      const targetYaw = Math.atan2(wishDir.x, wishDir.z)
      this.yaw = angleLerp(this.yaw, targetYaw, Math.min(1, P.turnRate * 0.55 * dt))
    }
    this.group.rotation.y = this.yaw
    this.animate(dt, false)
  }

  /**
   * Flight (F2): no gravity, thrust along the wish direction, Space up /
   * C down. Collision is NOT disabled — the same per-part spheres and
   * AABB resolution run, so flying into a wall stops you like walking
   * into it, and the ground stays solid underneath.
   */
  private stepFlight(dt: number, wishDir: THREE.Vector3, run: boolean, ascend: boolean, descend: boolean) {
    const pos = this.group.position
    const speed = run ? P.flySprint : P.flySpeed
    const k = damp(dt, 3.2)
    this.velocity.x += (wishDir.x * speed - this.velocity.x) * k
    this.velocity.z += (wishDir.z * speed - this.velocity.z) * k
    const vWanted = (ascend ? P.flyClimb : 0) - (descend ? P.flyClimb : 0)
    this.velocity.y += (vWanted - this.velocity.y) * damp(dt, 4)

    pos.x += this.velocity.x * dt
    pos.z += this.velocity.z * dt
    pos.y += this.velocity.y * dt
    if (pos.y > CEIL) {
      pos.y = CEIL
      if (this.velocity.y > 0) this.velocity.y = 0
    }

    // World bounds still act as walls (the map edge, not an invisible fence
    // you can ghost through).
    let wallImpact = 0
    if (pos.x > V) { wallImpact = Math.max(wallImpact, this.velocity.x); pos.x = V; this.velocity.x = Math.min(0, this.velocity.x) }
    if (pos.x < -V) { wallImpact = Math.max(wallImpact, -this.velocity.x); pos.x = -V; this.velocity.x = Math.max(0, this.velocity.x) }
    if (pos.z > V) { wallImpact = Math.max(wallImpact, this.velocity.z); pos.z = V; this.velocity.z = Math.min(0, this.velocity.z) }
    if (pos.z < -V) { wallImpact = Math.max(wallImpact, -this.velocity.z); pos.z = -V; this.velocity.z = Math.max(0, this.velocity.z) }
    wallImpact = Math.max(wallImpact, this.resolvePartCollisions(pos))
    if (wallImpact > 4.5 && this.staggerT > 0.3) this.staggerT = 0

    // Solid ground: you can descend onto it, never through it.
    const support = this.supportHeightAt(pos.x, pos.z, pos.y)
    if (pos.y <= support) {
      pos.y = support
      if (this.velocity.y < 0) this.velocity.y = 0
      this.grounded = true
      this.descentRate = 0
    } else {
      this.grounded = false
    }

    this.speed = Math.hypot(this.velocity.x, this.velocity.z)
    if (this.speed > 0.6 && wishDir.lengthSq() > 0.01) {
      const targetYaw = Math.atan2(this.velocity.x, this.velocity.z)
      this.yaw = angleLerp(this.yaw, targetYaw, Math.min(1, P.turnRate * 0.5 * dt))
    }
    this.group.rotation.y = this.yaw
    this.animate(dt)
  }

  /**
   * Per-body-part collision (replaces the old single capsule pill):
   * sphere colliders on pelvis/chest/head/feet/knees/hands are tested
   * against the world's AABBs in world space, so a leaning chest, a
   * swinging foot and a toe striking a riser each collide on their
   * own. Core parts (pelvis/chest/head) shove the whole body, kill
   * velocity into the wall and feed the stagger system. Limb parts
   * only nudge the body (the limb absorbs the rest) and ignore boxes
   * they're already inside the footprint of — that's the top-surface
   * domain, handled by step support + per-foot slope bending, so
   * stance feet standing on treads are never fought.
   * Returns the hardest core impact speed this frame.
   */
  private resolvePartCollisions(pos: THREE.Vector3): number {
    this.group.updateMatrixWorld(true)
    let impact = 0
    let appliedX = 0, appliedZ = 0
    for (const part of this.parts) {
      const center = part.obj.localToWorld(_center.copy(part.off))
      center.x += appliedX
      center.z += appliedZ
      for (const c of this.colliders) {
        // Limb parts ignore low risers (tops within step height): stair
        // faces are handled by slope bending + step support, and shoving
        // the root for every toe-tap on a riser made bodies jitter/flicker.
        if (!part.core && c.height - center.y < STEP) continue
        const base = c.base ?? 0
        // Suspended boxes (bridge decks): a body underneath doesn't collide.
        if (base > 0.05 && center.y <= base) continue
        const o = c.obb
        if (colliderContainsXZ(c, center.x, center.z)) {
          if (!part.core || center.y >= c.height) continue
          // Core part buried in a box: eject through the nearest XZ face
          // (expanded by the part radius) — local-space faces for OBBs.
          let pushX = 0, pushZ = 0
          if (o) {
            colliderToLocal(c, center.x, center.z, _cLocal)
            const dL = (_cLocal.x + o.hw) + part.r
            const dR = (o.hw - _cLocal.x) + part.r
            const dB = (_cLocal.z + o.hl) + part.r
            const dF = (o.hl - _cLocal.z) + part.r
            const m = Math.min(dL, dR, dB, dF)
            const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
            if (m === dL) { pushX = -co * dL; pushZ = si * dL }
            else if (m === dR) { pushX = co * dR; pushZ = -si * dR }
            else if (m === dB) { pushX = -si * dB; pushZ = -co * dB }
            else { pushX = si * dF; pushZ = co * dF }
          } else {
            const dL = center.x - (c.minX - part.r), dR = (c.maxX + part.r) - center.x
            const dB = center.z - (c.minZ - part.r), dF = (c.maxZ + part.r) - center.z
            const m = Math.min(dL, dR, dB, dF)
            if (m === dL) pushX = -dL
            else if (m === dR) pushX = dR
            else if (m === dB) pushZ = -dB
            else pushZ = dF
          }
          pos.x += pushX; pos.z += pushZ
          appliedX += pushX; appliedZ += pushZ
          center.x += pushX; center.z += pushZ
          const len = Math.hypot(pushX, pushZ)
          if (len > 1e-6) {
            const nx = pushX / len, nz = pushZ / len
            const dot = this.velocity.x * nx + this.velocity.z * nz
            if (dot < 0) {
              impact = Math.max(impact, -dot)
              this.velocity.x -= dot * nx
              this.velocity.z -= dot * nz
            }
          }
          continue
        }
        colliderClosestXZ(c, center.x, center.z, _cClosest)
        const closestY = clamp(center.y, base, c.height)
        const dx = center.x - _cClosest.x, dy = center.y - closestY, dz = center.z - _cClosest.z
        const distSq = dx * dx + dy * dy + dz * dz
        if (distSq >= part.r * part.r || distSq < 1e-8) continue
        const dist = Math.sqrt(distSq)
        const pen = (part.r - dist) / dist // penetration vector along (dx,dy,dz)
        const pushX = dx * pen * part.auth
        const pushZ = dz * pen * part.auth
        if (Math.abs(pushX) < 1e-6 && Math.abs(pushZ) < 1e-6) continue // purely vertical contact
        pos.x += pushX; pos.z += pushZ
        appliedX += pushX; appliedZ += pushZ
        center.x += pushX; center.z += pushZ
        if (part.core) {
          const lenXZ = Math.hypot(dx, dz)
          if (lenXZ > 1e-6) {
            const nx = dx / lenXZ, nz = dz / lenXZ
            const dot = this.velocity.x * nx + this.velocity.z * nz
            if (dot < 0) { // moving into the surface: record hit, kill that velocity
              impact = Math.max(impact, -dot)
              this.velocity.x -= dot * nx
              this.velocity.z -= dot * nz
            }
          }
        }
      }
    }
    return impact
  }

  /**
   * Start a mantle onto a ledge if one is within reach: the character
   * must be close to the face, roughly facing it, near the top of the
   * jump (not launching, not plummeting), and the top must be within
   * overhead reach above the feet (≤ ~2.3 m) — tall buildings stay
   * unclimbable in one jump, the 1.8 m platform does not.
   */
  private tryMantle(pos: THREE.Vector3, wishDir: THREE.Vector3, wishLen: number): boolean {
    if (this.velocity.y > 2.5 || this.velocity.y < -4.5) return false
    const fx = wishLen > 0.1 ? wishDir.x / wishLen : Math.sin(this.yaw)
    const fz = wishLen > 0.1 ? wishDir.z / wishLen : Math.cos(this.yaw)
    let best: { top: number; x: number; z: number; inX: number; inZ: number; grabX: number; grabZ: number; score: number } | null = null
    for (const c of this.colliders) {
      const top = c.height
      if (top < 1.2) continue
      // Wall face point/normal: from outside the footprint, or — when
      // the centre just crossed the edge at jump apex (hands arriving
      // at the ledge) — from the nearest edge face, as long as the
      // feet are still below the top so landing hasn't taken over.
      let closestX: number, closestZ: number, nx: number, nz: number, distXZ = 0
      const o = c.obb
      if (o) {
        const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
        const dx = pos.x - o.cx, dz = pos.z - o.cz
        const lx = dx * co - dz * si
        const lz = dx * si + dz * co
        const inside = Math.abs(lx) <= o.hw && Math.abs(lz) <= o.hl
        if (inside) {
          if (pos.y >= top - 0.05) continue
          const dL = lx + o.hw, dR = o.hw - lx, dB = lz + o.hl, dF = o.hl - lz
          const dEdge = Math.min(dL, dR, dB, dF)
          if (dEdge > 0.35) continue
          let qlx = lx, qlz = lz, lnx = 0, lnz = 0
          if (dEdge === dL) { qlx = -o.hw; lnx = -1 }
          else if (dEdge === dR) { qlx = o.hw; lnx = 1 }
          else if (dEdge === dB) { qlz = -o.hl; lnz = -1 }
          else { qlz = o.hl; lnz = 1 }
          closestX = o.cx + qlx * co + qlz * si
          closestZ = o.cz - qlx * si + qlz * co
          nx = lnx * co + lnz * si
          nz = -lnx * si + lnz * co
        } else {
          const qlx = clamp(lx, -o.hw, o.hw), qlz = clamp(lz, -o.hl, o.hl)
          closestX = o.cx + qlx * co + qlz * si
          closestZ = o.cz - qlx * si + qlz * co
          const ddx = pos.x - closestX, ddz = pos.z - closestZ
          distXZ = Math.hypot(ddx, ddz)
          if (distXZ < 0.05 || distXZ > 0.62) continue
          nx = ddx / distXZ; nz = ddz / distXZ
        }
      } else {
        const inside = pos.x >= c.minX && pos.x <= c.maxX && pos.z >= c.minZ && pos.z <= c.maxZ
        if (inside) {
          if (pos.y >= top - 0.05) continue
          const dL = pos.x - c.minX, dR = c.maxX - pos.x, dB = pos.z - c.minZ, dF = c.maxZ - pos.z
          const dEdge = Math.min(dL, dR, dB, dF)
          if (dEdge > 0.35) continue
          if (dEdge === dL) { closestX = c.minX; closestZ = pos.z; nx = -1; nz = 0 }
          else if (dEdge === dR) { closestX = c.maxX; closestZ = pos.z; nx = 1; nz = 0 }
          else if (dEdge === dB) { closestX = pos.x; closestZ = c.minZ; nx = 0; nz = -1 }
          else { closestX = pos.x; closestZ = c.maxZ; nx = 0; nz = 1 }
        } else {
          closestX = clamp(pos.x, c.minX, c.maxX)
          closestZ = clamp(pos.z, c.minZ, c.maxZ)
          const dx = pos.x - closestX, dz = pos.z - closestZ
          distXZ = Math.hypot(dx, dz)
          if (distXZ < 0.05 || distXZ > 0.62) continue
          nx = dx / distXZ; nz = dz / distXZ
        }
      }
      if (-(fx * nx + fz * nz) < 0.45) continue // must face the wall
      const relTop = top - pos.y
      if (relTop < 0.05 || relTop > 2.3) continue // out of reach
      let toX = closestX - nx * 0.55
      let toZ = closestZ - nz * 0.55
      if (o) {
        const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
        const dx = toX - o.cx, dz = toZ - o.cz
        let lx = dx * co - dz * si, lz = dx * si + dz * co
        if (o.hw >= 0.45) lx = clamp(lx, -o.hw + 0.45, o.hw - 0.45)
        if (o.hl >= 0.45) lz = clamp(lz, -o.hl + 0.45, o.hl - 0.45)
        toX = o.cx + lx * co + lz * si
        toZ = o.cz - lx * si + lz * co
      } else {
        if (c.minX + 0.45 <= c.maxX - 0.45) toX = clamp(toX, c.minX + 0.45, c.maxX - 0.45)
        if (c.minZ + 0.45 <= c.maxZ - 0.45) toZ = clamp(toZ, c.minZ + 0.45, c.maxZ - 0.45)
      }
      const score = distXZ + relTop * 0.1
      if (!best || score < best.score) best = { top, x: toX, z: toZ, inX: -nx, inZ: -nz, grabX: closestX, grabZ: closestZ, score }
    }
    if (!best) return false
    const yaw = Math.atan2(best.inX, best.inZ)
    this.mantle = {
      t: 0, dur: 0.48, from: pos.clone(),
      to: new THREE.Vector3(best.x, best.top, best.z),
      yaw,
      grab: new THREE.Vector3(best.grabX, best.top, best.grabZ),
      right: new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)),
    }
    this.mantleGrab.copy(this.mantle.grab)
    this.mantleRight.copy(this.mantle.right)
    this.mantleInward.set(best.inX, 0, best.inZ)
    this.velocity.set(0, 0, 0)
    return true
  }

  private triggerLand(strength: number) {
    this.landT = 0
    this.landStrength = strength
  }

  /**
   * Caught the edge of a surface whose top is within step height above
   * the feet while falling: start a short pull-up onto the ledge instead
   * of snapping to the top in one frame. Reuses the mantle path and pose
   * (hands on the edge, lead knee drives up), scaled to the climb height.
   */
  private startLedgeCatch(pos: THREE.Vector3, prevY: number, support: number): boolean {
    const info = this.supportInfoAt(pos.x, pos.z, prevY)
    const c = info.rect
    if (!info.onCollider || support <= 0.05) return false
    // Entry edge = nearest edge of the supporting rectangle (just crossed)
    const o = c.obb
    let nx = 0, nz = 0, gx = pos.x, gz = pos.z
    let tx: number, tz: number
    if (o) {
      const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
      const dx = pos.x - o.cx, dz = pos.z - o.cz
      const lx = dx * co - dz * si, lz = dx * si + dz * co
      const dL = lx + o.hw, dR = o.hw - lx, dB = lz + o.hl, dF = o.hl - lz
      const dEdge = Math.min(dL, dR, dB, dF)
      if (dEdge > 0.45) return false
      let qlx = lx, qlz = lz, lnx = 0, lnz = 0
      if (dEdge === dL) { lnx = 1; qlx = -o.hw; qlz = clamp(lz, -o.hl, o.hl) }
      else if (dEdge === dR) { lnx = -1; qlx = o.hw; qlz = clamp(lz, -o.hl, o.hl) }
      else if (dEdge === dB) { lnz = 1; qlz = -o.hl; qlx = clamp(lx, -o.hw, o.hw) }
      else { lnz = -1; qlz = o.hl; qlx = clamp(lx, -o.hw, o.hw) }
      nx = lnx * co + lnz * si
      nz = -lnx * si + lnz * co
      gx = o.cx + qlx * co + qlz * si
      gz = o.cz - qlx * si + qlz * co
      const insetX = Math.min(0.32, o.hw * 0.6)
      const insetZ = Math.min(0.32, o.hl * 0.6)
      const tlx = clamp(lx + lnx * 0.3, -o.hw + insetX, o.hw - insetX)
      const tlz = clamp(lz + lnz * 0.3, -o.hl + insetZ, o.hl - insetZ)
      tx = o.cx + tlx * co + tlz * si
      tz = o.cz - tlx * si + tlz * co
    } else {
      const dL = pos.x - c.minX, dR = c.maxX - pos.x, dB = pos.z - c.minZ, dF = c.maxZ - pos.z
      const dEdge = Math.min(dL, dR, dB, dF)
      if (dEdge > 0.45) return false // already deep inside the footprint: normal landing
      if (dEdge === dL) { nx = 1; gx = c.minX; gz = clamp(pos.z, c.minZ, c.maxZ) }
      else if (dEdge === dR) { nx = -1; gx = c.maxX; gz = clamp(pos.z, c.minZ, c.maxZ) }
      else if (dEdge === dB) { nz = 1; gz = c.minZ; gx = clamp(pos.x, c.minX, c.maxX) }
      else { nz = -1; gz = c.maxZ; gx = clamp(pos.x, c.minX, c.maxX) }
      const insetX = Math.min(0.32, (c.maxX - c.minX) * 0.3)
      const insetZ = Math.min(0.32, (c.maxZ - c.minZ) * 0.3)
      tx = clamp(pos.x + nx * 0.3, c.minX + insetX, c.maxX - insetX)
      tz = clamp(pos.z + nz * 0.3, c.minZ + insetZ, c.maxZ - insetZ)
    }
    const climb = support - Math.min(prevY, pos.y)
    const yaw = Math.atan2(nx, nz)
    this.mantle = {
      t: 0, dur: clamp(0.28 + climb * 0.34, 0.3, 0.52),
      from: pos.clone(),
      to: new THREE.Vector3(tx, support, tz),
      yaw,
      grab: new THREE.Vector3(gx, support, gz),
      right: new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)),
    }
    this.mantleGrab.copy(this.mantle.grab)
    this.mantleRight.copy(this.mantle.right)
    this.mantleInward.set(nx, 0, nz)
    this.pendingJumpT = 0
    return true
  }

  /** Remote puppet: ease toward the host's latest pose, keep reacting. */
  setNetworkPose(pose: NetworkPose) {
    this.netTarget = { ...pose }
    this.netAge = 0
  }
  private netTarget: NetworkPose | null = null

  updateRemote(dt: number) {
    const t = this.netTarget
    if (!t) return
    if (t.rag) {
      // Host streamed a ragdoll / get-up skeleton: mirror it verbatim.
      this.applyNetRig(t.rag)
      return
    }
    if (this.netRagdoll) this.clearNetRagdoll()
    this.netAge += dt
    // Dead-reckon along the host's reported velocity so the puppet stays on
    // the host copy between 20 Hz snapshots (capped so a stop can't overshoot).
    const lead = Math.min(this.netAge, 0.12)
    const tx = t.x + (t.vx ?? 0) * lead
    const tz = t.z + (t.vz ?? 0) * lead
    // Vertical dead-reckoning while flying (climb/descend at up to 9 m/s).
    const ty = t.y + (t.flying ? (t.vy ?? 0) * lead : 0)
    const pos = this.group.position
    if (Math.hypot(tx - pos.x, tz - pos.z) > 4 || Math.abs(ty - pos.y) > 4) {
      pos.set(tx, ty, tz) // late join / respawn: snap instead of sliding
    }
    const prevY = pos.y
    const k = damp(dt, CONFIG.network.interpolation)
    pos.x += (tx - pos.x) * k
    pos.y += (ty - pos.y) * k
    pos.z += (tz - pos.z) * k
    this.yaw = angleLerp(this.yaw, t.yaw, k)
    this.group.rotation.y = this.yaw
    if (t.camYaw !== undefined) this.setCameraLook(t.camYaw, t.camPitch ?? 0)
    this.speed = t.speed
    this.running = t.run
    this.flying = t.flying === true
    if (t.vy !== undefined) this.velocity.y = t.vy
    // Reconstruct landing impact from the fall the host reports
    const vyEst = dt > 0 ? (t.y - prevY) / dt : 0
    if (t.grounded && !this.netGrounded && vyEst < -2.5) {
      this.triggerLand(clamp(-vyEst / 13, 0.25, 1))
    }
    this.netGrounded = t.grounded
    this.animate(dt, t.grounded)
  }

  /**
   * Full rig snapshot while ragdolled / getting up: root world pos + quat,
   * then local quaternions for rigBones(). Sent by the host so every client
   * renders the same fall and get-up (rounding keeps the packet small).
   */
  netRig(): number[] | null {
    if (!this.rag && this.getUpT < 0 && !this.netScriptedRig) return null
    const wp = this.group.getWorldPosition(_posePos)
    // World orientation: while parented to a seat anchor the local quaternion
    // is only relative to the car, and receivers place the rig in the scene.
    this.group.getWorldQuaternion(_poseQuat)
    const gq = _poseQuat
    const r4 = (v: number) => Math.round(v * 1e4) / 1e4
    const out = [r4(wp.x), r4(wp.y), r4(wp.z), r4(gq.x), r4(gq.y), r4(gq.z), r4(gq.w)]
    for (const o of this.rigBones()) {
      const q = o.quaternion
      out.push(r4(q.x), r4(q.y), r4(q.z), r4(q.w))
    }
    return out
  }

  /** Mirror a host-streamed ragdoll / get-up rig pose (clients). */
  applyNetRig(data: readonly number[]) {
    const nBones = this.rigBones().length
    if (data.length < 7 + nBones * 4) return
    if (this.rag) { this.rag.stop(); this.rag = null }
    this.ragManual = false
    this.getUpT = -1
    this.ragPose.clear()
    this.getUpAnimQ.clear()
    this.netRagdoll = true
    this.group.position.set(data[0], data[1], data[2])
    this.group.quaternion.set(data[3], data[4], data[5], data[6])
    const bones = this.rigBones()
    for (let i = 0; i < bones.length; i++) {
      const o = 7 + i * 4
      bones[i].quaternion.set(data[o], data[o + 1], data[o + 2], data[o + 3])
    }
    this.group.updateMatrixWorld(true)
    this.velocity.set(0, 0, 0)
    this.speed = 0
    this.grounded = false
    this.flying = false
  }

  /** Drop the network ragdoll override (host says we are back on our feet). */
  clearNetRagdoll() {
    if (!this.netRagdoll) return
    this.netRagdoll = false
    this.group.rotation.set(0, this.yaw, 0)
    this.velocity.set(0, 0, 0)
  }

  /**
   * Client-side reconciliation: pull the locally predicted body back toward
   * the host's authoritative pose. Snaps on a real divergence (car hit,
   * respawn, getting out of a car); ignores normal latency drift.
   */
  reconcileNetworkPose(pose: NetworkPose, dt: number, snap = false) {
    const pos = this.group.position
    const dx = pose.x - pos.x, dy = pose.y - pos.y, dz = pose.z - pos.z
    const err = Math.hypot(dx, dz)
    if (snap || err > 2.5 || Math.abs(dy) > 2) {
      pos.set(pose.x, pose.y, pose.z)
      this.velocity.set(0, 0, 0)
      this.yaw = pose.yaw
      this.group.rotation.set(0, this.yaw, 0)
      this.netGrounded = pose.grounded
      return
    }
    if (err > 0.6) {
      const k = damp(dt, 6)
      pos.x += dx * k
      pos.z += dz * k
      this.yaw = angleLerp(this.yaw, pose.yaw, k)
      this.group.rotation.y = this.yaw
    }
    if (Math.abs(dy) > 0.45) pos.y += dy * damp(dt, 6)
  }

  pose(): NetworkPose {
    // World position, not the group's local one: while seated the group is
    // parented to the car's seat anchor and its local position is the seat.
    const wp = this.group.getWorldPosition(_posePos)
    const p: NetworkPose = {
      x: wp.x, y: wp.y, z: wp.z,
      yaw: this.yaw, speed: this.speed, grounded: this.grounded, run: this.running,
      vx: this.velocity.x, vy: this.velocity.y, vz: this.velocity.z,
      flying: this.flying,
    }
    if (this.camLook) { p.camYaw = this.camLookYaw; p.camPitch = this.camLookPitch }
    if (this.health.dead) p.dead = true
    if (this.scripted && this.seatParams.blend > 0.5) p.seated = true
    const rag = this.netRig()
    if (rag) p.rag = rag
    return p
  }

  // --- Procedural, environment-driven animation -------------------------
  private animate(dt: number, groundedOverride?: boolean) {
    const grounded = groundedOverride ?? this.grounded
    const r = this.rig
    const pos = this.group.position
    this.time += dt
    const t = this.time
    // Walk <-> run gait blend: 0 = walk cycle, 1 = full run cycle.
    // Derived from actual speed between walk and run speed, so slowing
    // from a run eases into walking instead of keeping the run cycle.
    const gaitB = clamp(
      (this.speed - P.walkSpeed * 0.95) / (P.runSpeed * 0.94 - P.walkSpeed * 0.95), 0, 1)
    const TAU = Math.PI * 2
    const wrap01 = (v: number) => ((v % 1) + 1) % 1
    const lerp3 = (a: number, b: number, k: number) => a + (b - a) * k

    // Acceleration + turning (how the body got to this speed/heading)
    const accelRaw = dt > 0 ? clamp((this.speed - this.prevSpeed) / dt, -24, 24) : 0
    this.prevSpeed = this.speed
    this.accelSmooth += (accelRaw - this.accelSmooth) * damp(dt, 7)
    const yawVelRaw = dt > 0 ? angleDelta(this.prevYawAnim, this.yaw) / dt : 0
    this.prevYawAnim = this.yaw
    this.yawVelSmooth += (clamp(yawVelRaw, -8, 8) - this.yawVelSmooth) * damp(dt, 9)

    // Ground slope under the feet (steps, platform tops, edges)
    if (dt > 0) {
      const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
      const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw)
      const d = 0.38
      const hF = this.supportHeightAt(pos.x + fx * d, pos.z + fz * d, pos.y)
      const hB = this.supportHeightAt(pos.x - fx * d, pos.z - fz * d, pos.y)
      const hR = this.supportHeightAt(pos.x + rx * d, pos.z + rz * d, pos.y)
      const hL = this.supportHeightAt(pos.x - rx * d, pos.z - rz * d, pos.y)
      // A height jump beyond step height between samples is an EDGE or
      // cliff, not a slope — flat ground must never tilt the body (the
      // old math treated a platform rim like a sphere and leaned the
      // whole character over it). Only walkable gradients tilt: ramps
      // and stair rows, whose sample diffs stay small.
      const STEP_MAX = 0.6
      const pitchT = Math.abs(hF - hB) <= STEP_MAX ? Math.atan2(hF - hB, d * 2) : 0
      const rollT = Math.abs(hR - hL) <= STEP_MAX ? Math.atan2(hR - hL, d * 2) : 0
      this.slopePitch += (pitchT - this.slopePitch) * damp(dt, 8)
      this.slopeRoll += (rollT - this.slopeRoll) * damp(dt, 8)
    }

    // Impact reactions decay like a spring being absorbed
    this.landT += dt
    this.staggerT += dt
    this.mantleBlend += ((this.mantle ? 1 : 0) - this.mantleBlend) * damp(dt, 10)
    // Crouch rises monotonically to full depth at launch, then RELEASES
    // smoothly (damped) through the air pose — a sine dip that returns
    // to zero exactly at launch snapped the torso/legs off in one frame.
    const crouchTarget = this.pendingJumpT > 0
      ? Math.sin(clamp(1 - this.pendingJumpT / 0.08, 0, 1) * Math.PI * 0.5) : 0
    this.crouchAmt += (crouchTarget - this.crouchAmt) * damp(dt, 18)
    const crouchDip = this.crouchAmt
    const landRaw = this.landT < 1.2 ? this.landStrength * Math.exp(-this.landT * 5.5) : 0
    // Smooth attack: full-strength crouch in the same frame as touchdown
    // snapped the torso/legs. Ramp in over ~0.1 s (soft landing leg
    // compression), then decay as before.
    this.landSmooth += (landRaw - this.landSmooth) * damp(dt, 12)
    const landEnv = this.landSmooth
    const stagEnv = this.staggerT < 2 ? this.staggerStrength * Math.exp(-this.staggerT * 3.0) : 0
    if (grounded) this.airTime = 0; else this.airTime += dt

    // Pose blending: gait fades in fast, but settles into idle SLOWLY
    // (~0.5 s) while the legs keep stepping as momentum dies out —
    // no snap-to-idle when you release the stick at a run.
    const targetMove = grounded && this.speed > 0.25 ? clamp(this.speed / 2.2, 0, 1) : 0
    this.moveBlend += (targetMove - this.moveBlend) * damp(dt, targetMove > this.moveBlend ? 10 : 3.2)
    this.airBlend += ((grounded ? 0 : 1) - this.airBlend) * damp(dt, grounded ? 7 : 12)
    const mb = this.moveBlend
    this.flyBlend += ((this.flying ? 1 : 0) - this.flyBlend) * damp(dt, 6)
    this.swimBlend += ((this.swimming ? 1 : 0) - this.swimBlend) * damp(dt, 4.5)
    if (this.swimBlend > 0.01) {
      const mv = clamp(this.speed / (P.swimSpeed * 0.9), 0, 1)
      const crawl = clamp((this.speed - P.swimSpeed * 0.95) / (P.swimSprint - P.swimSpeed * 0.95), 0, 1)
      // Real stroke rates: ~0.75 Hz breaststroke, ~1.25 Hz front crawl.
      this.swimPhase += dt * TAU * (0.30 + 0.70 * mv) * (0.78 + crawl * 0.48)
    }

    // --- Procedural gait: planted-foot IK -------------------------------
    // Both gaits are built from real foot contacts: a stance foot is held
    // on the ground at a fixed world position (it moves backward under
    // the body at travel speed), then swings forward to land at the next
    // footprint. Walk = long stance with double support; run = short
    // stance with a flight phase, forefoot landing and heel-kick swing.
    const curve = (x: number, keys: ReadonlyArray<readonly [number, number]>) => {
      for (let i = 1; i < keys.length; i++) {
        if (x <= keys[i][0]) {
          const [a, va] = keys[i - 1], [b, vb] = keys[i]
          const u = clamp((x - a) / (b - a), 0, 1)
          return va + (vb - va) * (u * u * (3 - 2 * u))
        }
      }
      return keys[keys.length - 1][1]
    }
    const stWalk = 0.62, stRun = 0.26 // stance fraction of the cycle (rest = swing / flight)
    const st = stWalk + (stRun - stWalk) * gaitB
    const walkStride = 1.18 * BS, runStride = 2.70 * BS
    const strideFull = walkStride + (runStride - walkStride) * gaitB
    // Shorter steps at low speed (stride shrinks and the cycle slows
    // smoothly to zero); at full pace the stride is the nominal length.
    const paceFrac = clamp(this.speed / P.walkSpeed, 0, 1)
    const strideLen = strideFull * (0.62 + 0.38 * paceFrac)
    const strideBoost = 1
      + clamp((this.slopePitch - 0.30) * 4.5, 0, 2.0)        // short/steep treads: shorter, quicker steps
      + (1 - this.cautionSmooth) * 0.25
    const cadenceHz = (this.speed / strideLen) * strideBoost
    if (grounded && this.speed > 0.05) {
      this.phase += dt * cadenceHz * TAU
    } else if (!grounded) this.phase += dt * 2.2
    const pL = wrap01(this.phase / TAU)
    const pR = wrap01(pL + 0.5)
    // Foot plants land every half cycle (left at 0, right at π): the step
    // index flips exactly when a shoe touches down. Only while actually
    // moving on the ground, so stopping or jumping goes silent at once.
    const stepIndex = Math.floor(this.phase / Math.PI)
    if (stepIndex !== this.lastStepIndex) {
      this.lastStepIndex = stepIndex
      if (grounded && this.speed > 0.35) this.onFootstep?.(this.speed)
    }
    // A planted foot sweeps this far backward relative to the body during
    // its stance (speed x stance seconds). Shorter on steep treads.
    const sweep = (this.speed * st) / Math.max(cadenceHz, 0.05)
    // Stair gait: when the body is pitched uphill (sustained slope),
    // lift the swing arc so feet clear treads without postage-stamp
    // per-foot corrections fighting each other.
    const stairBoost = clamp(this.slopePitch * 2.2, 0, 1)
    const breath = Math.sin(t * 1.7)

    // World-space shoe pitch through the cycle (rad, + = toe down).
    // Walk: heel strike toes-up, rolls flat, long flat stance, heel lift
    // and toe-off, short level swing. Run: forefoot land near flat, fast
    // roll to toe-off, big heel kick behind in swing.
    const W_ROLL: ReadonlyArray<readonly [number, number]> = [
      [0, -0.20], [0.07, 0.00], [0.36, 0.02], [0.46, 0.18], [0.56, 0.34],
      [0.62, 0.46], [0.70, 0.18], [0.80, -0.06], [0.90, -0.16], [1, -0.20],
    ]
    const R_ROLL: ReadonlyArray<readonly [number, number]> = [
      [0, 0.02], [0.06, 0.00], [0.14, 0.10], [0.20, 0.34], [0.26, 0.62],
      [0.36, 0.86], [0.50, 0.72], [0.66, 0.32], [0.80, 0.02], [0.90, -0.06], [1, 0.02],
    ]
    const rollVal = (p: number) => lerp3(curve(p, W_ROLL), curve(p, R_ROLL), gaitB)
    // Ankle height that keeps heel (toes up) or toe (toe down) rolling
    // on the ground — the foot rocker.
    const rockerY = (pitch: number) => {
      const c = Math.cos(pitch), s = Math.sin(pitch)
      return (0.0375 * c + (s >= 0 ? 0.185 * s : 0.085 * -s)) * BS
    }
    const L1 = 0.46 * BS, L2 = 0.405 * BS, LMAX = 0.861 * BS
    // Foot placement: a walk lands with the foot well ahead of the body,
    // a run lands closer under it; the stance sweep is shared.
    const frontFrac = 0.5 + (0.40 - 0.5) * gaitB
    const zFront = sweep * frontFrac
    const zBack = zFront - sweep
    const yStrike = rockerY(rollVal(0))
    const yToeOff = rockerY(rollVal(st))
    const liftH = (0.045 + 0.20 * gaitB) * BS
    // Ankle target (forward offset z, height y above root) + sole pitch.
    const footPlan = (p: number): { z: number; y: number; pitch: number } => {
      const pitch = rollVal(p)
      if (p < st) {
        const u = p / st
        return { z: zFront - sweep * u, y: rockerY(pitch), pitch }
      }
      const v = (p - st) / (1 - st)
      const e = v * v * (3 - 2 * v)
      const z = zBack + (zFront - zBack) * e
      // Heel kick peaks early in the run swing; walk swing lifts evenly.
      const liftShape = Math.sin(Math.PI * Math.pow(v, 1 - 0.15 * gaitB))
      const yBase = yToeOff + (yStrike - yToeOff) * e
      const y = Math.max(yBase + liftH * liftShape, rockerY(pitch) + 0.004)
      return { z, y, pitch }
    }
    const planL = footPlan(pL), planR = footPlan(pR)
    // Two-link sagittal IK: ankle at (z forward, y up) from the hip joint.
    const solveLeg = (z: number, y: number, hipJointY: number): [number, number] => {
      const dy = hipJointY - y
      const dist = clamp(Math.hypot(z, dy), Math.abs(L1 - L2) + 0.03, L1 + L2 - 0.004)
      const cosK = clamp((dist * dist - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1)
      const knee = Math.acos(cosK)
      const beta = Math.atan2(z, dy)
      const gamma = Math.atan2(L2 * Math.sin(knee), L1 + L2 * Math.cos(knee))
      return [-(beta + gamma), knee]
    }

    // --- Body-level pose: lean, twist, impacts ---
    // No torso/hips slope tilt: terrain (ramps, steps, staircases) is
    // handled by the LEGS via the per-foot ground-height diff below.
    // Tilting the whole body on a slope probe read terribly on stairs
    // (the ±0.38 m probe straddles risers/landings) and isn't needed —
    // knees/hips bend per foot to fit the ground instead.
    const vyNorm = clamp(this.velocity.y / 6, -1, 1)
    if (!grounded) { this.airVyLatch = vyNorm; this.airFallLatch = clamp(-vyNorm, 0, 1) }
    const airVy = this.airVyLatch
    const lean = (0.045 + 0.17 * gaitB) * mb + clamp(this.accelSmooth * 0.011, -0.06, 0.22)
      + clamp(this.slopePitch, 0, 0.5) * 0.12 * mb // uphill: slight forward lean
    r.spine.rotation.x = lean + landEnv * 0.38 - stagEnv * 0.3 + breath * 0.012 - airVy * 0.07 * this.airBlend
    // Lateral spine roll: only the brief turning lean and wall-hit
    // stagger. No foothold/balance roll — the body stays upright by
    // stairs and narrow edges (speed caution handles care instead).
    r.spine.rotation.z = clamp(-this.yawVelSmooth * this.speed * 0.011, -0.34, 0.34) + Math.sin(t * 21) * 0.07 * stagEnv
    r.spine.rotation.y = clamp(Math.sin(this.phase) * 0.08 * (0.45 + 0.55 * gaitB) * mb - this.yawVelSmooth * 0.03, -0.4, 0.4)
    r.hips.rotation.x = 0
    r.hips.rotation.z = grounded ? Math.sin(t * 0.45) * 0.022 * (1 - mb) : 0
    r.hips.rotation.y = -Math.sin(this.phase) * 0.06 * (0.45 + 0.55 * gaitB) * mb

    // Hips height: landings/crouch/breath set the baseline. The gait bob
    // is an explicit smooth cosine (a clamped leg-reach limit gave sharp
    // corners — it read as instant, not tweened):
    //  - walk: low at double support (knees flexed, two feet down), high
    //    over the straight mid-stance leg (vaulting)
    //  - run: low at mid-stance (the stance knee compresses on landing),
    //    high at mid-flight (both feet off the ground)
    // Amplitude and phase blend with gaitB, and the whole thing fades
    // out with mb so standing still has no bob. The leg-reach limit stays
    // as a safety clamp only (never binds in the normal range).
    const hipsBase = HIP_Y - 0.008 * BS - landEnv * 0.17 * BS - crouchDip * 0.13 * BS + breath * 0.008 * BS * (1 - mb)
    const BOB_WALK = 0.038 * BS, BOB_RUN = 0.075 * BS
    // Run lows land just after foot-strike (not at mid-stance) so the knee
    // never passes near full extension while the hip is still dropping.
    const bobPhase = 0.06 + (0.10 - 0.06) * gaitB
    const bobAmp = BOB_WALK + (BOB_RUN - BOB_WALK) * gaitB
    const bob = grounded ? -mb * bobAmp * 0.5 * (1 + Math.cos(TAU * 2 * (pL - bobPhase))) : 0
    const hipsWanted = hipsBase + bob
    let hipLimit = Infinity
    if (grounded) {
      for (const plan of [planL, planR]) {
        const hz = Math.sqrt(Math.max(LMAX * LMAX - plan.z * plan.z, 0.0004))
        hipLimit = Math.min(hipLimit, plan.y + 0.06 * BS + hz)
      }
    }
    const hipY = hipsWanted - Math.max(0, hipsWanted - hipLimit) * mb
    r.hips.position.y = hipY
    r.hips.position.x = grounded
      ? (Math.sin(TAU * pL) * (0.020 - 0.006 * gaitB) * mb + Math.sin(t * 0.45) * 0.02 * (1 - mb)) * BS
      : 0

    // --- Limbs: idle ↔ gait blended by mb, then blended into air pose ---
    // (never branch-switch poses directly — that's what made stops snap)
    const mix = (idle: number, gait: number) => idle + (gait - idle) * mb
    const hipJointY = hipY - 0.06 * BS
    const [ikThL, ikKnL] = solveLeg(planL.z, planL.y, hipJointY)
    const [ikThR, ikKnR] = solveLeg(planR.z, planR.y, hipJointY)
    const gLegL = mix(0.05, ikThL), gLegR = mix(-0.05, ikThR)
    const gShinL = mix(0.07, ikKnL), gShinR = mix(0.07, ikKnR)
    // Arms: relaxed low swing in a walk (~17°), bigger with bent elbows
    // in a run (~41°). No caution arms-out spread (read as sideways lean).
    const armSwing = Math.sin(TAU * pL) * (0.30 + 0.42 * gaitB) * (1 - stairBoost * 0.2)
    const gArmLx = mix(breath * 0.035, -armSwing), gArmRx = mix(-breath * 0.035, armSwing)
    const gArmLz = mix(-0.08, -0.07 - gaitB * 0.06)
    const gArmRz = mix(0.08, 0.07 + gaitB * 0.06)
    const foreBend = -(0.26 + 0.85 * gaitB) // walk: relaxed elbow, run: bent
    const gForeL = mix(-0.14, foreBend), gForeR = mix(-0.14, foreBend)

    // Air: pose follows vertical velocity — tuck rising, reach falling
    const ab = this.airBlend
    const mixAir = (groundPose: number, airPose: number) => groundPose + (airPose - groundPose) * ab
    let legLx = mixAir(gLegL, -0.42 - airVy * 0.22)
    let legRx = mixAir(gLegR, 0.26 - airVy * 0.16)
    let shinLx = mixAir(gShinL, 0.5 + this.airFallLatch * 0.45) + landEnv * 0.55
    let shinRx = mixAir(gShinR, 0.32 + this.airFallLatch * 0.4) + landEnv * 0.55

    // Per-foot slope detection: sample the ground under each foot
    // (from the pre-bend gait angles — phase-driven, no feedback),
    // then SMOOTH + rate-cap the height diff per foot. A foot over
    // a higher tread lifts (hip flexes, knee bends); over a lower
    // tread it reaches down and straightens. Smoothing kills the
    // snap-back-and-forth when the sampled foot crosses tread edges.
    {
      const amt = (1 - ab) * (0.25 + 0.75 * mb)
      const smoothDiff = (cur: number, target: number) => {
        const rate = target > cur ? 14 : 10
        const next = cur + (target - cur) * damp(dt, rate)
        const maxD = dt * 2.8 // hard cap on how fast the diff may move
        return cur + clamp(next - cur, -maxD, maxD)
      }
      // Sample from the PRE-BEND gait angles (legLx/shinLx right now,
      // before slope adjustment is added below). Those come purely
      // from gait phase, so sampling can't feedback-oscillate the way
      // sampling the bent pose/actual anchor did.
      const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
      const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw)
      // Swinging legs look ahead ~1 m so the (smoothed) bend is already
      // up before the foot reaches the riser; planted legs sample under
      // the foot only. Swing phase: left leg swings while cos(phase)<0.
      const footTarget = (side: number, leg: number, shin: number, lookahead: number) => {
        const fwd = -(Math.sin(leg) * 0.46 + Math.sin(leg + shin) * 0.46) * BS
        const footX = pos.x + fx * fwd + rx * side
        const footZ = pos.z + fz * fwd + rz * side
        const footG = this.supportHeightAt(footX, footZ, pos.y)
        // Lookahead query is relative to the FOOT's tread, not the body:
        // sampling from body height made points two treads ahead fall
        // back to y=0 (beyond step tolerance) and collapse the diff.
        const aheadX = footX + fx * lookahead
        const aheadZ = footZ + fz * lookahead
        let aheadG = this.supportHeightAt(aheadX, aheadZ, footG)
        if (aheadG === 0 && footG > 0) {
          const overTaller = this.colliders.some((c) =>
            colliderContainsXZ(c, aheadX, aheadZ) && c.height > footG)
          if (overTaller) aheadG = footG
        }
        // Lookahead may only RAISE the foot (stepping onto a higher tread),
        // never pull it down toward a lower tread while the foot is still
        // over the tread it is leaving — that fought the step-clearance
        // lift during stair descent and jack-knifed the knee in one frame.
        return clamp(Math.max(footG, aheadG) - pos.y, -0.5, 0.4)
      }
      // Lookahead while the leg is swinging FORWARD, faded in/out
      // smoothly (binary cos(phase) gating toggled the target every
      // half-cycle and shook the legs on short treads). 0.45 m reach
      // starts lifting the knee before the foot meets the next riser.
      // Lookahead only while the leg is actually in swing (0 during
      // stance), peaking mid-swing when the foot travels forward.
      const lookDist = 0.45 * BS
      const swingW = (p: number) => p < st ? 0 : Math.sin(Math.PI * (p - st) / (1 - st))
      const wL = clamp(swingW(pL) * 1.4, 0, 1)
      const wR = clamp(swingW(pR) * 1.4, 0, 1)
      this.footDiffL = smoothDiff(this.footDiffL, footTarget(-0.12 * BS, legLx, shinLx, lookDist * wL))
      this.footDiffR = smoothDiff(this.footDiffR, footTarget(0.12 * BS, legRx, shinRx, lookDist * wR))
      // Asymmetric, clamped adjustments: lifting onto a higher tread may
      // flex hard, but a trailing foot below must never hyperextend the
      // hip backward (the old symmetric gain kicked legs out behind).
      // Only truly steep flights (short treads, ~35°+) damp the per-foot
      // correction — there the diff target flips tread-to-tread and must
      // not shake the legs. Normal stairs keep full lift authority so the
      // swing foot clears each riser without the collision solver having
      // to kick it out.
      const adjScale = 1 - clamp((this.slopePitch - 0.42) * 1.4, 0, 0.55)
      const hipAdj = (d: number) => clamp(-d * (d > 0 ? 3.2 : 1.1) * amt * adjScale, -1.1, 0.45)
      const kneeAdj = (d: number) => clamp(d * (d > 0 ? 4.8 : 2.0) * amt * adjScale, -0.5, 1.6)
      legLx += hipAdj(this.footDiffL); shinLx += kneeAdj(this.footDiffL)
      legRx += hipAdj(this.footDiffR); shinRx += kneeAdj(this.footDiffR)
    }

    // --- Step/stair clearance (2-link leg IK lift) ---------------------
    // The per-foot diff conforms to the ground beneath the foot, but a
    // foot travelling over a riser needs to be lifted UNAIDED over the
    // higher tread before it arrives — otherwise it slams into the
    // riser and the anti-clip solver shoves the leg up. Solve a small
    // sagittal IK that raises the foot by the smoothed clearance lift
    // while keeping its forward reach (high-knee step up, no push).
    {
      const L1 = 0.46 * BS, L2 = 0.405 * BS
      const fx2 = Math.sin(this.yaw), fz2 = Math.cos(this.yaw)
      const rx2 = Math.cos(this.yaw), rz2 = -Math.sin(this.yaw)
      const hipLocalY = r.hips.position.y - 0.06 * BS
      const footInfo = (sideX: number, leg: number, shin: number) => {
        const ls = leg + shin
        const zL = -L1 * Math.sin(leg) - L2 * Math.sin(ls) + 0.05 * Math.cos(ls)
        const yL = hipLocalY - L1 * Math.cos(leg) - L2 * Math.cos(ls) - 0.05 * Math.sin(ls)
        const hx = r.hips.position.x + sideX
        return { x: pos.x + fx2 * zL + rx2 * hx, z: pos.z + fz2 * zL + rz2 * hx, y: pos.y + yL }
      }
      const liftTarget = (sideX: number, leg: number, shin: number, swing: number) => {
        if (!grounded) return 0
        const f = footInfo(sideX, leg, shin)
        // Probe ahead of the swinging foot so the lift starts BEFORE the
        // riser (planted feet have swing≈0 and only check underfoot).
        const la = 0.35 * BS * swing
        const g0 = this.supportHeightAt(f.x, f.z, pos.y)
        const g1 = la > 0.02 ? this.supportHeightAt(f.x + fx2 * la, f.z + fz2 * la, pos.y) : g0
        const g = Math.max(g0, g1)
        // Extra clearance above a HIGHER surface only (a riser/tread
        // above what the body stands on): the foot collider sphere
        // (r=0.15 around the ankle anchor, bigger than the shoe) must
        // clear the riser corner. On flat ground the foot just targets
        // its natural stance height (no hover while reaching forward).
        const raised = g > pos.y + 0.05 ? 0.14 * swing : 0
        // Stepping DOWN: the foot is leaving a higher tread for lower
        // ground ahead. The old tread is underfoot and footDiff already
        // keeps the sole on it — demanding 4 cm of extra clearance over
        // it folded a near-straight leg ~0.3 rad in one frame (snap).
        // Obstacle lift only applies when the ground ahead isn't lower
        // than the surface underfoot (same-level or rising terrain) and
        // the body isn't mid step-down descent.
        const steppingDown = g1 < g0 - 0.03 || this.descentRate > 0
        const raw = steppingDown ? 0 : g + 0.04 + raised - f.y
        // Deadzone: only lift for a real step/tread obstacle. On flat
        // ground the stride naturally dips the foot ~1.5 cm below rest,
        // and chasing that with IK re-solved the near-straight leg into a
        // bent-knee branch every swing (knee flick / limb snap).
        return raw > 0.03 ? clamp(raw, 0, 0.4) : 0
      }
      // Fade with the movement blend: when standing still the phase is
      // frozen (could look like mid-swing), and lifting a straight idle
      // leg a couple of cm folds the knee hard — no lift at rest.
      // Only in swing: a planted foot is on its surface already.
      const swingLift = (p: number) => p < st ? 0 : Math.sin(Math.PI * (p - st) / (1 - st))
      const swL = swingLift(pL) * mb
      const swR = swingLift(pR) * mb
      const tgtL = liftTarget(-0.115 * BS, legLx, shinLx, swL)
      const tgtR = liftTarget(0.115 * BS, legRx, shinRx, swR)
      this.footLiftL += (tgtL - this.footLiftL) * damp(dt, tgtL > this.footLiftL ? 30 : 16)
      this.footLiftR += (tgtR - this.footLiftR) * damp(dt, tgtR > this.footLiftR ? 30 : 16)
      const solveLift = (leg: number, shin: number, lift: number): [number, number] => {
        if (lift <= 0.002) return [leg, shin]
        const fwd = -L1 * Math.sin(leg) - L2 * Math.sin(leg + shin)
        const down = L1 * Math.cos(leg) + L2 * Math.cos(leg + shin) - lift
        const d = clamp(Math.hypot(fwd, down), Math.abs(L1 - L2) + 0.03, L1 + L2 - 0.005)
        const cosK = clamp((d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1)
        const knee = Math.acos(cosK)
        const psi = Math.atan2(fwd, down)
        const thigh = psi + Math.atan2(L2 * Math.sin(knee), L1 + L2 * Math.cos(knee))
        // Don't fold the hip past ~86°: on short steep treads the
        // lookahead lift could swing the thigh up to 130°+ (cartoony,
        // and the leg collider then fought the next riser). The anti-clip
        // solver handles any remaining few cm of clearance.
        return [-clamp(thigh, -0.35, 1.5), clamp(knee, 0.03, 2.35)]
      }
      ;[legLx, shinLx] = solveLift(legLx, shinLx, this.footLiftL)
      ;[legRx, shinRx] = solveLift(legRx, shinRx, this.footLiftR)
    }

    r.legL.rotation.x = legLx
    r.legR.rotation.x = legRx
    // Gait is sagittal-only: hips never rotate around Z in the pose.
    // Reset it every frame or collision bends would ratchet it sideways.
    r.legL.rotation.z = 0
    r.legR.rotation.z = 0
    r.shinL.rotation.x = Math.max(0.03, shinLx)
    r.shinR.rotation.x = Math.max(0.03, shinRx)
    r.armL.rotation.x = mixAir(gArmLx, -0.55) + landEnv * 0.52 - stagEnv * 0.42
    r.armR.rotation.x = mixAir(gArmRx, -0.32) + landEnv * 0.52 - stagEnv * 0.42
    r.armL.rotation.z = mixAir(gArmLz, -0.42) - stagEnv * 0.45
    r.armR.rotation.z = mixAir(gArmRz, 0.42) + stagEnv * 0.45
    r.foreL.rotation.x = mixAir(gForeL, -0.55) - landEnv * 0.2
    r.foreR.rotation.x = mixAir(gForeR, -0.55) - landEnv * 0.2
    // Shoulder twist (Euler Y) is only ever written by mantle aiming;
    // reset it here so arms can't stay twisted after a mantle.
    r.armL.rotation.y = 0
    r.armR.rotation.y = 0

    // --- Jump anticipation (crouch). Takeoff itself is NOT timer-based:
    // the air pose is driven continuously by vertical velocity, so it
    // can't "expire" mid-jump and snap on short hops. ---
    if (crouchDip > 0.01) {
      const toC = (cur: number, target: number) => cur + (target - cur) * crouchDip
      r.legL.rotation.x = toC(r.legL.rotation.x, -0.38)
      r.legR.rotation.x = toC(r.legR.rotation.x, -0.38)
      r.shinL.rotation.x = toC(r.shinL.rotation.x, 0.95)
      r.shinR.rotation.x = toC(r.shinR.rotation.x, 0.95)
      r.armL.rotation.x = toC(r.armL.rotation.x, 0.55) // arms swing back, then the air blend throws them up
      r.armR.rotation.x = toC(r.armR.rotation.x, 0.55)
      r.spine.rotation.x += crouchDip * 0.28
    }

    // --- Mantle pose: hands AIMED at the ledge grab point so they
    // touch and stay planted on the edge while the body pulls up,
    // lead knee drives onto the ledge, spine leans in ---
    if (this.mantleBlend > 0.01) {
      const p = this.mantle ? clamp(this.mantle.t / this.mantle.dur, 0, 1) : 1
      const b = this.mantleBlend
      const to = (cur: number, target: number) => cur + (target - cur) * b
      const aimArm = (arm: THREE.Group, fore: THREE.Group, target: THREE.Vector3) => {
        arm.getWorldPosition(_shoulder)
        const dist = _dirW.copy(target).sub(_shoulder).length()
        _dirW.normalize()
        // Release: once the shoulder passes the grab plane the press-out
        // is done — fade the aim so hands leave the edge naturally
        // instead of stretching after it as the body rises.
        const past = (_shoulder.x - this.mantleGrab.x) * this.mantleInward.x
          + (_shoulder.z - this.mantleGrab.z) * this.mantleInward.z
        const aimB = b * clamp(1 - Math.max(0, past) / 0.25, 0, 1)
        r.spine.getWorldQuaternion(_q1).invert()
        _dirW.applyQuaternion(_q1) // world → spine-local direction
        _q2.setFromUnitVectors(_down, _dirW)
        arm.quaternion.slerp(_q2, aimB)
        // Elbow flexes more as the shoulder closes on the grab point
        const elbow = -(0.15 + clamp((0.62 - dist) / 0.5, 0, 1) * 1.15)
        fore.rotation.x += (elbow - fore.rotation.x) * aimB
      }
      aimArm(r.armL, r.foreL, _grabL.copy(this.mantleGrab).addScaledVector(this.mantleRight, -0.18))
      aimArm(r.armR, r.foreR, _grabR.copy(this.mantleGrab).addScaledVector(this.mantleRight, 0.18))
      r.legL.rotation.x = to(r.legL.rotation.x, -1.15 + p * 0.25)
      r.shinL.rotation.x = to(r.shinL.rotation.x, 1.9 - p * 0.9)
      r.legR.rotation.x = to(r.legR.rotation.x, 0.35 + p * 0.1)
      r.shinR.rotation.x = to(r.shinR.rotation.x, 0.85)
      r.spine.rotation.x += b * 0.22 * (1 - p * 0.6)
    }

    // --- Flight pose (F2): hover upright, then tip into a flat glide ---
    // Pitch is driven by actual horizontal speed, so accelerating from a
    // hover to 60 km/h rolls the body forward continuously (no pose switch),
    // arms sweep back into wings, legs go straight and slightly apart, and
    // a slow flutter keeps it alive. Blended IN over ~0.3 s like every other
    // pose change here so leaving flight never snaps.
    if (this.flyBlend > 0.01) {
      const b = this.flyBlend
      const to = (cur: number, target: number) => cur + (target - cur) * b
      const h = clamp(this.speed / P.flySpeed, 0, 1.25)
      const glide = clamp((h - 0.05) / 0.75, 0, 1)
      const flutter = Math.sin(t * 2.6)
      // Whole-body pitch: legs + torso tip forward together around the hips.
      r.hips.rotation.x = to(r.hips.rotation.x, 0.18 + glide * 1.2 + clamp(vyNorm, -1, 1) * 0.1)
      // Wings: arms out to the sides and swept back; hands relaxed.
      r.armL.rotation.x = to(r.armL.rotation.x, 0.42 + glide * 0.55 + flutter * 0.04)
      r.armR.rotation.x = to(r.armR.rotation.x, 0.42 + glide * 0.55 - flutter * 0.04)
      r.armL.rotation.z = to(r.armL.rotation.z, -0.75 - glide * 0.35)
      r.armR.rotation.z = to(r.armR.rotation.z, 0.75 + glide * 0.35)
      r.foreL.rotation.x = to(r.foreL.rotation.x, -0.18)
      r.foreR.rotation.x = to(r.foreR.rotation.x, -0.18)
      // Legs trail straight, a little apart, with a slow scissor in a glide.
      r.legL.rotation.x = to(r.legL.rotation.x, 0.06 + flutter * 0.05 * glide)
      r.legR.rotation.x = to(r.legR.rotation.x, 0.1 - flutter * 0.05 * glide)
      r.legL.rotation.z = 0.05 * b
      r.legR.rotation.z = -0.05 * b
      r.shinL.rotation.x = to(r.shinL.rotation.x, 0.06)
      r.shinR.rotation.x = to(r.shinR.rotation.x, 0.06)
      // Hovering: legs hang and the torso stays upright (already handled by
      // glide -> 0). Slight bank into turns rides on the existing spine roll.
      r.spine.rotation.x = to(r.spine.rotation.x, 0.06 + glide * 0.1)
    }

    // --- Swim pose: treading water when still, breaststroke when cruising,
    // flat front crawl at sprint speed. Blended in/out like the flight pose.
    if (this.swimBlend > 0.01) {
      const b = this.swimBlend
      const to = (cur: number, target: number) => cur + (target - cur) * b
      const mv = clamp(this.speed / (P.swimSpeed * 0.9), 0, 1)
      const crawl = clamp((this.speed - P.swimSpeed * 0.95) / (P.swimSprint - P.swimSpeed * 0.95), 0, 1)
      const sp = this.swimPhase
      const s = Math.sin(sp), c = Math.cos(sp)

      // Body: upright while treading, tipping flat (prone) as you get going.
      r.hips.rotation.x = to(r.hips.rotation.x, 0.02 + (0.28 + crawl * 1.10) * mv)
      r.spine.rotation.x = to(r.spine.rotation.x, 0.04 + crawl * 0.10)
      // Treading sways gently; the crawl rolls the torso with each arm.
      r.spine.rotation.z += Math.sin(t * 1.6) * 0.05 * (1 - mv) - Math.sin(sp) * 0.12 * crawl * mv

      // --- arms ---------------------------------------------------------
      // Treading: hands scull out to the sides in slow figure-eights.
      const scull = Math.sin(t * 1.9)
      const treadX = 0.18 + scull * 0.20
      const treadZ = 1.02 + Math.sin(t * 1.9 + 1.1) * 0.16
      const treadFore = -0.75 - scull * 0.25
      // Breaststroke: both arms reach forward, sweep wide, then press back.
      const bsX = -0.42 + 0.5 * c
      const bsZ = lerp3(0.16, 0.95, 0.5 + 0.5 * c)
      const bsFore = -0.30 - 0.5 * (0.5 - 0.5 * s)
      // Front crawl: each arm windmills a full turn per cycle, half a turn
      // apart — one hand enters ahead of the head while the other exits by
      // the hip. The elbow folds through the recovery, straightens to catch.
      const crXL = -sp
      const crXR = -(sp + Math.PI)
      const crZ = 0.16
      const crForeL = -0.18 - 0.55 * clamp(Math.sin(sp + 1.2), 0, 1)
      const crForeR = -0.18 - 0.55 * clamp(Math.sin(sp + 1.2 + Math.PI), 0, 1)

      r.armL.rotation.x = to(r.armL.rotation.x, lerp3(treadX, lerp3(bsX, crXL, crawl), mv))
      r.armR.rotation.x = to(r.armR.rotation.x, lerp3(treadX, lerp3(bsX, crXR, crawl), mv))
      r.armL.rotation.z = to(r.armL.rotation.z, -lerp3(treadZ, lerp3(bsZ, crZ, crawl), mv))
      r.armR.rotation.z = to(r.armR.rotation.z, lerp3(treadZ, lerp3(bsZ, crZ, crawl), mv))
      r.foreL.rotation.x = to(r.foreL.rotation.x, lerp3(treadFore, lerp3(bsFore, crForeL, crawl), mv))
      r.foreR.rotation.x = to(r.foreR.rotation.x, lerp3(treadFore, lerp3(bsFore, crForeR, crawl), mv))

      // --- legs ---------------------------------------------------------
      // Treading: slow eggbeater, knees cycling out of phase.
      const egg = Math.sin(t * 1.8)
      const treadLegL = -0.22 + egg * 0.30
      const treadLegR = -0.22 - egg * 0.30
      const treadShinL = 0.85 + egg * 0.35
      const treadShinR = 0.85 - egg * 0.35
      // Breaststroke: knees draw up and snap together with the arm press.
      const bsLeg = 0.12 + 0.42 * (0.5 - 0.5 * c)
      const bsShin = 0.12 + 0.85 * (0.5 - 0.5 * c)
      // Crawl: flutter kick at twice the arm rate, legs nearly straight.
      const flutter = Math.sin(sp * 2)
      const crLegL = 0.12 + flutter * 0.20
      const crLegR = 0.12 - flutter * 0.20
      const crShin = 0.16 + Math.abs(flutter) * 0.14

      r.legL.rotation.x = to(r.legL.rotation.x, lerp3(treadLegL, lerp3(bsLeg, crLegL, crawl), mv))
      r.legR.rotation.x = to(r.legR.rotation.x, lerp3(treadLegR, lerp3(bsLeg, crLegR, crawl), mv))
      r.shinL.rotation.x = to(r.shinL.rotation.x, lerp3(treadShinL, lerp3(bsShin, crShin, crawl), mv))
      r.shinR.rotation.x = to(r.shinR.rotation.x, lerp3(treadShinR, lerp3(bsShin, crShin, crawl), mv))
      r.legL.rotation.z = -0.06 * b
      r.legR.rotation.z = 0.06 * b
    }

    // --- Head / neck: camera tracking (GTA-style), or movement/idle look ---
    // When a camera look target is set (local player + networked peers),
    // the gaze follows the camera direction, but the body-relative yaw is
    // clamped to a human range and split across torso twist, neck and head.
    // Looking behind the body stops at the limit: the neck never breaks.
    // Torso twist is added to the gait twist already on the spine.
    const LK = CONFIG.look
    let targetYaw: number, targetPitch: number
    if (this.camLook) {
      const rel = angleDelta(this.yaw, this.camLookYaw)
      targetYaw = clamp(rel, -LK.maxYaw, LK.maxYaw)
      targetPitch = clamp(this.camLookPitch, -LK.maxPitchUp, LK.maxPitchDown)
    } else if (this.speed > 0.5) {
      const moveYaw = Math.atan2(this.velocity.x, this.velocity.z)
      const rel = this.velocity.lengthSq() > 0.1 ? angleDelta(this.yaw, moveYaw) : 0
      targetYaw = clamp(rel * 0.55, -0.6, 0.6)
      targetPitch = 0.04 + gaitB * 0.08
    } else {
      targetYaw = Math.sin(t * 0.31) * 0.42 + Math.sin(t * 0.83) * 0.16
      targetPitch = Math.sin(t * 0.47) * 0.07
    }
    targetPitch += landEnv * 0.22 - stagEnv * 0.28 + this.mantleBlend * 0.12
    const shake = Math.sin(t * 23) * 0.1 * stagEnv
    const yawGoal = clamp(targetYaw + shake, -LK.maxYaw, LK.maxYaw)
    const pitchGoal = clamp(targetPitch, -LK.maxPitchUp, LK.maxPitchDown)
    this.lookYaw += angleDelta(this.lookYaw, yawGoal) * damp(dt, LK.yawRate)
    this.lookPitch += (pitchGoal - this.lookPitch) * damp(dt, LK.pitchRate)
    // Clamp after smoothing too (damping never overshoots, belt & braces).
    this.lookYaw = clamp(this.lookYaw, -LK.maxYaw, LK.maxYaw)
    this.lookPitch = clamp(this.lookPitch, -LK.maxPitchUp, LK.maxPitchDown)

    const gaitSpineY = r.spine.rotation.y
    let torsoLookY = 0
    let neckHeadY = this.lookYaw
    if (this.camLook) {
      torsoLookY = clamp(this.lookYaw * LK.torsoShare, -LK.torsoMax, LK.torsoMax)
      // Head counter-rotates the gait twist so the gaze stays on the
      // camera target instead of drifting with each step.
      neckHeadY = this.lookYaw - torsoLookY - gaitSpineY
    }
    r.spine.rotation.y += torsoLookY
    r.neck.rotation.y = neckHeadY * LK.neckShare
    r.head.rotation.y = neckHeadY * (1 - LK.neckShare)
    // Pitch split between neck and head + spine-lean compensation so the
    // gaze stays level-ish, like a real neck (not a hinge at the skull).
    r.neck.rotation.x = this.lookPitch * LK.neckPitchShare - r.spine.rotation.x * 0.2
    r.head.rotation.x = this.lookPitch * (1 - LK.neckPitchShare) - r.spine.rotation.x * 0.45
    // In flight the body lies flat: lift the gaze back up so you look ahead
    // over your own hands instead of at the ground 2 m below your chin.
    if (this.flyBlend > 0.01) {
      const lift = this.flyBlend * clamp(r.hips.rotation.x, 0, 1.4)
      r.neck.rotation.x -= lift * 0.3
      r.head.rotation.x -= lift * 0.42
    }
    // Same in the water: keep the face above the surface while swimming flat.
    if (this.swimBlend > 0.01) {
      const lift = this.swimBlend * clamp(r.hips.rotation.x, 0, 1.4)
      r.neck.rotation.x -= lift * 0.34
      r.head.rotation.x -= lift * 0.46
    }

    // Final pass: no limb/body segment may clip through the world.
    // Core segments push the root out; limb segments bend their joints
    // away (Jacobian-transpose solve). Runs after all pose code, every
    // frame the pose is rebuilt — corrections are re-derived each frame.
    if (!this.scripted) this.resolveSegmentClipping()

    // Rate-limit final joint angles: collision bends (and any other
    // pose component) must RELEASE smoothly over several frames when
    // they vanish, never snap back in one frame. Legit gait motion is
    // well under these rates at any normal frame rate.
    this.applyJointRateLimits(dt)

    // --- Ankles: gait-integrated foot roll ------------------------------
    // The ankle is part of the walk/run cycle, not a flat-sole clamp:
    // heel strike (toes up) -> flat through loading -> heel lift and
    // toe-off push (toes down) -> toes relax in early swing -> dorsiflex
    // through mid/late swing to prepare the next strike. These are ANKLE
    // angles relative to the shin (the natural joint motion) so the shoe
    // follows the leg chain like a real foot. Two overrides:
    //  - On a surface (floor/tread): sole goes FLAT (world pitch 0), so a
    //    high-knee stair step still plants flat instead of stabbing down.
    //  - In the air: toes point (more as it falls, reaching for the ground).
    // Done LAST from the final leg+shin angles (post collision-bend and
    // rate-limit) so solver bends can't tilt the shoe.
    {
      const fx2 = Math.sin(this.yaw), fz2 = Math.cos(this.yaw)
      const rx2 = Math.cos(this.yaw), rz2 = -Math.sin(this.yaw)
      // Desired world sole pitch from the same gait phase (0 = flat,
      // + = toe down). The ankle joint angle is world pitch minus the
      // shin chain (leg + shin), so the shoe rolls heel->toe on the ground
      // instead of tilting with the shin. Idle (mb -> 0) targets flat.
      const worldPitchL = rollVal(pL) * mb
      const worldPitchR = rollVal(pR) * mb
      const rollAmp = 1 - stairBoost * 0.15
      // 1 when the shoe sole should lock flat on the surface under it:
      // on stairs / near any riser or edge. On open flat ground (walks,
      // runs) the ankle is free to roll through heel-strike -> toe-off.
      const surfFlat = (sideX: number, leg: number, shin: number) => {
        const ls = leg + shin
        const zL = (-0.46 * Math.sin(leg) - 0.405 * Math.sin(ls)) * BS
        const fy = pos.y + r.hips.position.y - 0.06 * BS - (0.46 * Math.cos(leg) + 0.405 * Math.cos(ls)) * BS
        const hx = r.hips.position.x + sideX
        const fxp = pos.x + fx2 * zL + rx2 * hx
        const fzp = pos.z + fz2 * zL + rz2 * hx
        const g = this.supportHeightAt(fxp, fzp, pos.y)
        const h = fy - 0.0375 * BS - g
        const t = clamp((h - 0.02) / 0.06, 0, 1)
        const air = 1 - t * t * (3 - 2 * t)
        // Is this foot on/near a step (stair tread, platform rim)?
        // Probe 0.45 m out so a foot mid-tread still sees the next riser.
        const d = 0.45 * BS
        const spread = Math.max(
          Math.abs(this.supportHeightAt(fxp + d, fzp, pos.y) - g),
          Math.abs(this.supportHeightAt(fxp - d, fzp, pos.y) - g),
          Math.abs(this.supportHeightAt(fxp, fzp + d, pos.y) - g),
          Math.abs(this.supportHeightAt(fxp, fzp - d, pos.y) - g))
        const onSteps = Math.max(clamp(this.slopePitch * 8, 0, 1), spread > 0.04 ? 1 : 0)
        return air * onSteps
      }
      const legLx = r.legL.rotation.x, shinLx = r.shinL.rotation.x
      const legRx = r.legR.rotation.x, shinRx = r.shinR.rotation.x
      const flatL = -(legLx + shinLx)
      const flatR = -(legRx + shinRx)
      // Natural ankle range for the free (airborne) gait; a planted foot
      // is not range-limited because it must stay flat on its surface.
      const relL = clamp(worldPitchL * rollAmp - (legLx + shinLx), -1.0, 1.0)
      const relR = clamp(worldPitchR * rollAmp - (legRx + shinRx), -1.0, 1.0)
      // Air: toes pointed in WORLD pitch, reaching more as the body falls
      const airWorld = 0.18 + 0.24 * this.airFallLatch
      const airL = clamp(airWorld - (legLx + shinLx), -0.5, 0.95)
      const airR = clamp(airWorld - (legRx + shinRx), -0.5, 0.95)
      // Air blend first, THEN the surface override: a foot that is on a
      // tread/floor is flat even if the body still carries some air
      // blend from a recent landing (otherwise the sole stayed tilted).
      const preL = relL + (airL - relL) * this.airBlend
      const preR = relR + (airR - relR) * this.airBlend
      const fbL = surfFlat(-0.115 * BS, legLx, shinLx)
      const fbR = surfFlat(0.115 * BS, legRx, shinRx)
      const tgtL = preL + (clamp(flatL, -1.25, 1.25) - preL) * fbL
      const tgtR = preR + (clamp(flatR, -1.25, 1.25) - preR) * fbR
      // Rate-cap only the ankle's own step (24 rad/s > the 20 rad/s leg
      // cap, so a planted sole still tracks leg-bend changes exactly, but
      // the flat↔roll hand-off on touchdown/lift-off can't pop).
      const maxA = 24 * dt
      const curL = r.ankleL.rotation.x, curR = r.ankleR.rotation.x
      r.ankleL.rotation.x = clamp(curL + clamp(clamp(tgtL, -1.25, 1.25) - curL, -maxA, maxA), -1.25, 1.25)
      r.ankleR.rotation.x = clamp(curR + clamp(clamp(tgtR, -1.25, 1.25) - curR, -maxA, maxA), -1.25, 1.25)
    }

    // --- scripted vehicle seat: the LAST word on joint angles -------------
    // Runs after gait, collision bends, rate limits and the ankle pass, so
    // the seated driver pose is never fought by the walking controller.
    // `blend` is the mix factor, so getting in and out stays continuous.
    // (The door hand also runs standing outside the car, where `blend` is 0.)
    if (this.seatParams.blend > 0.0005 || (this.seatParams.doorReach ?? 0) > 0.0005) {
      if (!this.seatRig) this.seatRig = makeSeatRig()
      applySeatPose(r, this.seatParams, this.seatRig)
    }

  }

  /**
   * Scripted vehicle pose: advance the rig (no physics, no gait) toward the
   * seated driver described by `p`. The vehicle owns this character's
   * transform while it is seated — the caller places `group` itself.
   */
  animateSeat(dt: number, p: SeatPoseParams, def?: import('../config').CarModelDef) {
    if (def) {
      let rig = this.seatRigs.get(def.glb)
      if (!rig) { rig = makeSeatRig(def); this.seatRigs.set(def.glb, rig) }
      this.seatRig = rig
    }
    this.seatParams = p
    this.speed = 0
    this.velocity.set(0, 0, 0)
    this.grounded = true
    this.animate(dt, true)
  }

  /** Drop the scripted vehicle pose (a sequence was aborted / respawned). */
  clearSeatPose() {
    this.seatParams = { blend: 0, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0 }
    this.scripted = false
  }

  private applyJointRateLimits(dt: number) {
    if (dt <= 0) return
    const rig = this.rig
    const entries: Array<[THREE.Object3D, number]> = [
      [rig.spine, 6], // torso: slow, heavy
      // Neck/head: quick enough to follow the camera, capped so a sudden
      // flip of the look target (camera whip, respawn) can't snap the head.
      [rig.neck, 10], [rig.head, 10],
      [rig.legL, 20], [rig.legR, 20],
      [rig.shinL, 20], [rig.shinR, 20],
      [rig.armL, 20], [rig.armR, 20],
      [rig.foreL, 20], [rig.foreR, 20],
    ]
    for (const [obj, rate] of entries) {
      for (const axis of ['x', 'y', 'z'] as const) {
        const key = obj.uuid + axis
        const cur = obj.rotation[axis]
        const prev = this.prevJoint.get(key)
        if (prev === undefined) { this.prevJoint.set(key, cur); continue }
        const maxD = rate * dt
        const clamped = prev + clamp(cur - prev, -maxD, maxD)
        obj.rotation[axis] = clamped
        this.prevJoint.set(key, clamped)
      }
    }
  }

  private resolveSegmentClipping() {
    const midOf = (seg: BodySegment, out: THREE.Vector3) => {
      seg.a.getWorldPosition(_sa)
      seg.b.getWorldPosition(_sb)
      return out.copy(_sa).lerp(_sb, 0.5)
    }
    // Cumulative per-joint budget for this frame: collision may bend a
    // joint at most ~0.5 rad per frame, never ratcheting unbounded.
    const spent = new Map<string, number>()
    for (let iter = 0; iter < 6; iter++) {
      const hit = findWorstPenetration(this.segments, this.colliders)
      if (!hit) return
      if (hit.seg.core) {
        this.group.position.x += hit.push.x
        this.group.position.z += hit.push.z
        continue
      }
      // Nudge each joint of the offending limb so the segment midpoint
      // moves along the needed push direction (measured derivative).
      for (const joint of hit.seg.joints) {
        const key = joint.obj.uuid + joint.axis
        const used = spent.get(key) ?? 0
        const room = 0.5 - Math.abs(used)
        if (room <= 0) continue
        midOf(hit.seg, _midA)
        joint.obj.rotation[joint.axis] += 0.06
        midOf(hit.seg, _midB)
        joint.obj.rotation[joint.axis] -= 0.06
        _deriv.copy(_midB).sub(_midA).multiplyScalar(1 / 0.06)
        const denom = _deriv.lengthSq()
        if (denom < 1e-6) continue
        const delta = clamp(clamp((hit.push.dot(_deriv) / denom) * 1.1, -0.12, 0.12), -room, room)
        joint.obj.rotation[joint.axis] += delta
        spent.set(key, used + delta)
      }
    }
  }

  dispose(scene: THREE.Scene) {
    scene.remove(this.group)
    this.group.traverse((o) => {
      if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose() }
    })
  }
}
