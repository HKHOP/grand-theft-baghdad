import { CONFIG, CAR_SCALE } from '../config'
import { obbBounds, obbContact } from '../world/obb'
import type { BoxCollider, ObbFootprint } from '../world/types'
import {
  driveCurve, driveSplit, dragDecel, gearRatio, torqueCurve, tractionCurve,
  TOP_GEAR_RATIO, type Handling,
} from './handling'
import { surfaceEffect, SURFACES, type SurfaceFn, type SurfaceKind } from './surface'

/** One wheel's geometry in car-local metres (+Z forward, +X left, origin on ground). */
export interface WheelGeom {
  lx: number
  lz: number
  radius: number
  front: boolean
}
/** 4 wheels: [front-left, front-right, rear-left, rear-right]. */
export type WheelSet = [WheelGeom, WheelGeom, WheelGeom, WheelGeom]

export interface CarControl {
  throttle: number
  steer: number
  handbrake: boolean
}

export interface CarEnv {
  colliders: readonly BoxCollider[]
  ground: (x: number, z: number, refY?: number) => number
  surface: SurfaceFn
  /** Boxes to ignore in world collisions (other cars' foot boxes). */
  ignore?: ReadonlySet<BoxCollider> | null
}

/** Live state of one wheel (read by the rig sync + effects + tests). */
export interface WheelState {
  geom: WheelGeom
  /** Suspension compression (m, positive = compressed above static sag). */
  compression: number
  prevCompression: number
  contact: boolean
  /** Normal load on the tyre (N). */
  load: number
  surface: SurfaceKind
  surfaceGrip: number
  slipAngle: number
  slipRatio: number
  /** 0..1: how hard the tyre is sliding (for skid smoke / marks). */
  skid: number
  /** Wheel spin rate (rad/s) and accumulated angle (rad). */
  spin: number
  spinAngle: number
  groundY: number
  /** World contact point (x, z). */
  wx: number
  wz: number
  /** 0..1 drive share of this wheel this step (0 = not driven). */
  drive: number
  braking: boolean
}

export interface ContactInfo {
  x: number
  z: number
  nx: number
  nz: number
  /** Impact speed along the normal (m/s, positive = hit). */
  impact: number
}

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)
const P = () => CONFIG.car.physics

/**
 * GTA V-style vehicle dynamics: a rigid chassis on four raycast spring/damper
 * wheels, driven through a geared engine and tyres that obey GTA's traction
 * curve.
 *
 *   - Each wheel: spring + damper + anti-roll bar → normal load (`load`).
 *   - Tyre force: slip angle → lateral grip curve; slip ratio → longitudinal
 *     grip curve; both clamped by a friction circle of `tractionCurveMax`
 *     times load, so weight transfer (front/rear, left/right) changes grip
 *     exactly as it does in GTA.
 *   - Engine: flat torque to 80 % rpm, 60 % at the limiter, gear ratios from
 *     3.33 to 0.9, drive bias per axle, low-speed traction loss for wheelspin.
 *   - Brakes: per-axle bias; the handbrake locks the rear wheels (they slide at
 *     the minimum-grip curve, so the tail steps out) — GTA's handbrake turn.
 *   - Chassis: vertical + pitch + roll spring-mass dynamics driven by those
 *     wheel loads and by inertial weight transfer through the CoM/roll-centre
 *     arm. Pitch and roll are real rotations of the body (and drive the rig).
 *   - Surfaces: every wheel samples the surface it is rolling on (asphalt,
 *     sand, dirt, grass, water) — grip, rolling drag and top-speed cap come
 *     from the surface table, scaled by the car's `tractionLossMult`.
 *
 * Purely simulated: no rendering, so the headless harness can step it and
 * assert speeds, 0-100, braking distances, skidpad g and gearshifts.
 */
export class CarPhysics {
  // ---- world state ----------------------------------------------------
  x = 0
  y = 0
  z = 0
  yaw = 0
  /** World velocity (m/s). */
  vx = 0
  vy = 0
  vz = 0
  yawRate = 0
  /** Body pitch (rotation about the car's left axis; + = nose down) and roll
   *  (rotation about the forward axis; + = leaning right / left side up). */
  pitch = 0
  roll = 0
  pitchVel = 0
  rollVel = 0
  /** Speed along the nose (m/s, signed) — the HUD/network see this. */
  speed = 0
  /** Sideways slip angle of the whole car (rad): 0 = gripping. */
  slipAngle = 0
  /** Distance travelled (m) since spawn (spawns a dust trail on dirt). */
  odo = 0

  // ---- controls / drivetrain -------------------------------------------
  engineOn = false
  /** Front wheel angle (rad, + = pointing left). */
  steerAngle = 0
  gear = 1
  /** Engine revolutions as a 0..1 fraction of the redline. */
  rpm = 0
  shiftT = 0
  throttle = 0
  /** Rear-wheel handbrake engaged this step. */
  handbrake = false
  braking = false
  /** Wheel spin angle (rad) — the tyre meshes roll by this. */
  wheelSpin = 0
  /** 0..1: how hard the car is sliding (drives tyre smoke + skid marks). */
  skid = 0
  /** Surface under the middle of the car. */
  surface: SurfaceKind = 'asphalt'
  /** Chassis damage 0..1 from impacts (GTA barely drivable past ~0.8). */
  damage = 0
  /** Last impact this step (for audio / HUD / tests). */
  lastHit: ContactInfo | null = null

  // ---- flipped / righting ------------------------------------------------
  private tipped = false
  private righting = 0
  airborne = false

