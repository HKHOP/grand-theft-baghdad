import * as THREE from 'three'
import { CONFIG, seatStandSpot, type CarModelDef } from '../config'
import type { Character } from '../character/Character'
import type { SeatPoseParams } from '../character/seatPose'
import type { Car } from './Car'

/** Every beat of getting in and out, in order. */
export type EnterPhase =
  | 'idle'
  | 'door' // walk up to the open door, it swings out
  | 'climb' // step up over the sill and drop into the seat
  | 'settle' // weight lands on the cushion
  | 'close' // pull the door shut
  | 'reach' // driver: right hand leaves the rim for the START button
  | 'twist' // driver: press + twist → the engine catches
  | 'wheel' // driver: hand back on the rim
  | 'ready' // seated (driving or riding)
  | 'openOut' // exit: door opens again
  | 'climbOut' // step out backwards to the kerb
  | 'shutOut' // door shuts behind you

const S = CONFIG.car.seq

const ease = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t)

/** Car-local yaw that faces from the standing spot straight at the seat. */
function standYawOf(def: CarModelDef, seat: number) {
  const sd = def.seats[seat] ?? def.seats[0]
  const s = seatStandSpot(def, seat)
  return Math.atan2(sd.x - s.x, sd.z - s.z)
}

function angleLerp(a: number, b: number, t: number) {
  let d = (b - a) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return a + d * t
}

export interface EntryCtx {
  car: Car
  char: Character
  scene: THREE.Scene
  /** Physics floor sampler for the walk-up. */
  ground: (x: number, z: number) => number
  /** Which seat the player is taking (or leaving). */
  seat: number
}

/**
 * The get-in / get-out choreography: the door of the chosen seat opens → the
 * player walks up, steps over the sill and drops into the seat → door shuts
 * → (driver only) right hand goes to the START button and turns the key →
 * hand back on the rim → controllable. Exiting plays the same beats back.
 *
 * The character is REPARENTED to the car's seat anchor for the seated part,
 * so it inherits every bit of the car's motion (including the body tilt) and
 * can never drift out of the seat or clip through the frame.
 */
export class CarEntry {
  phase: EnterPhase = 'idle'
  private t = 0
  private ctx: EntryCtx | null = null
  /** Pose parameters fed to the rig every frame (see seatPose.ts). */
  private pose: SeatPoseParams = { blend: 0, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0.06, driver: true }
  /** Fired once when the driver is settled and driving is enabled. */
  onReady: ((car: Car) => void) | null = null
  /** Fired once when the driver is back on the pavement. */
  onExited: ((car: Car) => void) | null = null
  /** Fired when the engine catches (for sound / HUD). */
  onEngineStart: ((car: Car) => void) | null = null
  /** Fired when a door starts swinging ('open') and when it lands ('shut'). */
  onDoor: ((car: Car, seat: number, phase: 'open' | 'shut') => void) | null = null

  get active() { return this.phase !== 'idle' }
  /** True once the script owns the character (physics must not run). */
  get scripted() { return this.phase !== 'idle' }
  /** True when the wheels are allowed to respond to driving input. */
  get driving() { return this.phase === 'ready' }
  /** True while the rig is parented to the car's seat (car-local position). */
  get seated(): boolean {
    const c = this.ctx
    return !!c && c.char.group.parent === c.car.seatAnchor(c.seat)
  }
  /** True while the camera should frame the car, not the walking player. */
  get inVehicle(): boolean {
    const p = this.phase
    return p !== 'idle' && p !== 'door' && p !== 'shutOut'
  }

  get car(): Car | null { return this.ctx?.car ?? null }
  get char(): Character | null { return this.ctx?.char ?? null }
  get seat(): number { return this.ctx?.seat ?? 0 }
  get poseParams(): SeatPoseParams { return this.pose }

  // --- start ------------------------------------------------------------
  startEnter(ctx: EntryCtx) {
    const c = ctx.char
    this.ctx = ctx
    this.phase = 'door'
    this.t = 0
    const def = ctx.car.rig.def
    const sd = def.seats[ctx.seat] ?? def.seats[0]
    this.pose = { blend: 0, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0.06, driver: sd.driver === true }
    c.scripted = true // no world-collision shoves while a car owns the body
    c.flying = false
    c.swimming = false
    this.onDoor?.(ctx.car, ctx.seat, 'open')
  }

