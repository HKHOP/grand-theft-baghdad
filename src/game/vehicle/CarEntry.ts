import * as THREE from 'three'
import { CONFIG, CAR_SCALE, seatStandSpot, seatedRootOffsetY, type CarModelDef } from '../config'
import type { Character } from '../character/Character'
import type { SeatPoseParams } from '../character/seatPose'
import type { Car } from './Car'
import { doorGripAt } from './doorHandle'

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
  | 'bailOut' // fast exit: door flings open, body thrown out ragdolling

const S = CONFIG.car.seq

const ease = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t)

/** How far the door can swing while a hand is still on its handle. */
const HAND_FRAC = 0.22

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
  /** Physics floor sampler for the walk-up (refY keeps overhead decks ceilings). */
  ground: (x: number, z: number, refY?: number) => number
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
  /** Reusable root-local point the door hand reaches for this frame. */
  private doorTarget = new THREE.Vector3()
  /** True once the walk-up to the kerb spot is done (entry side). */
  private atDoor = false
  /** Total seconds spent in the get-in phases (watchdog, see CONFIG.car.enterTimeout). */
  private enterT = 0
  /** Seconds the standing spot has been beyond the cancel distance. */
  private farT = 0
  /** Car position when the get-in attempt began (moved-away detection). */
  private enterAnchorX = 0
  private enterAnchorZ = 0
  /** Set when a sequence ends (exit done / aborted / bailed); Cars consumes it to free the seat. */
  finished = false
  /** Seated rest pose of the rig root inside the seat anchor. */
  private seatBase = new THREE.Vector3()
  /** How far the body leans over toward the door to reach its handle (m). */
  private static readonly REACH_SLIDE = 0.34 // the BODY is not scaled, so neither is its lean
  /** How long the hand takes to let go and the body to sit back (s). */
  private static readonly DOOR_RELEASE = 0.3
  /** 1 = hand on the door, 0 = off. Eased in by the beat, out after it. */
  private doorStrength = 0
  private doorSide = 1
  private doorFrac = 0
  private doorFading = false
  /** Signature + starting fraction of the current door beat (see doorBeat). */
  private beatSig = ''
  private beatStart = 0
  /** True once this beat's opening sound has fired (see doorBeat). */
  private beatSnd = false

  get active() { return this.phase !== 'idle' }
  /** True during the get-in beats (door → wheel), i.e. an exit is not running. */
  get entering(): boolean {
    const p = this.phase
    return p === 'door' || p === 'climb' || p === 'settle' || p === 'close' || p === 'reach' || p === 'twist' || p === 'wheel'
  }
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
    this.enterT = 0
    this.farT = 0
    this.finished = false
    this.enterAnchorX = ctx.car.x
    this.enterAnchorZ = ctx.car.z
    this.atDoor = false
    const def = ctx.car.rig.def
    const sd = def.seats[ctx.seat] ?? def.seats[0]
    this.pose = { blend: 0, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0.06, driver: sd.driver === true }
    c.scripted = true // no world-collision shoves while a car owns the body
    c.flying = false
    c.swimming = false
    // No 'open' sound yet: doorBeat fires it when the panel actually starts
    // swinging (after the walk-up and the hand reach), not at Interact time.
  }

  startExit(ctx: EntryCtx) {
    const def = ctx.car.rig.def
    const sd = def.seats[ctx.seat] ?? def.seats[0]
    this.ctx = ctx
    this.phase = 'openOut'
    this.t = 0
    this.finished = false
    this.atDoor = false
    this.pose = { blend: 1, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0.06, driver: sd.driver === true }
    // 'open' sound fires from doorBeat when the panel starts moving.
  }

  /** Fast exit (car moving): door flings open, then the body is thrown out. */
  startBailExit(ctx: EntryCtx) {
    const def = ctx.car.rig.def
    const sd = def.seats[ctx.seat] ?? def.seats[0]
    this.ctx = ctx
    this.phase = 'bailOut'
    this.t = 0
    this.finished = false
    this.atDoor = false
    this.pose = { blend: 1, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0.06, driver: sd.driver === true }
    // 'open' sound fires from doorBeat when the panel starts moving.
  }

  /**
   * Abort a get-in attempt cleanly: hand the character back to the world
   * (scripted off, seat pose dropped), shut the door, go idle. Used by the
   * watchdog (timeout / car drove away) and by pressing Interact again.
   * The caller (Cars.step) frees the seat occupancy when it sees the
   * sequence end with nobody seated.
   */
  abortEnter() {
    const ctx = this.ctx
    if (!ctx || !this.entering) return
    const { car, char, seat } = ctx
    const def = car.rig.def
    const sd = def.seats[seat] ?? def.seats[0]
    if (char.group.parent === car.seatAnchor(seat)) this.detach(ctx)
    char.clearSeatPose()
    char.velocity.set(0, 0, 0)
    char.speed = 0
    if (sd.door !== null) {
      car.setDoor(sd.door, 0)
      this.onDoor?.(car, seat, 'shut')
    }
    this.doorStrength = 0
    this.doorFading = false
    this.pose = { blend: 0, tuck: 0, reach: 0, twist: 0, steer: 0, lean: 0.06, driver: sd.driver === true }
    this.phase = 'idle'
    this.ctx = null
    this.finished = true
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

    // --- get-in watchdog -----------------------------------------------------
    // The door walk-up used to wait forever for the standing spot (blocking
    // obstacle, or the car rolled/drove away): the timer reset every frame
    // while walking and the player stayed scripted with no input. Now the
    // whole attempt has a hard cap, and before the climb a spot that ends
    // up far away (the car moved off) cancels it after a short grace.
    if (this.entering) {
      this.enterT += dt
      if (this.enterT > CONFIG.car.enterTimeout) { this.abortEnter(); return }
      if (this.phase === 'door') {
        // Far = standing spot unreachable (walk-up) OR the car itself has
        // moved away from where the attempt began (already at the door,
        // hand on the handle, and it drives off — the reach code must not
        // glue the player to a departing car).
        const spot = this.standWorld(ctx, _spot)
        const dSpot = !this.atDoor ? Math.hypot(spot.x - char.position.x, spot.z - char.position.z) : 0
        const dCar = Math.hypot(car.x - this.enterAnchorX, car.z - this.enterAnchorZ)
        if (dSpot > CONFIG.car.enterCancelDist || dCar > CONFIG.car.enterCancelDist) {
          this.farT += dt
          if (this.farT > CONFIG.car.enterCancelGrace) { this.abortEnter(); return }
        } else {
          this.farT = 0
        }
      }
    }

    switch (this.phase) {
      case 'door': {
        const spot = this.standWorld(ctx, _spot)
        const dx = spot.x - char.position.x
        const dz = spot.z - char.position.z
        const d = Math.hypot(dx, dz)
        if (!this.atDoor && d > 0.22) {
          // Walk up to the kerb spot with the door still shut.
          _wish.set(dx / d, 0, dz / d)
          char.step(dt, _wish, d > 1.6, false, false)
          this.t = 0 // the handle beats start once we are standing there
          break
        }
        // Once there we stay: the handle beat steps in closer to the door,
        // which must not be mistaken for "still walking up".
        this.atDoor = true
        // Arrived: square up facing the seat → the near hand reaches for the
        // handle → it pulls the door open → climb in.
        const faceWorld = car.yaw + STAND_YAW
        char.yaw = angleLerp(char.yaw, faceWorld, 1 - Math.exp(-12 * dt))
        char.group.rotation.y = char.yaw
        this.doorBeat(ctx, def, seat, doorIdx, S.doorOpen, false)
        char.animateSeat(dt, this.pose, def)
        if (this.t >= S.doorReach + S.doorOpen) this.enter('climb')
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
        // Scripted path: wherever the body is (it stepped in to reach the
        // handle) → over the sill → down onto the cushion.
        const sx = this.seatBase.x
        const sz = this.seatBase.z
        const sy = this.seatBase.y
        char.group.position.set(
          sx * (1 - e),
          // Ends on the seated root height (seatDrop below the anchor).
          sy * (1 - e) + seatedRootOffsetY(def, seat) * e + Math.sin(u * Math.PI) * 0.1,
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
        // The hand finds the inner handle and pulls the door shut with it.
        this.doorBeat(ctx, def, seat, doorIdx, S.doorClose, true)
        if (this.t >= S.doorReach + S.doorClose) {
          if (doorIdx !== null) car.setDoor(doorIdx, 0) // land exactly shut
          this.onDoor?.(car, seat, 'shut')
          // Passengers are done — only the driver works the key. Either way
          // the hand lets go over the release tween (enter/becomeReady), never
          // with a cut.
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
        const frac = this.doorBeat(ctx, def, seat, doorIdx, S.doorOpen, false)
        this.pose.lean = 0.06 + 0.3 * frac
        if (this.t >= S.doorReach + S.doorOpen) this.enter('climbOut')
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
        // Start from where the body actually sits (seatDrop below the anchor)
        // so the step-out does not snap up by that offset on the first frame.
        const sy = this.seatBase.y
        // Ends at ground level in the anchor's frame, which is where detach()
        // hands the rig back to the scene.
        const groundLocal = -sd.y
        char.group.position.set(
          sx * e,
          sy + (groundLocal - sy) * e + Math.sin(u * Math.PI) * 0.1,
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

      case 'bailOut': {
        // GTA-style bail: the hand flings the door open, the body lunges to
        // the sill, then it is THROWN out sideways into a ragdoll that keeps
        // most of the car's velocity and braces for the landing. The car
        // rolls on (handbrake in Cars.step), door left open.
        car.engineOn = false
        const frac = this.doorBeat(ctx, def, seat, doorIdx, 0.22, false)
        const u = clamp01(this.t / S.bailOut)
        const e = ease(u)
        const side = this.seatDoorSide(def, seat)
        this.pose.tuck = Math.sin(clamp01(u) * Math.PI) * 0.8
        this.pose.lean = 0.06 + 0.45 * frac
        // Slide from the seat toward the open doorway (overrides the door
        // beat's own lean-slide for this frame).
        char.group.position.set(
          this.seatBase.x + side * 0.52 * e,
          this.seatBase.y + Math.sin(u * Math.PI) * 0.06 - 0.05 * e,
          this.seatBase.z,
        )
        if (this.t >= S.bailOut) {
          this.throwOut(ctx)
          return
        }
        break
      }

      case 'shutOut': {
        this.pose.blend = 0
        this.pose.tuck = 0
        if (this.t < S.doorReach + S.doorClose) {
          // Standing outside: one hand reaches back and pushes the door shut.
          this.doorBeat(ctx, def, seat, doorIdx, S.doorClose, true)
        } else {
          // The hand is still on the door: let the release tween finish
          // before the sequence ends, so the arm settles instead of cutting.
          // (The beat must stop here — calling it again would re-arm the
          // strength and the release would never complete.)
          this.doorFading = true
        }
        char.animateSeat(dt, this.pose, def)
        if (this.doorStrength <= 0.0005 && this.t >= S.doorReach + S.doorClose) {
          const c = this.ctx?.car ?? null
          if (doorIdx !== null) car.setDoor(doorIdx, 0) // land exactly shut
          this.onDoor?.(car, seat, 'shut')
          this.phase = 'idle'
          this.ctx = null
          this.finished = true
          if (c) this.onExited?.(c)
        }
        break
      }
    }

    // While the rig is parented to the seat it shares the car's axes, so its
    // WORLD facing is the car's yaw plus the local one. Keep `char.yaw` in
    // step — the gaze (head/neck look-at-camera) is measured against it, and
    // a stale yaw from the walk-up made the head twist to a wrong direction.
    if (char.group.parent === anchor) char.yaw = car.yaw + char.group.rotation.y

    // --- door-hand release tween ------------------------------------------
    // After a door beat ends the hand lets go and the body settles back over
    // DOOR_RELEASE seconds instead of cutting to the resting pose.
    if (this.doorFading) {
      this.doorStrength = Math.max(0, this.doorStrength - dt / CarEntry.DOOR_RELEASE)
      this.applyDoorPose(ctx, def, seat, this.doorFrac)
      if (this.doorStrength <= 0.0005) {
        this.doorFading = false
        this.doorStrength = 0
        this.pose.doorReach = 0
        this.pose.doorLean = 0
        if (ctx.char.group.parent === anchor) ctx.char.group.position.copy(this.seatBase)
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
    this.doorFading = this.doorStrength > 0.001
    this.pose.doorArm = undefined // a new beat picks its arm again
    this.pose.lean = 0.06
    const c = this.ctx?.car ?? null
    if (c) this.onReady?.(c)
  }

  private enter(p: EnterPhase) {
    this.phase = p
    this.t = 0
    // The climb ends ON the seat, so that is where the body rests from now on.
    if (p === 'settle' && this.ctx) this.seatBase.set(0, seatedRootOffsetY(this.ctx.car.rig.def, this.ctx.seat), 0)
    // Letting go of the door is a tween, not a cut: the fade keeps running
    // through the next beat (see update) and settles the body back on the
    // seat instead of snapping it there.
    this.doorFading = this.doorStrength > 0.001
    this.pose.doorArm = undefined // a new beat picks its arm again
  }

  /**
   * One door beat: hand → handle → door follows the hand.
   *
   *   t < doorReach            the arm travels to the handle (door still)
   *   doorReach … +dur          the hand holds it and the door swings
   *
   * `closing` = true swings 1 → 0. Returns the door's open fraction so the
   * caller can lean with it. `doorTarget` is refreshed every frame, so the
   * hand rides the handle's arc instead of drifting off it.
   */
  private doorBeat(
    ctx: EntryCtx, def: CarModelDef, seat: number, doorIdx: number | null,
    dur: number, closing: boolean,
  ): number {
    const reach = clamp01(this.t / S.doorReach)
    const swing = ease(clamp01((this.t - S.doorReach) / dur))
    // The beat starts from wherever the door actually is right now — if it
    // was already open (bail-out left it swinging, physics, net state…),
    // opening must continue from there, not snap shut and reopen (the old
    // hardcoded 0→1 / 1→0 beats reset the panel every get-in).
    const sig = `${this.phase}:${closing ? 1 : 0}:${doorIdx}`
    if (sig !== this.beatSig) {
      this.beatSig = sig
      this.beatStart = doorIdx !== null ? (ctx.car.doorsOpen[doorIdx] ?? 0) : 0
      this.beatSnd = false
    }
    const start = this.beatStart
    // The arm is short, so a hand really only drives the part of the swing
    // that is within its reach (HAND_FRAC). The rest of the arc is the door's
    // own swing: closing, it is pulled in to the hand during the reach beat;
    // opening, it swings on after the push.
    const frac = closing
      ? THREE.MathUtils.lerp(start, Math.min(start, HAND_FRAC), ease(reach)) * (1 - swing)
      : THREE.MathUtils.lerp(start, 1, swing)
    if (doorIdx !== null) ctx.car.setDoor(doorIdx, frac)
    // Opening sound at the first frame the panel actually moves (the hand
    // has finished its reach) — not when the sequence started, which played
    // it seconds early. A door already open makes no new sound.
    if (!closing && !this.beatSnd && swing > 0) {
      this.beatSnd = true
      if (start < 0.98) this.onDoor?.(ctx.car, seat, 'open')
    }
    this.doorFrac = frac
    this.doorSide = this.seatDoorSide(def, seat)
    const seated = ctx.char.group.parent === ctx.car.seatAnchor(seat)
    // Let go once the door is past the hand's reach.
    // Letting go is a smooth release, not a snap: the hand stays on the door
    // for a while after the hand-driven arc and eases off over the rest.
    const release = closing ? 0 : ease(clamp01((frac - HAND_FRAC) / 0.3))
    // Closing, the door starts wide open — further than the arm can reach.
    // The hand only goes for the handle once the door is close enough, so
    // the arm never snaps from a stretched-out pose to the handle.
    const near = closing ? ease(clamp01((0.55 - frac) / 0.3)) : 1
    const grip = clamp01(reach * near * (closing ? 1 : 1 - release))
    if (!seated) this.stepToReach(ctx, def, seat, reach)
    this.doorStrength = grip
    this.doorFading = false
    this.applyDoorPose(ctx, def, seat, frac)
    return frac
  }

  /**
   * Put the door-hand pose on the rig for the current `doorStrength`.
   *
   * Seated, the arm on its own is shorter than the gap between the seat and
   * the door skin, so the pelvis slides over and the torso tips after it.
   * The slide is clamped by `slideFor` so the body never passes through the
   * door panel. Standing outside the seat blend is 0 and only the arm (plus
   * its torso fold, in the pose solver) is used.
   */
  private applyDoorPose(ctx: EntryCtx, def: CarModelDef, seat: number, frac: number) {
    const g = this.doorStrength
    // While the reach is fading out the pose is frozen (re-solving could land
    // in another basin and pop the arm).
    this.pose.doorFrozen = this.doorFading
    const e = ease(clamp01(g))
    const seated = ctx.char.group.parent === ctx.car.seatAnchor(seat)
    this.pose.doorReach = g
    this.pose.doorTarget = this.doorTarget
    if (seated) {
      this.pose.doorLean = -this.doorSide * 0.75 * e
      const slide = this.slideFor(ctx, def, seat) * e
      ctx.char.group.position.set(
        this.seatBase.x + this.doorSide * slide,
        this.seatBase.y - 0.04 * CAR_SCALE * e,
        this.seatBase.z,
      )
    } else {
      this.pose.doorLean = 0
    }
    // Resolve the handle in the rig's local space AFTER the body moved, so
    // the target is the real handle, not where it was before the lean.
    if (!this.handleLocal(ctx, frac, this.doorTarget)) { this.pose.doorReach = 0; return }
    // Which arm is left to the solver: it picks the shoulder nearest the
    // handle, which is not a fixed side once the body leans.
  }

  /**
   * How far the pelvis may slide toward the door without the body ending up
   * inside the door panel: the door skin owns the last few centimetres, and
   * the torso lean pushes the chest/head further out than the hips go.
   */
  private slideFor(ctx: EntryCtx, def: CarModelDef, seat: number): number {
    const h = doorGripAt(def, seat, 0, true, _handle)
    const sd = def.seats[seat] ?? def.seats[0]
    if (!h) return 0
    const side = sd.x >= 0 ? 1 : -1
    // How far the hand is short from the seated shoulder, so the pelvis only
    // moves as much as the reach actually needs.
    const arm = 0.61 * CONFIG.player.bodyScale
    const dy = h.y - 0.97 // seated shoulder height in the car frame
    const dz = h.z - (sd.z + 0.01)
    const planar2 = arm * arm - dy * dy - dz * dz
    const planar = planar2 > 0 ? Math.sqrt(planar2) : 0
    const need = Math.abs(h.x - (sd.x + side * 0.19)) - planar
    // Body half-width (shoulder) + the extra reach of the torso lean + skin:
    // the body must never slide into the door panel.
    const room = Math.abs(h.x) - Math.abs(sd.x) - 0.22 // shoulder half-width + lean
    return Math.max(0.05, Math.min(CarEntry.REACH_SLIDE, room, need + 0.06))
  }

  /** How far the body stands off the door skin while a hand is on the handle. */
  private static readonly REACH_STANDOFF = 0.26 // body clearance: the BODY is not scaled

  /** Which way the seat's door is in the car frame (+1 / −1). */
  private seatDoorSide(def: CarModelDef, seat: number): number {
    const sd = def.seats[seat] ?? def.seats[0]
    return (sd?.x ?? 0) >= 0 ? 1 : -1
  }

  /** Ease the standing body from the kerb spot in to the door handle. */
  private stepToReach(ctx: EntryCtx, def: CarModelDef, seat: number, u: number) {
    const h = doorGripAt(def, seat, 0, false, _handle)
    if (!h) return
    const { car, char } = ctx
    const sd = def.seats[seat] ?? def.seats[0]
    const side = sd.x >= 0 ? 1 : -1
    const spot = seatStandSpot(def, seat)
    const goalX = h.x + side * CarEntry.REACH_STANDOFF
    const goalZ = h.z + 0.08 * CAR_SCALE
    const lx = spot.x + (goalX - spot.x) * u
    const lz = spot.z + (goalZ - spot.z) * u
    const cy = Math.cos(car.yaw), sy = Math.sin(car.yaw)
    const gx = car.x + lx * cy + lz * sy
    const gz = car.z - lx * sy + lz * cy
    // Never teleport-glue the body to a car that has moved away: only step
    // in from close range. Farther out the watchdog cancels the attempt
    // and the player simply stays where he is.
    if (Math.hypot(gx - char.group.position.x, gz - char.group.position.z) > 2.0) return
    char.group.position.set(gx, char.group.position.y, gz)
  }

  /**
   * The door handle right now, in the CHARACTER's local space (what the pose
   * solver needs). Seated, the rig root sits on the seat anchor and shares
   * the car's axes, so it is a plain offset; standing outside, the world
   * point is brought back into the rotated rig.
   */
  private handleLocal(ctx: EntryCtx, frac: number, out: THREE.Vector3): boolean {
    const def = ctx.car.rig.def
    const anchor = ctx.car.seatAnchor(ctx.seat)
    const inside = ctx.char.group.parent === anchor
    const h = doorGripAt(def, ctx.seat, frac, inside, _handle)
    if (!h) return false
    if (ctx.char.group.parent === anchor) {
      const sd = def.seats[ctx.seat] ?? def.seats[0]
      // The rig root sits at seat + group.position (it slides while leaning).
      const g = ctx.char.group.position
      out.set(h.x - sd.x - g.x, h.y - sd.y - g.y, h.z - sd.z - g.z)
      return true
    }
    const car = ctx.car
    const cy = Math.cos(car.yaw), sy = Math.sin(car.yaw)
    out.set(car.x + h.x * cy + h.z * sy, car.y + h.y, car.z - h.x * sy + h.z * cy)
    ctx.char.group.updateMatrixWorld()
    ctx.char.group.worldToLocal(out)
    return true
  }

  /** World position of the standing spot (car-local → world). */
  private standWorld(ctx: EntryCtx, out: THREE.Vector3) {
    const { car } = ctx
    const s = Math.sin(car.yaw), c = Math.cos(car.yaw)
    const spot = seatStandSpot(car.rig.def, ctx.seat)
    const x = spot.x, z = spot.z
    const wx = car.x + x * c + z * s
    const wz = car.z - x * s + z * c
    // Sample the floor relative to the car, so a bridge deck overhead stays
    // a ceiling instead of teleporting the driver onto it when stepping out.
    return out.set(wx, ctx.ground(wx, wz, car.y), wz)
  }

  /** Move the character into the seat anchor (car-local space). */
  private attach(ctx: EntryCtx) {
    const { car, char, seat } = ctx
    const sd = car.rig.def.seats[seat] ?? car.rig.def.seats[0]
    // Keep the standing transform as the starting point of the path — taken
    // from where the body actually is (it stepped in to reach the handle).
    const dx = char.group.position.x - car.x
    const dz = char.group.position.z - car.z
    const cy = Math.cos(car.yaw), sy = Math.sin(car.yaw)
    const lx = dx * cy - dz * sy
    const lz = dx * sy + dz * cy
    car.seatAnchor(seat).add(char.group)
    this.seatBase.set(lx - sd.x, -sd.y, lz - sd.z)
    char.group.position.copy(this.seatBase)
    char.group.rotation.set(0, standYawOf(car.rig.def, seat), 0)
    char.velocity.set(0, 0, 0)
    char.speed = 0
  }

  /**
   * The bail-out throw: unparent the rig where it hangs in the doorway,
   * then ragdoll it with the car's velocity plus an outward fling and a
   * small upward pop — the ragdoll braces for the ground impact itself.
   * The door is deliberately left open (the car rolls on empty).
   */
  private throwOut(ctx: EntryCtx) {
    const { car, char, scene, seat } = ctx
    const def = car.rig.def
    char.group.getWorldPosition(_spot)
    const worldYaw = car.yaw + char.group.rotation.y
    scene.add(char.group)
    char.group.position.copy(_spot)
    char.yaw = worldYaw
    char.group.rotation.set(0, worldYaw, 0)
    char.clearSeatPose() // scripted=false: the ragdoll may take over now
    char.grounded = false
    const side = this.seatDoorSide(def, seat)
    const cy = Math.cos(car.yaw), sy = Math.sin(car.yaw)
    // Car-local +X (the door side) in world axes, as in standWorld.
    const outX = side * cy, outZ = -side * sy
    const sp = Math.hypot(car.p.vx, car.p.vz)
    const outSpeed = CONFIG.car.bailPush + sp * CONFIG.car.bailPushSpeed
    const vx = car.p.vx * CONFIG.car.bailKeep + outX * outSpeed
    const vz = car.p.vz * CONFIG.car.bailKeep + outZ * outSpeed
    char.goRagdoll(vx, vz, CONFIG.car.bailUp)
    this.doorStrength = 0
    this.doorFading = false
    this.phase = 'idle'
    this.ctx = null
    this.finished = true
    this.onExited?.(car)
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
const _handle = new THREE.Vector3()