  // ---- derived / internal ------------------------------------------------
  private wheels: WheelState[]
  private sag0: number
  private springK: number
  private dampC: number
  private dampR: number
  private arbK: [number, number]
  private inertia: { pitch: number; roll: number; yaw: number }
  private comHeight: number
  private pitchArm: number
  private track: number
  private wheelBase: number
  private halfW: number
  private halfL: number
  private bodyH: number
  /** Offset of the rig bbox centre from the car origin (car-local: +X left,
   *  +Z forward). The models are re-centred but not to the millimetre. */
  private centerX: number
  private centerZ: number
  /** The car's exact oriented footprint (also stored on its foot collider). */
  private footObb: ObbFootprint = { cx: 0, cz: 0, hw: 0, hl: 0, yaw: 0 }
  /** One stable collider box for pedestrians/cameras/ragdolls (identity must
   *  not churn: the world collider list and ignore-sets hold references). */
  private footBox: BoxCollider = {
    minX: 0, maxX: 0, minZ: 0, maxZ: 0, height: 1.45, kind: 'prop',
  }
  private footBoxes: BoxCollider[] = []
  private selfBoxes: Set<BoxCollider> = new Set()
  private acc = 0
  private wheelInertia: number

  constructor(
    private H: Handling,
    wheels: WheelSet,
    dims: {
      halfWidth: number; halfLength: number; bodyHeight: number
      centerX?: number; centerZ?: number
    },
  ) {
    this.halfW = dims.halfWidth
    this.halfL = dims.halfLength
    this.bodyH = dims.bodyHeight
    this.centerX = dims.centerX ?? 0
    this.centerZ = dims.centerZ ?? 0
    this.wheels = wheels.map((g) => ({
      geom: g, compression: 0, prevCompression: 0, contact: false, load: 0,
      surface: 'asphalt', surfaceGrip: 1, slipAngle: 0, slipRatio: 0, skid: 0,
      spin: 0, spinAngle: 0, groundY: 0, wx: 0, wz: 0, drive: 0, braking: false,
    }))

    const wb = Math.abs((wheels[0].lz + wheels[1].lz) / 2 - (wheels[2].lz + wheels[3].lz) / 2)
    const tr = Math.abs((wheels[0].lx + wheels[2].lx) / 2 - (wheels[1].lx + wheels[3].lx) / 2)
    this.wheelBase = wb > 1.2 * CAR_SCALE ? wb : 2.9 * CAR_SCALE
    this.track = tr > 1.0 * CAR_SCALE ? tr : 1.7 * CAR_SCALE

    // Suspension: static sag from fSuspensionForce (soft = more sag), spring
    // rate that holds the car at that sag, dampers as a fraction of critical.
    const g = -P().gravity
    this.sag0 = clamp(P().sagRatio / this.H.suspensionForce, 0.025, 0.14)
    this.springK = (this.H.mass * g) / (4 * this.sag0)
    const cCrit = 2 * Math.sqrt(this.springK * (this.H.mass / 4))
    this.dampC = cCrit * P().dampRatio * (this.H.suspensionCompDamp / 1.2)
    this.dampR = cCrit * P().dampRatio * (this.H.suspensionReboundDamp / 1.2)
    this.arbK = [
      this.springK * P().arbGain * this.H.antiRollBarForce * this.H.antiRollBarBiasFront * 2,
      this.springK * P().arbGain * this.H.antiRollBarForce * (1 - this.H.antiRollBarBiasFront) * 2,
    ]

    // Inertias from the car's own size × GTA's vecInertiaMultiplier.
    this.inertia = {
      pitch: (this.H.mass * this.wheelBase ** 2 / 12) * this.H.inertia[0],
      roll: (this.H.mass * this.track ** 2 / 12) * this.H.inertia[1],
      yaw: (this.H.mass * (this.wheelBase ** 2 + this.track ** 2) / 12) * this.H.inertia[2],
    }
    // CoM height above the origin plane (GTA z offset is up) — drives weight
    // transfer together with the roll-centre heights.
    this.comHeight = Math.max(0.25, this.bodyH * 0.42 + this.H.comOffset[2])
    const rc = (this.H.rollCentreHeightFront + this.H.rollCentreHeightRear) / 2
    const rollArm = Math.max(0.04, this.comHeight - rc)
    this.pitchArm = Math.max(0.05, this.comHeight * 0.85)
    this.comHeight = rollArm // reuse as the roll arm
    this.wheelInertia = this.H.mass * P().wheelInertia * (wheels[0].radius ** 2)

    // Collision shape: the exact oriented body box (halfW × halfL from the
    // rig bbox). World/car contacts solve OBB-vs-AABB/OBB by SAT; the single
    // foot collider carries the same OBB for characters, ragdolls and camera.
    this.footObb.hw = this.halfW
    this.footObb.hl = this.halfL
    this.footBox.obb = this.footObb
    this.footBoxes = [this.footBox]
    this.selfBoxes = new Set(this.footBoxes)
    this.updateFootBoxes()
  }