  startExit(ctx: EntryCtx) {
    const def = ctx.car.rig.def
    const sd = def.seats[ctx.seat] ?? def.seats[0]
    this.ctx = ctx
    this.phase = 'openOut'
    this.t = 0
    this.pose = { blend: 1, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0.06, driver: sd.driver === true }
    this.onDoor?.(ctx.car, ctx.seat, 'open')
  }

  /** Abort mid-sequence (e.g. the game is being torn down). */
  cancel() { this.phase = 'idle'; this.ctx = null }

  // --- per-frame --------------------------------------------------------
  update(dt: number, driving: { steer: number } = { steer: 0 }) {
    const ctx = this.ctx
    if (!ctx || this.phase === 'idle') return
    const { car, char, scene, seat } = ctx
    const def = car.rig.def
    const sd = def.seats[seat] ?? def.seats[0]
    const anchor = car.seatAnchor(seat)
    const doorIdx = sd.door
    const spotCfg = seatStandSpot(def, seat)
    const STAND_YAW = standYawOf(def, seat)
    const isDriver = sd.driver === true
    this.t += dt
    this.pose.steer = driving.steer

    switch (this.phase) {
      case 'door': {
        // The door swings out while the player walks to the kerb spot.
        if (doorIdx !== null) car.setDoor(doorIdx, ease(clamp01(this.t / S.doorOpen)))
        const spot = this.standWorld(ctx, _spot)
        const dx = spot.x - char.position.x
        const dz = spot.z - char.position.z
        const d = Math.hypot(dx, dz)
        if (d > 0.22) {
          // Let the normal walking controller carry them over.
          _wish.set(dx / d, 0, dz / d)
          char.step(dt, _wish, d > 1.6, false, false)
          this.t = Math.min(this.t, S.doorOpen) // don't outrun the walk
          break
        }
        // Arrived: square up facing the seat, then climb in.
        const faceWorld = car.yaw + STAND_YAW
        char.yaw = angleLerp(char.yaw, faceWorld, 1 - Math.exp(-12 * dt))
        char.group.rotation.y = char.yaw
        char.animateSeat(dt, this.pose, def)
        if (this.t >= S.doorOpen) this.enter('climb')
        break
      }

      case 'climb': {
        const u = clamp01(this.t / S.climbIn)
        const e = ease(u)
        // Start the reparent on the first frame of the climb: from here on
        // the whole body lives in car-local space.
        if (char.group.parent !== anchor) this.attach(ctx)
        this.pose.blend = clamp01(u / 0.55)
        this.pose.tuck = Math.sin(clamp01(u) * Math.PI)
        this.pose.lean = 0.06 + 0.34 * this.pose.tuck
        // Scripted path: kerb → over the sill → down onto the cushion.
        const sx = spotCfg.x - sd.x
        const sz = spotCfg.z - sd.z
        const sy = -sd.y
        char.group.position.set(
          sx * (1 - e),
          sy * (1 - e) + Math.sin(u * Math.PI) * 0.1, // small hop over the sill
          sz * (1 - e),
        )
        char.group.rotation.y = angleLerp(STAND_YAW, 0, e)
        char.animateSeat(dt, this.pose, def)
        if (u >= 1) this.enter('settle')
        break
      }

      case 'settle': {
        this.pose.blend = 1
        this.pose.tuck = 0
        this.pose.lean = 0.06
        if (this.t >= S.settle) this.enter('close')
        break
      }

      case 'close': {
        if (doorIdx !== null) car.setDoor(doorIdx, 1 - ease(clamp01(this.t / S.doorClose)))
        if (this.t >= S.doorClose) {
          this.onDoor?.(car, seat, 'shut')
          // Passengers are done — only the driver works the key.
          if (isDriver) { this.enter('reach') } else { this.becomeReady() }
        }
        break
      }

      case 'reach': {
        const e = ease(clamp01(this.t / S.handToKey))
        this.pose.reach = e
        this.pose.lean = 0.06 + 0.34 * e
        if (this.t >= S.handToKey) this.enter('twist')
        break
      }

      case 'twist': {
        const u = clamp01(this.t / S.keyTwist)
        // Press, turn, and the engine catches 60 % of the way round.
        this.pose.twist = ease(Math.min(1, u * 1.6))
        if (!car.engineOn && u > 0.6) {
          car.engineOn = true
          this.onEngineStart?.(car)
        }
        if (u >= 1) this.enter('wheel')
        break
      }

      case 'wheel': {
        const u = clamp01(this.t / S.handToWheel)
        const e = ease(u)
        this.pose.reach = 1 - e
        this.pose.twist = 1 - e
        this.pose.lean = 0.06 + 0.34 * (1 - e)
        if (u >= 1) this.becomeReady()
        break
      }

      case 'ready': {
        this.pose.blend = 1
        this.pose.tuck = 0
        break
      }

      case 'openOut': {
        car.engineOn = false
        if (doorIdx !== null) car.setDoor(doorIdx, ease(clamp01(this.t / S.doorOpen)))
        this.pose.lean = 0.06 + 0.3 * ease(clamp01(this.t / S.doorOpen))
        if (this.t >= S.doorOpen) this.enter('climbOut')
        break
      }

      case 'climbOut': {
        const u = clamp01(this.t / S.climbIn)
        const e = ease(u)
        this.pose.blend = 1 - clamp01((u - 0.25) / 0.6)
        this.pose.tuck = Math.sin(u * Math.PI)
        this.pose.lean = 0.06 + 0.34 * this.pose.tuck
        const sx = spotCfg.x - sd.x
        const sz = spotCfg.z - sd.z
        const sy = -sd.y
        char.group.position.set(
          sx * e,
          sy * e + Math.sin(u * Math.PI) * 0.1,
          sz * e,
        )
        char.group.rotation.y = angleLerp(0, STAND_YAW, e)
        char.animateSeat(dt, this.pose, def)
        if (u >= 1) {
          this.detach(ctx)
          this.enter('shutOut')
        }
        break
      }

      case 'shutOut': {
        if (doorIdx !== null) car.setDoor(doorIdx, 1 - ease(clamp01(this.t / S.doorClose)))
        this.pose.blend = 0
        this.pose.tuck = 0
        char.animateSeat(dt, this.pose, def)
        if (this.t >= S.doorClose) {
          const c = this.ctx?.car ?? null
          this.onDoor?.(car, seat, 'shut')
          this.phase = 'idle'
          this.ctx = null
          if (c) this.onExited?.(c)
        }
        break
      }
    }

    // The seated pose is only rebuilt while the rig is parented to the car
    // (the walking phases already ran their own animate()).
    if (char.group.parent === anchor && this.phase !== 'climb' && this.phase !== 'climbOut') {
      char.animateSeat(dt, this.pose, def)
    }
  }

  private becomeReady() {
    this.phase = 'ready'
    this.t = 0
    this.pose.reach = 0
    this.pose.twist = 0
    this.pose.lean = 0.06
    const c = this.ctx?.car ?? null
    if (c) this.onReady?.(c)
  }

  private enter(p: EnterPhase) {
    this.phase = p
    this.t = 0
  }

  /** World position of the standing spot (car-local → world). */
  private standWorld(ctx: EntryCtx, out: THREE.Vector3) {
    const { car } = ctx
    const s = Math.sin(car.yaw), c = Math.cos(car.yaw)
    const spot = seatStandSpot(car.rig.def, ctx.seat)
    const x = spot.x, z = spot.z
    const wx = car.x + x * c + z * s
    const wz = car.z - x * s + z * c
    return out.set(wx, ctx.ground(wx, wz), wz)
  }

  /** Move the character into the seat anchor (car-local space). */
  private attach(ctx: EntryCtx) {
    const { car, char, seat } = ctx
    const sd = car.rig.def.seats[seat] ?? car.rig.def.seats[0]
    const spot = seatStandSpot(car.rig.def, seat)
    car.seatAnchor(seat).add(char.group)
    // Keep the standing transform as the starting point of the path.
    char.group.position.set(
      spot.x - sd.x,
      -sd.y,
      spot.z - sd.z,
    )
    char.group.rotation.set(0, standYawOf(car.rig.def, seat), 0)
    char.velocity.set(0, 0, 0)
    char.speed = 0
  }

  /** Hand the character back to the world at the standing spot. */
  private detach(ctx: EntryCtx) {
    const { car, char, scene } = ctx
    const p = this.standWorld(ctx, _spot)
    scene.add(char.group)
    char.group.position.copy(p)
    char.yaw = car.yaw + standYawOf(car.rig.def, ctx.seat)
    char.group.rotation.set(0, char.yaw, 0)
    char.velocity.set(0, 0, 0)
    char.speed = 0
    char.scripted = false
    char.grounded = true
  }
}

const _spot = new THREE.Vector3()
const _wish = new THREE.Vector3()