  // ---- mass & geometry for the collision solver ------------------------
  get mass() { return this.H.mass }
  get handling() { return this.H }
  get wheelStates(): readonly WheelState[] { return this.wheels }
  get footColliders(): readonly BoxCollider[] { return this.footBoxes }
  get selfBoxColliderSet(): ReadonlySet<BoxCollider> { return this.selfBoxes }
  get bodyLength() { return this.halfL * 2 }
  get bodyWidth() { return this.halfW * 2 }
  /** Current oriented footprint (live object, synced to the car's pose). */
  get obb(): ObbFootprint {
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw)
    // local +X (left) = (cy, -sy), local +Z (forward) = (sy, cy)
    this.footObb.cx = this.x + this.centerX * cy + this.centerZ * sy
    this.footObb.cz = this.z - this.centerX * sy + this.centerZ * cy
    this.footObb.yaw = this.yaw
    return this.footObb
  }

  /** On its side or roof: no driving, only getting out (and shoving it back). */
  get flipped() { return Math.abs(this.roll) > P().flipAngle }
  get rightingUp() { return this.righting > 0 }

  /** Visual lift of a rolled body so it rests on its side/roof, not through it. */
  get rollLift() {
    if (!this.flipped && Math.abs(this.roll) < 0.2) return 0
    return Math.abs(Math.sin(this.roll)) * this.halfW
      + Math.max(0, -Math.cos(this.roll)) * this.bodyH
  }
  /** World Y for the model root (chassis origin + rolled-body lift). */
  get renderY() { return this.y + this.rollLift }

  /** Try to shove it back onto its wheels (GTA's "flip vehicle" shove). */
  tryRightUp(): boolean {
    if (!this.flipped || this.righting > 0) return false
    if (Math.random() > P().flipBackChance) {
      this.rollVel = -Math.sign(this.roll) * 1.6
      return false
    }
    this.righting = P().flipBackTime
    return true
  }

  /** Put the car at a spot, at rest, on the ground. */
  placeAt(x: number, z: number, yaw: number, ground: (x: number, z: number) => number) {
    this.x = x; this.z = z; this.yaw = yaw
    this.y = ground(x, z)
    this.vx = 0; this.vy = 0; this.vz = 0
    this.yawRate = 0; this.pitch = 0; this.roll = 0
    this.pitchVel = 0; this.rollVel = 0
    this.speed = 0; this.slipAngle = 0
    this.steerAngle = 0; this.gear = 1; this.rpm = 0; this.shiftT = 0
    this.airborne = false; this.tipped = false; this.righting = 0
    for (const w of this.wheels) {
      w.spin = 0; w.slipAngle = 0; w.slipRatio = 0; w.skid = 0; w.load = 0; w.contact = false
      w.compression = this.sag0; w.prevCompression = this.sag0
    }
    this.updateFootBoxes()
  }

  /** Drop the car into motion along its nose at `v` m/s (tests, ramps, spawns). */
  setSpeed(v: number) {
    this.vx = Math.sin(this.yaw) * v
    this.vz = Math.cos(this.yaw) * v
    this.speed = v
  }

  /** World position of a car-local point (x left, y up, z forward). */
  toWorld(lx: number, ly: number, lz: number, out: { x: number; y: number; z: number }) {
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw)
    const sr = Math.sin(this.roll), cr = Math.cos(this.roll)
    const sp = Math.sin(this.pitch), cp = Math.cos(this.pitch)
    // Rz(roll) then Rx(pitch) then Ry(yaw)
    const rx = lx * cr
    const ry = lx * sr * cp - lz * sp + ly * cp
    const rz = lx * sr * sp + lz * cp - ly * sp
    out.x = this.x + rx * cy + rz * sy
    out.y = this.y + ry
    out.z = this.z - rx * sy + rz * cy
    return out
  }

  /**
   * Advance the simulation. Sub-steps internally so a 60 Hz frame gets two
   * 120 Hz physics passes — GTA's own wheel model integrates at a fixed rate
   * for exactly this reason (frame-rate-dependent top speed).
   */
  step(dt: number, ctrl: CarControl, env: CarEnv) {
    if (!(dt > 0)) return
    // Cleared once per FRAME, not per substep: at high tick rates this frame
    // runs two 120 Hz substeps and the impact is usually in the first one —
    // resetting inside the substep threw the crash away before anyone saw it.
    this.lastHit = null
    const h = 1 / P().hz
    if (dt < h) {
      // Slow motion hands us frame-sized steps far below the fixed rate. Run
      // them directly: waiting for the accumulator to fill would move the car
      // once every few frames, which is what looked like lag while the world
      // crawled. A tiny step is more accurate than a 1/120 one, never less.
      this.substep(dt, ctrl, env)
      this.acc = 0
      this.updateFootBoxes()
      return
    }
    this.acc += dt
    let n = 0
    while (this.acc >= h && n < 8) {
      this.substep(h, ctrl, env)
      this.acc -= h
      n++
    }
    // Keep the foot collider in sync with the solved pose for every caller
    // (Cars re-syncs after car-vs-car separation too).
    this.updateFootBoxes()
  }

  /** One fixed physics substep. */
  private substep(dt: number, ctrl: CarControl, env: CarEnv) {
    const H = this.H
    const G = -P().gravity
    const canDrive = this.engineOn && !this.flipped && this.righting <= 0
    const throttle = canDrive ? clamp(ctrl.throttle, -1, 1) : 0
    const steerIn = clamp(ctrl.steer, -1, 1)
    this.throttle = throttle
    // The handbrake is mechanical: it still holds with the engine off (that is
    // what stops a parked car rolling away when you get out).
    this.handbrake = ctrl.handbrake && !this.flipped && this.righting <= 0

    // --- body-frame velocity ------------------------------------------------
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw)
    let u = this.vx * sy + this.vz * cy  // forward
    let v = this.vx * cy - this.vz * sy  // left
    const absU = Math.abs(u)

    // --- steering: GTA's steering lock, rate-limited like a hand on a wheel -
    const lock = (H.steeringLock * Math.PI) / 180
    const targetSteer = -steerIn * lock
    const rate = Math.abs(targetSteer) > Math.abs(this.steerAngle)
      ? P().maxSteerRate : P().steerReturnRate
    this.steerAngle += clamp(targetSteer - this.steerAngle, -rate * dt, rate * dt)

    // --- gearbox -------------------------------------------------------------
    const vTop = H.maxFlatVel / 3.6
    const reversing = throttle < -0.05 && u < 0.6
    let ratio = gearRatio(this.gear, H.gears)
    let rpmFrac: number
    if (reversing) {
      ratio = 2.6
      rpmFrac = clamp(absU / (vTop * 0.35), 0, 1)
      this.gear = 0 // reverse (HUD shows R)
    } else {
      if (this.gear < 1) this.gear = 1
      const vGearTop = vTop * (TOP_GEAR_RATIO / ratio)
      rpmFrac = clamp(absU / Math.max(vGearTop, 1), 0, 1.05)
      this.shiftT = Math.max(0, this.shiftT - dt)
      if (this.shiftT <= 0) {
        if (throttle > 0.05 && this.gear < H.gears && rpmFrac > 0.93) {
          this.gear++
          this.shiftT = 0.11 / H.clutchUp
        } else if (this.gear > 1 && rpmFrac < 0.34) {
          this.gear--
          this.shiftT = 0.09 / H.clutchDown
        }
      }
      ratio = gearRatio(this.gear, H.gears)
    }
    this.rpm = rpmFrac
    const shifting = this.shiftT > 0
    const torque = shifting ? 0 : torqueCurve(rpmFrac)

    let driveAccel = 0
    if (throttle > 0.01 && !reversing) {
      driveAccel = H.driveForce * (ratio / TOP_GEAR_RATIO) * torque * P().gToAccel * throttle
    } else if (reversing) {
      driveAccel = -H.driveForce * (ratio / TOP_GEAR_RATIO) * 0.55 * P().gToAccel * -throttle
      // cap reverse speed like GTA's reverse gear
      if (u < -vTop * 0.35) driveAccel = 0
    }
    if (this.damage > 0.75) driveAccel *= clamp(1 - (this.damage - 0.75) * 3.2, 0.25, 1)
    // Surface top-speed cap: drive force fades out above surface.topSpeed.
    const midSurf = surfaceEffect(env.surface(this.x, this.z, this.y), H.tractionLossMult)
    const capV = vTop * midSurf.topSpeed
    if (absU > capV) driveAccel *= clamp(1 - (absU - capV) / Math.max(capV * 0.25, 2), 0, 1)

    // --- brakes --------------------------------------------------------------
    let brakeTotal = 0
    // S (throttle < 0) while rolling forward brakes; W while rolling back brakes.
    if (throttle < -0.01 && u > 0.4) brakeTotal = -throttle * H.brakeForce * P().brakeGain
    else if (throttle > 0.01 && u < -0.4) brakeTotal = throttle * H.brakeForce * P().brakeGain
    this.braking = brakeTotal > 0.05 || this.handbrake
    const brakeFront = brakeTotal * H.brakeBiasFront
    const brakeRear = brakeTotal * (1 - H.brakeBiasFront)
      + (this.handbrake ? H.handBrakeForce * P().handbrakeGain : 0)
    const split = driveSplit(H.driveBiasFront)

    // --- chassis rotation matrix pieces ---------------------------------------
    const sp = Math.sin(this.pitch), cp = Math.cos(this.pitch)
    const sr = Math.sin(this.roll), cr = Math.cos(this.roll)

    // --- suspension: raycast each wheel, spring + damper + anti-roll --------
    let sumF = 0
    let tauX = 0, tauZ = 0
    const comps: number[] = [0, 0, 0, 0]
    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i]
      const g = w.geom
      // world x,z of the wheel (yaw only is plenty for the ground sample)
      const wx = this.x + g.lx * cy + g.lz * sy
      const wz = this.z - g.lx * sy + g.lz * cy
      const mountY = this.y + (g.lx * sr * cp - g.lz * sp)
      const gy = env.ground(wx, wz, this.y)
      w.wx = wx; w.wz = wz; w.groundY = gy
      w.surface = env.surface(wx, wz, this.y)
      const fx = surfaceEffect(w.surface, H.tractionLossMult)
      w.surfaceGrip = fx.grip

      const maxComp = Math.max(0.003, this.sag0 + H.suspensionUpperLimit)
      const minComp = Math.max(-0.02, this.sag0 + H.suspensionLowerLimit)
      const rawComp = this.sag0 + (gy - mountY)
      const contact = rawComp > minComp - 0.005
      const comp = clamp(rawComp, minComp, maxComp)
      if (contact) {
        let compVel = (comp - w.prevCompression) / dt
        compVel = clamp(compVel, -12, 12)
        const damp = compVel > 0 ? this.dampC : this.dampR
        let F = this.springK * comp + damp * compVel
        // hard bump stop when the suspension bottoms out
        if (rawComp > maxComp) F += this.springK * (rawComp - maxComp) * 4
        comps[i] = comp
        w.contact = true
        w.load = Math.max(0, F)
        w.prevCompression = comp
      } else {
        comps[i] = minComp
        w.contact = false
        w.load = 0
        w.prevCompression = minComp
      }
      w.compression = comp
    }

    // Anti-roll bars (front axle = 0,1; rear = 2,3).
    for (let axle = 0; axle < 2; axle++) {
      const a = axle * 2, b = a + 1
      if (!this.wheels[a].contact && !this.wheels[b].contact) continue
      const diff = comps[a] - comps[b]
      const F = this.arbK[axle] * diff
      this.wheels[a].load = Math.max(0, this.wheels[a].load + F)
      this.wheels[b].load = Math.max(0, this.wheels[b].load - F)
    }

    // Vertical force + torque about pitch/roll from the wheel loads.
    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i]
      const F = w.load
      sumF += F
      tauX -= w.geom.lz * F
      tauZ += w.geom.lx * F
    }

    // --- tyre forces ----------------------------------------------------------
    const sd = Math.sin(this.steerAngle), cd = Math.cos(this.steerAngle)
    let FxBody = 0, FzBody = 0, tauY = 0
    let skidSum = 0
    let anyContact = false
    const lowSpeedRef = P().lowSpeedRef
    const topV = Math.max(vTop, 5)
    const downG = H.downforce * 0.035 * clamp(absU / topV, 0, 1)

    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i]
      const g = w.geom
      if (!w.contact) {
        w.slipAngle = 0; w.slipRatio = 0; w.skid = 0; w.drive = 0; w.braking = false
        // spin free-wheels down to nothing in the air
        w.spin *= 1 - Math.min(1, dt * 0.6)
        continue
      }
      anyContact = true
      const load = w.load
      const delta = g.front ? this.steerAngle : 0
      const sdelta = Math.sin(delta), cdelta = Math.cos(delta)

      // Velocity of the contact patch in car-local frame.
      const pvx = v + this.yawRate * g.lz
      const pvz = u - this.yawRate * g.lx
      const vLong = pvx * sdelta + pvz * cdelta
      const vLat = pvx * cdelta - pvz * sdelta
      const absVL = Math.abs(vLong)
      const alpha = Math.atan2(vLat, absVL + 0.8)
      w.slipAngle = alpha

      // Grip budget for this wheel: GTA's traction curve × surface × axle
      // bias, plus downforce, minus launch traction loss on driven wheels.
      const axleBias = (g.front ? H.tractionBiasFront : 1 - H.tractionBiasFront) * 2
      let muPeak = H.tractionCurveMax * w.surfaceGrip * axleBias + downG
      const driveAxle = g.front ? split.front : split.rear
      const wheelDriveAccel = driveAxle > 0 ? driveAccel * driveAxle * 0.5 : 0
      let lossFactor = 1
      if (driveAxle > 0 && Math.abs(driveAccel) > 0.1) {
        lossFactor = 1 - clamp(H.lowSpeedTractionLossMult, 0, 2) * P().lowSpeedLoss
          * (1 - clamp(absVL / lowSpeedRef, 0, 1))
      }
      muPeak = Math.max(0.05, muPeak * lossFactor)
      const muSlide = Math.min(muPeak, H.tractionCurveMin * w.surfaceGrip * axleBias)

      // Lateral: the traction curve.
      let muLat = tractionCurve(
        { ...H, tractionCurveMax: muPeak, tractionCurveMin: muSlide }, alpha)
      let Fy = -muLat * load * Math.sign(alpha)

      // Longitudinal: a spinning wheel driven through its own inertia. The
      // implicit update keeps it stable at any slip speed.
      const R = g.radius
      const vRef = Math.max(absVL, 2)
      const kSlip = (muPeak * load) / (0.14 * vRef)
      const driveF = wheelDriveAccel * H.mass // N at this wheel
      const brakeF = (g.front ? brakeFront : brakeRear) * H.mass * 0.5 // N
      let T = driveF * R
      let brakeT = brakeF * R
      const sgn = Math.sign(w.spin || vLong || 1)
      let omegaNew = (w.spin + (dt / this.wheelInertia) * (T - brakeT * sgn + kSlip * R * vLong))
        / (1 + (dt / this.wheelInertia) * kSlip * R * R)
      if (brakeT > 0 && w.spin * omegaNew < 0) omegaNew = 0 // wheel locked
      if (this.handbrake && !g.front) omegaNew = 0 // handbrake locks the rear
      w.spin = clamp(omegaNew, -260, 260)
      const slipRatio = (w.spin * R - vLong) / Math.max(absVL, 1.5)
      w.slipRatio = slipRatio
      const Fcap = driveCurve(
        { ...H, tractionCurveMax: muPeak, tractionCurveMin: muSlide }, slipRatio) * load
      let Fx = clamp(kSlip * (w.spin * R - vLong), -Fcap, Fcap)
      w.drive = driveF / Math.max(load, 1)
      w.braking = brakeF > 1

      // A locked wheel slides: it loses its cornering grip (handbrake drift).
      if (Math.abs(slipRatio) > P().brakeLockSlip) {
        const lockGrip = muSlide * Math.min(1, Math.abs(alpha) / 0.18)
        Fy = -lockGrip * load * Math.sign(alpha)
      }

      // Friction circle: combined longitudinal + lateral cannot exceed mu·Fz.
      const Fmax = muPeak * load
      const mag = Math.hypot(Fx, Fy)
      if (mag > Fmax && mag > 1e-6) {
        const k = Fmax / mag
        Fx *= k; Fy *= k
      }

      // Tyre force → car-local frame.
      const fL = Fx * sdelta + Fy * cdelta
      const fF = Fx * cdelta - Fy * sdelta
      FxBody += fL
      FzBody += fF
      tauY += g.lz * fL - g.lx * fF

      // Skid amount (0..1) for smoke/marks: sideways slide or locked/spinning.
      const slide = Math.min(1, Math.abs(alpha) / 0.45)
      const spinSlip = Math.min(1, Math.abs(slipRatio) / 0.6)
      w.skid = Math.max(slide * (0.55 + 0.45 * Math.min(1, absVL / 8)), spinSlip)
      skidSum += w.skid
      w.spinAngle += w.spin * dt
    }
    this.skid = skidSum / 4
    this.airborne = !anyContact

    // --- rolling resistance, drag and engine braking -------------------------
    if (anyContact) {
      // GTA's coast behaviour: driveline friction + surface rolling drag.
      if (throttle < 0.02 && throttle > -0.02) {
        const decel = P().engineBrake + H.driveInertia * 0.2
        if (Math.abs(u) > 0.05) {
          FzBody -= Math.sign(u) * decel * H.mass
        }
      }
      // Per-surface tyre drag (materials.dat TYRE_DRAG): stronger the faster
      // you go, never able to push the car backwards.
      let surfDrag = 0
      for (const w of this.wheels) {
        if (!w.contact) continue
        surfDrag += surfaceEffect(w.surface, H.tractionLossMult).drag + P().surfDragScale * 0.005
      }
      surfDrag /= 4
      const dragF = surfDrag * Math.abs(u) * H.mass
      if (Math.abs(u) > 0.05) FzBody -= Math.sign(u) * Math.min(dragF, Math.abs(u) * H.mass / dt * 0.5)
    }
    // Air drag (quadratic, from fInitialDragCoeff).
    if (absU > 0.01) FzBody -= Math.sign(u) * dragDecel(H, absU) * H.mass
    if (Math.abs(v) > 0.01) FxBody -= Math.sign(v) * dragDecel(H, Math.abs(v)) * H.mass * 0.6

    // --- slope gravity (roll downhill, slow uphill) ---------------------------
    const hFL = this.wheels[0].groundY, hFR = this.wheels[1].groundY
    const hRL = this.wheels[2].groundY, hRR = this.wheels[3].groundY
    if (anyContact) {
      const slopeF = ((hFL + hFR) / 2 - (hRL + hRR) / 2) / this.wheelBase
      const slopeL = ((hFL + hRL) / 2 - (hFR + hRR) / 2) / this.track
      FzBody -= H.mass * G * clamp(slopeF, -0.6, 0.6)
      FxBody -= H.mass * G * clamp(slopeL, -0.6, 0.6)
    }

    // --- weight transfer: inertial forces act at the CoM, above the ground --
    tauZ += FxBody * this.comHeight
    tauX -= FzBody * this.pitchArm

    // --- integrate translations ----------------------------------------------
    const aL = FxBody / H.mass
    const aF = FzBody / H.mass
    let ax = aL * cy + aF * sy
    let az = -aL * sy + aF * cy
    this.vx += ax * dt
    this.vz += az * dt
    this.x += this.vx * dt
    this.z += this.vz * dt

    // --- integrate yaw --------------------------------------------------------
    if (anyContact) {
      this.yawRate += (tauY / this.inertia.yaw) * dt
      // Yaw authority is limited by nothing else: the tyres already limit it
      // through their slip-angle curve (that is what makes the car push wide).
    } else {
      // GTA gives a little air steering — enough to line a jump up.
      this.yawRate -= steerIn * P().airYawControl * dt
      this.yawRate *= 1 - Math.min(1, 0.35 * dt)
      // Level the body out a touch in flight (GTA holds the attitude).
      this.pitchVel *= 1 - Math.min(1, 1.2 * dt)
      this.rollVel *= 1 - Math.min(1, 1.2 * dt)
    }
    this.yawRate *= 1 - Math.min(1, P().yawDamp * dt)
    this.yaw += this.yawRate * dt

    // --- integrate vertical + pitch + roll ------------------------------------
    if (!this.tipped && this.righting <= 0) {
      this.vy += ((sumF / H.mass) - G) * dt
      this.y += this.vy * dt

      // Off-road suspension chatter (visual + real small bump input).
      const rough = anyContact
        ? (this.wheels[0].surface ? SURFACES[this.wheels[0].surface].roughness : 0) : 0
      if (rough > 0.05 && absU > 3) {
        this.vy += Math.sin(this.odo * 3.1) * rough * 0.12 * dt * Math.min(absU, 25)
      }

      this.pitchVel += (tauX / this.inertia.pitch) * dt
      this.rollVel += (tauZ / this.inertia.roll) * dt
      this.pitchVel *= 1 - Math.min(1, P().pitchDamp * dt)
      this.rollVel *= 1 - Math.min(1, P().rollDamp * dt)
      this.pitch += this.pitchVel * dt
      this.roll += this.rollVel * dt
      // Body angle limits while upright (the suspension bottoms long before
      // this; the clamp is only a guard against numerical blow-ups).
      this.pitch = clamp(this.pitch, -0.7, 0.7)
      if (Math.abs(this.roll) > P().tipAngle) this.tipped = true
    } else if (this.righting > 0) {
      // Scripted shove back onto the wheels.
      this.righting = Math.max(0, this.righting - dt)
      const dir = Math.sign(this.roll) || 1
      const rate = Math.PI / Math.max(P().flipBackTime, 0.1)
      this.roll -= dir * rate * dt
      this.rollVel = 0
      this.vy = 0
      this.y += (Math.max(this.groundAt(this.x, this.z, env) - this.y, -1) * Math.min(1, 6 * dt))
      if (Math.abs(this.roll) <= P().tipAngle * 0.4) {
        this.roll = dir * P().tipAngle * 0.4
        this.tipped = false
        this.righting = 0
      }
      this.pitch *= 1 - Math.min(1, 3 * dt)
    } else {
      // Past the balance point: gravity finishes the roll-over.
      const dir = Math.sign(this.roll) || 1
      this.rollVel += dir * P().flipGravity * dt
      this.rollVel *= 1 - Math.min(1, P().flipDamp * dt)
      this.roll += this.rollVel * dt
      if (Math.abs(this.roll) >= Math.PI) {
        this.roll = dir * Math.PI
        this.rollVel = 0
      }
      // Settle the chassis on the ground (the rolled body itself is lifted by
      // rollLift() when it is rendered).
      const gy = this.groundAt(this.x, this.z, env)
      this.vy = 0
      this.y += (gy - this.y) * Math.min(1, 12 * dt)
      this.pitch *= 1 - Math.min(1, 2.5 * dt)
      // Let it slide to a stop on its roof.
      this.vx *= 1 - Math.min(1, 2.2 * dt)
      this.vz *= 1 - Math.min(1, 2.2 * dt)
      this.yawRate *= 1 - Math.min(1, 2.5 * dt)
    }

    // --- world collisions (impulse based, with yaw kick) -----------------------
    // (`lastHit` is cleared at the top of step() so a crash in an earlier
    // substep of the same frame still reaches the caller.)
    this.resolveWorld(dt, env)

    // --- land safely on the ground: never let the chassis fall through -------
    const gyCentre = this.groundAt(this.x, this.z, env)
    if (this.y < gyCentre - 0.6) {
      // Tunnel recovery (fell through a bridge gap or a streamed chunk seam).
      this.y = gyCentre
      this.vy = Math.max(0, this.vy)
    }

    // --- rest state: stop the tiny jitter of a parked car --------------------
    if (anyContact && absU < P().restingEps && Math.abs(throttle) < 0.01
      && Math.hypot(this.vx, this.vz) < P().restingEps && Math.abs(this.yawRate) < 0.05) {
      this.vx = 0; this.vz = 0; this.yawRate = 0
    }

    // --- derived readouts ------------------------------------------------------
    u = this.vx * sy + this.vz * cy
    v = this.vx * cy - this.vz * sy
    this.speed = u
    this.slipAngle = absU > 0.5 ? Math.atan2(v, absU) : 0
    this.odo += Math.hypot(this.vx, this.vz) * dt
    this.wheelSpin = this.wheels[2].spinAngle
    this.surface = env.surface(this.x, this.z, this.y)
  }

  /** Ground height under a point, respecting the current body height. */
  private groundAt(x: number, z: number, env: CarEnv) {
    return env.ground(x, z, this.y)
  }

  /**
   * Car vs world boxes: the oriented body box against AABBs (SAT, minimum
   * translation vector) with proper impulse resolution — the push-out kills
   * the normal velocity, tangential friction scrapes speed off, and an
   * off-centre contact spins the car (clipping a pole with a bumper corner
   * swings the tail out, like GTA). The OBB is the measured rig bbox, so
   * flat nose/tail/sides and sharp corners collide where the mesh is.
   */
  private resolveWorld(dt: number, env: CarEnv) {
    const colliders = env.colliders
    const ignore = env.ignore
    const circum = Math.hypot(this.halfW, this.halfL)
    const groundY = this.groundYAt(this.x, this.z, env)
    const boxObb: ObbFootprint = { cx: 0, cz: 0, hw: 0, hl: 0, yaw: 0 }
    let hit: ContactInfo | null = null
    for (let iter = 0; iter < 3; iter++) {
      const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw)
      const carObb = this.obb
      let worst = 0, nx = 0, nz = 0, px = 0, pz = 0
      for (const b of colliders) {
        if (this.selfBoxes.has(b) || (ignore && ignore.has(b))) continue
        const base = b.base ?? 0
        if (b.height <= groundY + P().kerbClearance) continue
        if (this.y + this.bodyH < base || this.y > b.height) continue
        const bcx = (b.minX + b.maxX) / 2, bcz = (b.minZ + b.maxZ) / 2
        const bhw = (b.maxX - b.minX) / 2, bhh = (b.maxZ - b.minZ) / 2
        // Broadphase: bounding circles around the actual OBB centre.
        const dcx = carObb.cx - bcx, dcz = carObb.cz - bcz
        const rSum = circum + Math.hypot(bhw, bhh)
        if (dcx * dcx + dcz * dcz > rSum * rSum) continue
        let bObb: ObbFootprint
        if (b.obb) bObb = b.obb
        else {
          boxObb.cx = bcx; boxObb.cz = bcz
          boxObb.hw = bhw; boxObb.hl = bhh; boxObb.yaw = 0
          bObb = boxObb
        }
        const res = obbContact(carObb, bObb)
        if (!res || res.pen <= worst) continue
        worst = res.pen; nx = res.nx; nz = res.nz; px = res.px; pz = res.pz
      }
      if (worst <= 1e-4) break
      // Separate.
      this.x += nx * worst
      this.z += nz * worst
      // Contact velocity at the contact point.
      const ox = px - this.x, oz = pz - this.z
      const vpx = this.vx + this.yawRate * oz
      const vpz = this.vz - this.yawRate * ox
      const vn = vpx * nx + vpz * nz
      if (vn < 0) {
        const e = P().restitution
        const rn = oz * nx - ox * nz
        const eff = 1 / this.H.mass + (rn * rn) / this.inertia.yaw
        const j = (-(1 + e) * vn) / eff
        this.vx += (j * nx) / this.H.mass
        this.vz += (j * nz) / this.H.mass
        this.yawRate += (rn * j) / this.inertia.yaw
        // Scrape: tangential friction impulse (limited by the normal impulse).
        const tx = -nz, tz = nx
        const vt = vpx * tx + vpz * tz
        const jt = clamp(-vt * 0.45 * this.H.mass, -0.55 * j, 0.55 * j)
        this.vx += (jt * tx) / this.H.mass
        this.vz += (jt * tz) / this.H.mass
        // A sideways knock rolls the body (and can tip it at speed).
        // A sideways knock rolls the body — only a real side hit, and rate
        // limited: scraping a bridge parapet at 60 km/h must never roll it.
        const side = nx * cy - nz * sy // push along local +X (left)
        const dv = j / this.H.mass
        if (Math.abs(side) > 0.45 && dv > 2.0) {
          // Take the strongest kick instead of summing: repeated scrapes
          // along a parapet must not wind the body up and flip the car.
          const kick = clamp(-side * (dv - 2.0) * P().impactRoll, -P().maxRollVel, P().maxRollVel)
          if (Math.abs(kick) > Math.abs(this.rollVel)) this.rollVel = kick
        }
        this.damage = clamp(this.damage + (j / this.H.mass) * P().damageGain * this.H.collisionDamageMult / 40, 0, 1)
        const impact = -vn
        if (!hit || impact > hit.impact) hit = { x: px, z: pz, nx, nz, impact }
      }
    }
    if (hit && (!this.lastHit || hit.impact > this.lastHit.impact)) this.lastHit = hit
  }

  private groundYAt(x: number, z: number, env: CarEnv) {
    return env.ground(x, z, this.y)
  }

  /**
   * External impulse (car-vs-car, explosions, scripted shoves). Applied at a
   * world contact point so it also spins the car.
   */
  applyImpulse(jx: number, jz: number, px: number, pz: number, dtScale = 1) {
    this.vx += (jx * dtScale) / this.H.mass
    this.vz += (jz * dtScale) / this.H.mass
    const ox = px - this.x, oz = pz - this.z
    const rn = oz * jx - ox * jz
    this.yawRate += rn / this.inertia.yaw
    // Sideways shoves tip the body.
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw)
    const side = jx * cy - jz * sy
    const dv = Math.hypot(jx, jz) / this.H.mass
    if (Math.abs(side) > 0.45 * Math.hypot(jx, jz) && dv > 2.0) {
      const kick = clamp(-Math.sign(side) * (dv - 2.0) * P().impactRoll * 0.6, -P().maxRollVel, P().maxRollVel)
      if (Math.abs(kick) > Math.abs(this.rollVel)) this.rollVel = kick
    }
  }

  /** Add impact damage (car-vs-car collisions call this). */
  addDamage(v: number) {
    this.damage = clamp(this.damage + v * P().damageGain * this.H.collisionDamageMult / 40, 0, 1)
  }

  /** Network: adopt an authoritative roll/pitch (client-side cars). */
  setAttitude(pitch: number, roll: number) {
    this.pitch = pitch
    this.roll = roll
    this.tipped = Math.abs(roll) > P().tipAngle
  }
  /** Network: adopt the car state from the host. */
  setNetState(x: number, y: number, z: number, yaw: number, speed: number) {
    this.x = x; this.y = y; this.z = z; this.yaw = yaw
    this.vy = 0
    this.vx = Math.sin(yaw) * speed
    this.vz = Math.cos(yaw) * speed
    this.speed = speed
  }

  /**
   * Network replay (clients): refresh each wheel's world contact patch and
   * the car's surface from the interpolated pose, using the same raycast
   * geometry as the host. No forces are applied — this feeds skid marks,
   * tyre screech and wheel contact state.
   */
  updateNetContacts(
    ground: (x: number, z: number, refY?: number) => number,
    surface: SurfaceFn,
  ) {
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw)
    const sp = Math.sin(this.pitch), cp = Math.cos(this.pitch)
    const sr = Math.sin(this.roll), cr = Math.cos(this.roll)
    const minComp = Math.max(-0.02, this.sag0 + this.H.suspensionLowerLimit)
    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i]
      const g = w.geom
      const wx = this.x + g.lx * cy + g.lz * sy
      const wz = this.z - g.lx * sy + g.lz * cy
      const mountY = this.y + (g.lx * sr * cp - g.lz * sp)
      const gy = ground(wx, wz, this.y)
      w.wx = wx; w.wz = wz; w.groundY = gy
      w.surface = surface(wx, wz, this.y)
      const rawComp = this.sag0 + (gy - mountY)
      w.contact = rawComp > minComp - 0.005
    }
    this.surface = surface(this.x, this.z, this.y)
  }

  /** Pedestrian/camera-blocking collider for this car's current pose (one
   *  oriented box: min/max are its bounding AABB, `obb` the exact shape). */
  updateFootBoxes(): BoxCollider[] {
    const o = this.obb
    const b = obbBounds(o)
    const box = this.footBox
    box.minX = b.minX; box.maxX = b.maxX
    box.minZ = b.minZ; box.maxZ = b.maxZ
    // Top of the body, accounting for roll (the rig lifts the rolled body so
    // it rests on the ground — see rollLift).
    const lift = this.rollLift
    const topExt = Math.abs(Math.sin(this.roll)) * this.halfW
      + Math.max(0, Math.cos(this.roll)) * this.bodyH
    box.height = this.y + lift + topExt
    box.base = Math.max(0, this.y - 0.1)
    return this.footBoxes
  }
}
