import * as THREE from 'three'
import { CONFIG } from '../config'
import type { BoxCollider } from '../world/types'
import type { CarRig } from './CarModel'

/** Driving inputs (keyboard / stick / touch all funnel into this). */
export interface CarInput {
  /** -1 brake/reverse … +1 full throttle */
  throttle: number
  /** -1 full left … +1 full right */
  steer: number
  handbrake: boolean
}

const C = CONFIG.car

/**
 * Arcade car: a bicycle model with speed-sensitive steering, drag and
 * circle-vs-box collisions against the streamed world colliders. The body
 * sits on four ground samples (pitch/roll follow the terrain) and leans a
 * little under cornering and braking so it does not feel like a brick.
 *
 * Purely simulated state — no rendering concerns — so a headless harness
 * can step it and assert speeds/turning radii (scripts/test-car.mjs).
 */
export class Car {
  x = 0
  y = 0
  z = 0
  /** Heading; forward = (sin yaw, cos yaw) — same convention as Character. */
  yaw = 0
  /**
   * Direction the car is actually TRAVELLING (≠ yaw while sliding).
   * The gap between this and `yaw` is the drift.
   */
  travelYaw = 0
  /** Signed speed along the travel direction, m/s. */
  speed = 0
  /** Vertical speed (m/s) and whether the car is off the ground. */
  vy = 0
  airborne = false
  /** 0..1 suspension compression from the last landing (drives the body dip). */
  private landSquash = 0
  /** Front-wheel angle in rad (+ = wheels point left). */
  steerAngle = 0
  engineOn = false
  /**
   * Headlight level 0…1. Off for now — a day/night cycle will drive this
   * (see CONFIG.car.lights.headGlow). Everything else is already wired.
   */
  headlights = 0
  /** Smoothed brake-lamp level 0…1 (the pedal is a switch, the lamp is not). */
  private brakeLevel = 0
  /** Door opening 0 (shut) … 1 (fully open) — driven by the entry script. */
  doorOpen = 0
  /** Accumulated wheel roll angle (rad) for the tyre meshes. */
  wheelSpin = 0

  /** Body roll (z) and pitch (x) in rad, with their angular speeds. */
  private roll = 0
  private pitch = 0
  private rollVel = 0
  private pitchVel = 0
  /** Past the balance point: gravity is finishing the roll-over. */
  private tipped = false
  /** Seconds left of a shove that is rolling it back onto its wheels. */
  private righting = 0
  /** Sideways component of the last collision (−1…1) → the roll impulse. */
  private hitSide = 0

  /** True when the car is on its side or its roof: no driving, only getting out. */
  get flipped() { return Math.abs(this.roll) > C.flipAngle }
  /** True while someone is shoving it back upright. */
  get rightingUp() { return this.righting > 0 }

  /**
   * Shove a flipped car back onto its wheels. It is a *try*: the shove only
   * works if it rolls over the balance point, so it usually takes a few
   * attempts (CONFIG.car.flipBackChance). Returns true when this one worked.
   */
  tryRightUp(): boolean {
    if (!this.flipped || this.righting > 0) return false
    if (Math.random() > C.flipBackChance) {
      // It rocks, and settles back on the roof.
      this.rollVel = -Math.sign(this.roll) * 1.6
      return false
    }
    this.righting = C.flipBackTime
    return true
  }
  /** Ground height under the car this step (set in step(); read by collisions). */
  private surfaceY = 0
  /** Per-wheel ground height + the body's ride height: drives the suspension. */
  private wheelH = [0, 0, 0, 0]
  private wheelRef = 0
  /** Box the world uses to keep pedestrians out of the car (see footBox()). */
  private footBoxes: BoxCollider[]

  /** Identity set of this car's own foot boxes (skipped by collision). */
  private selfBoxes: Set<BoxCollider>

  /** Half width / height of the shell — how far a rolled body hangs down. */
  private halfW = 1.03
  private bodyH = 1.49
  /** Collision footprint measured from THIS model's own shell: the circle
   *  radius (half the body width) and their offsets along its length. */
  private bodyRadius = C.bodyRadius
  private footprint: number[] = C.footprint

  constructor(public rig: CarRig) {
    const bb = new THREE.Box3().setFromObject(rig.root)
    const sz = bb.getSize(new THREE.Vector3())
    if (Number.isFinite(sz.x) && sz.x > 0.5) { this.halfW = sz.x / 2; this.bodyH = sz.y }
    if (Number.isFinite(sz.z) && sz.z > 1) {
      // A row of circles as wide as the shell, spaced to cover its length
      // without sticking out past the bumpers.
      this.bodyRadius = this.halfW
      const span = Math.max(0, sz.z / 2 - this.halfW)
      const n = Math.max(2, Math.round((sz.z - sz.x) / sz.x) + 1)
      this.footprint = Array.from({ length: n }, (_, i) =>
        (n === 1 ? 0 : -span + (2 * span * i) / (n - 1)))
    }
    this.footBoxes = this.footprint.map(() => ({
      minX: 0, maxX: 0, minZ: 0, maxZ: 0, height: 1.45, kind: 'prop',
    }))
    this.selfBoxes = new Set(this.footBoxes)
  }

  get forwardX() { return Math.sin(this.yaw) }
  get forwardZ() { return Math.cos(this.yaw) }

  placeAt(x: number, z: number, yaw: number, ground: GroundFn) {
    this.x = x
    this.z = z
    this.yaw = yaw
    this.speed = 0
    this.steerAngle = 0
    this.y = ground(x, z)
    this.rig.root.position.set(this.x, this.y, this.z)
    this.rig.root.rotation.set(0, yaw, 0)
  }

  /** World position of a car-local point (x left, y up, z forward). */
  toWorld(lx: number, ly: number, lz: number, out: THREE.Vector3) {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw)
    return out.set(this.x + lx * c + lz * s, this.y + ly, this.z - lx * s + lz * c)
  }
  worldYaw() { return this.yaw }

  /** Advance one fixed step. */
  step(
    dt: number,
    input: CarInput,
    colliders: readonly BoxCollider[],
    ground: GroundFn,
  ) {
    const canDrive = this.engineOn && !this.flipped && this.righting <= 0
    const throttle = canDrive ? clamp(input.throttle, -1, 1) : 0
    const steerIn = clamp(input.steer, -1, 1)

    // --- lamps -----------------------------------------------------------
    // Tail lamps come on with the engine; the brake lamps come on whenever
    // the pedal (or the handbrake) opposes the direction the car is moving.
    const braking = canDrive && (input.handbrake || throttle * this.speed < -0.05)
    this.brakeLevel += ((braking ? 1 : 0) - this.brakeLevel) * (1 - Math.exp(-30 * dt))

    const absSpeed = Math.abs(this.speed)
    // How far the car is currently sliding: the angle between where the nose
    // points and where it is actually going.
    const slip = angleDelta(this.travelYaw, this.yaw)
    const absSlip = Math.abs(slip)

    // --- longitudinal ----------------------------------------------------
    if (throttle > 0) {
      // Braking out of reverse first, then accelerating forward. The launch
      // force tapers toward the top end so it pulls hard off the line and
      // runs out of breath like a real car instead of hitting a wall.
      this.speed += (this.speed < -0.4
        ? C.brake
        : C.accel * (1 - C.accelTaper * clamp(this.speed / C.maxSpeed, 0, 1))) * throttle * dt
    } else if (throttle < 0) {
      this.speed += (this.speed > 0.4 ? C.brake : C.accel * 0.55) * throttle * dt
    } else {
      // Coasting: engine braking pulls the speed to zero, never past it.
      const d = C.engineBrake * dt
      this.speed = Math.abs(this.speed) <= d ? 0 : this.speed - Math.sign(this.speed) * d
    }
    // Travelling sideways scrubs speed off — that is what makes a long
    // drift cost you corner exit speed (and gives a slide a natural end).
    const scrub = this.airborne ? 0 : Math.abs(Math.sin(slip)) * C.slipDrag * dt
    this.speed = Math.abs(this.speed) <= scrub ? 0 : this.speed - Math.sign(this.speed) * scrub
    // Quadratic air drag + handbrake / parked.
    this.speed -= this.speed * Math.abs(this.speed) * C.drag * dt
    if (input.handbrake || !canDrive) {
      const d = C.handbrake * dt
      this.speed = Math.abs(this.speed) <= d ? 0 : this.speed - Math.sign(this.speed) * d
    }
    this.speed = clamp(this.speed, -C.maxReverse, C.maxSpeed)

    // --- steering: the lock shrinks with speed and the wheels take time ---
    const lock = C.steerMax / (1 + Math.abs(this.speed) * C.steerFade)
    const target = -steerIn * lock // +steerIn = steer right = yaw decreases
    const rate = Math.abs(target) > Math.abs(this.steerAngle) ? C.steerRate : C.steerReturn
    this.steerAngle += clamp(target - this.steerAngle, -rate * dt, rate * dt)

    // --- yaw: the front wheels steer the nose, but only as hard as the ---
    // tyres can actually hold. Past that the car pushes wide instead of
    // pivoting on the spot — this is what stops 150 km/h turns being instant.
    // The handbrake drops rear grip, so the nose keeps rotating while the
    // tail comes round: handbrakeYaw is the drift.
    const yawRate = (this.speed / C.wheelBase) * Math.tan(this.steerAngle)
    const yawCap = (C.gripLat / Math.max(absSpeed, 3)) * (input.handbrake ? C.handbrakeYaw : 1)
    // In the air there is nothing to push against: the heading and the
    // travel direction are frozen until the wheels come back down.
    const yawApplied = this.airborne || this.flipped || this.righting > 0 ? 0 : clamp(yawRate, -yawCap, yawCap)
    if (!this.airborne) this.yaw += yawApplied * dt

    // --- travel direction: the tyres drag the velocity back in line with ---
    // the heading. Grip is full while the slip is small, falls away past
    // slipPeak (the tyres break loose) and is cut further by the handbrake
    // and by full throttle (power slide). Recovering a slide means easing
    // off — or counter-steering, which swings the nose back in line.
    let grip = C.gripLat
    grip *= 1 - (1 - C.gripFloor) * clamp((absSlip - C.slipPeak) / C.slipRange, 0, 1)
    if (input.handbrake) grip *= C.handbrakeGrip
    if (throttle > 0.5) grip *= C.powerGrip
    const follow = (grip / Math.max(absSpeed, 3)) * dt
    if (!this.airborne) this.travelYaw += clamp(angleDelta(this.travelYaw, this.yaw), -follow, follow)

    const px = this.x, pz = this.z
    this.x += Math.sin(this.travelYaw) * this.speed * dt
    this.z += Math.cos(this.travelYaw) * this.speed * dt

    // --- world collisions: three circles along the car's spine -----------
    // Pass the car's own height: World.ground only hands back a bridge DECK
    // when you are at deck level, so driving UNDER a bridge stays under it
    // (with no refY the deck always won and the car was flung up on top).
    this.surfaceY = ground(this.x, this.z, this.y)
    const vBeforeHit = this.speed
    const hit = this.resolveCollisions(colliders)
    if (hit) {
      // Bleed speed off the wall: a straight-on hit stops the car, a graze
      // only scrubs it (measured from how much of the motion was cancelled).
      const moved = Math.hypot(this.x - px, this.z - pz)
      const wanted = Math.abs(this.speed) * dt
      if (wanted > 1e-6) {
        const keep = clamp(moved / wanted, 0, 1)
        this.speed *= keep * keep
      }
      // A sideways knock at speed trips the car over — head-on hits just stop it.
      const knocked = Math.abs(Math.abs(vBeforeHit) - Math.abs(this.speed))
      const side = Math.abs(this.hitSide)
      // Only a genuinely SIDEWAYS knock rolls it. Squaring the side factor and
      // requiring a real side component keeps a head-on (or near head-on) wall
      // hit from flipping the car — it used to roll it over every time.
      if (knocked > 2 && side > C.impactSide && !this.tipped && this.righting <= 0) {
        this.rollVel += -this.hitSide * side * knocked * C.impactRoll
      }
    }

    // --- ground follow: 4 wheel samples → ride height, pitch, roll --------
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw)
    const wb = C.wheelBase
    const track = 1.7
    const sample = (lx: number, lz: number) => ground(this.x + lx * c + lz * s, this.z - lx * s + lz * c, this.y)
    const hFL = sample(track / 2, wb / 2), hFR = sample(-track / 2, wb / 2)
    const hRL = sample(track / 2, -wb / 2), hRR = sample(-track / 2, -wb / 2)
    this.wheelH[0] = hFL; this.wheelH[1] = hFR; this.wheelH[2] = hRL; this.wheelH[3] = hRR
    this.wheelRef = (hFL + hFR + hRL + hRR) / 4
    // Support height. Normally the four wheels average out (a slope, a
    // ramp). But when ONE wheel is over an edge — the lip of a bridge deck,
    // a kerb, a cliff — averaging drags the whole car down to meet it and
    // kills the launch. When the samples disagree that much, sit on the
    // wheels that still have road under them.
    const hMin = Math.min(hFL, hFR, hRL, hRR)
    const hMax = Math.max(hFL, hFR, hRL, hRR)
    const surfaceY = hMax - hMin > 0.9 ? hMax : (hFL + hFR + hRL + hRR) / 4
    const targetPitch = clamp(Math.atan2((hFL + hFR) / 2 - (hRL + hRR) / 2, wb), -0.45, 0.45)
    const targetRoll = clamp(Math.atan2((hFL + hRL) / 2 - (hFR + hRR) / 2, track), -0.45, 0.45)
    const k = 1 - Math.exp(-14 * dt)
    // Rolled onto its side or its roof the body pivots up onto the panel: the
    // car's origin (the wheel-contact plane) sits this much higher. It is a
    // PROP — it must not be read as the car being up in the air.
    const lift = Math.abs(Math.sin(this.roll)) * this.halfW
      + Math.max(0, -Math.cos(this.roll)) * this.bodyH
    if (!this.airborne && this.y - lift - surfaceY > C.stepDown) {
      // The ground dropped away further than the suspension can follow (the
      // lip of a ramp, the end of a bridge): stay where we are and fly. The
      // height must NOT be snapped down to the new surface first — that
      // teleport is what killed the launch.
      this.airborne = true
    }
    if (!this.airborne) {
      // On the road. The height follows the surface, and the RATE it was
      // climbing becomes the car's vertical speed — that is the ramp's
      // launch speed, kept for the moment the ground drops away.
      // Vertical speed of the SURFACE under us, not of the roll-lift: the lift
      // rising as it tips over is not the car climbing.
      this.vy = dt > 0 ? clamp((surfaceY - (this.y - lift)) / dt, -25, 25) : 0
      this.y = surfaceY + lift
      // Leave the ground when what is a step ahead is BELOW the arc the car
      // would fly on its own (crest of a bridge ramp, a kerb, a cliff):
      // gravity alone can no longer hold it on the surface.
      // Look ahead along the road, not one 1/60 s step: a crest only throws
      // the car if the drop shows up before gravity can pull it down.
      const look = C.airLook
      const tAhead = look / Math.max(absSpeed, 1)
      const ax = this.x + Math.sin(this.travelYaw) * look
      const az = this.z + Math.cos(this.travelYaw) * look
      const ahead = ground(ax, az, this.y - lift)
      const arc = this.y - lift + this.vy * tAhead + 0.5 * C.gravity * tAhead * tAhead
      if (ahead < arc - C.airGap) this.airborne = true
    } else {
      // Airborne: plain ballistics. No grip, no steering bite — just the
      // arc, until something comes back up to meet the wheels.
      this.vy += C.gravity * dt
      this.y += this.vy * dt
      // Only land on the way DOWN: just after take-off the road is still
      // under the wheels, and landing on it there cancelled the jump.
      if (this.vy <= 0 && this.y <= surfaceY + lift) {
        this.landSquash = Math.min(1, -this.vy / 14) // suspension takes the hit
        this.y = surfaceY + lift
        this.vy = 0
        this.airborne = false
      }
    }
    this.landSquash = Math.max(0, this.landSquash - dt * 3.4)

    // --- body roll / pitch: spring to the surface, and it CAN tip over ----
    // Lateral acceleration leans the body OUT of the corner; past tipAngle
    // the suspension cannot hold it any more and gravity finishes the job.
    this.updateTilt(dt, targetRoll, targetPitch, yawApplied * this.speed, throttle)

    // --- wheels + rig transforms ------------------------------------------
    // Rolling distance → tyre rotation (they are round, so the radius is
    // the wheel height /2 measured from the mesh: ~0.373 m).
    this.wheelSpin += (this.speed * dt) / 0.373
    this.syncRig()
  }

  /**
   * Body roll/pitch: a spring-damper that leans the car out of corners and
   * lets it tip right over past the balance point. `latAcc` is the cornering
   * force (m/s²), `throttle` adds the squat/dive.
   */
  private updateTilt(dt: number, targetRoll: number, targetPitch: number, latAcc: number, throttle: number) {
    if (this.righting > 0) {
      // A shove is rolling it back over the balance point — scripted, so it
      // cannot stall halfway up.
      this.righting = Math.max(0, this.righting - dt)
      const dir = Math.sign(this.roll) || 1
      const rate = Math.PI / Math.max(C.flipBackTime, 0.1)
      this.roll -= dir * rate * dt
      this.rollVel = 0
      if (Math.abs(this.roll) <= C.tipAngle * 0.5) {
        this.roll = dir * C.tipAngle * 0.5
        this.tipped = false
      }
      return
    }
    if (this.tipped) {
      // Past the balance point: gravity pulls it the rest of the way over and
      // it settles on its roof.
      const dir = Math.sign(this.roll) || 1
      this.rollVel += dir * C.flipGravity * dt
      this.rollVel *= 1 - Math.min(1, C.flipDamp * dt)
      this.roll += this.rollVel * dt
      if (Math.abs(this.roll) >= Math.PI) {
        this.roll = dir * Math.PI
        this.rollVel = 0
      }
      this.pitch += (targetPitch * 0.5 - this.pitch) * (1 - Math.exp(-4 * dt))
      return
    }
    const tR = targetRoll + clamp(latAcc * C.rollGain, -C.rollMax, C.rollMax)
    const tP = targetPitch - throttle * C.rollGain * 0.5
    this.rollVel += ((tR - this.roll) * C.rollSpring - this.rollVel * C.rollDamp) * dt
    this.pitchVel += ((tP - this.pitch) * C.rollSpring - this.pitchVel * C.rollDamp) * dt
    this.roll += this.rollVel * dt
    this.pitch += this.pitchVel * dt
    if (Math.abs(this.roll) > C.tipAngle) this.tipped = true
  }

  /** Directly set the lamp levels (adopting a host snapshot on a client). */
  setLampLevels(brake: number, head: number) {
    this.brakeLevel = clamp(brake, 0, 1)
    this.headlights = clamp(head, 0, 1)
  }
  /** Brake-lamp level 0…1, for the network snapshot. */
  get brakeLamps() { return this.brakeLevel }
  /** Body roll (rad) — for the network snapshot. */
  get rollAngle() { return this.roll }
  /** Adopt a host's roll (client side): keeps a flipped car flipped for everyone. */
  setRoll(r: number) {
    this.roll = r
    this.tipped = Math.abs(r) > C.tipAngle
  }
  /** Current slip angle in rad (0 = gripping, ± = sliding sideways). */
  get slipAngle() { return angleDelta(this.travelYaw, this.yaw) }

  /** Move every rigid part to the current pose (cheap; called every step). */
  syncRig() {
    const r = this.rig
    // Lamps: bright red on the brake pedal, a dim tail glow while running,
    // warm white headlights (0 until the day/night cycle turns them on).
    const L = C.lights
    const on = this.engineOn ? 1 : 0
    const tail = on * (L.tailGlow + (L.brakeGlow - L.tailGlow) * this.brakeLevel)
    for (const m of r.lights.brake) m.emissiveIntensity = tail
    const head = this.headlights * L.headGlow
    for (const m of r.lights.head) m.emissiveIntensity = head
    r.root.position.set(this.x, this.y, this.z)
    r.root.rotation.set(0, this.yaw, 0)
    r.tilt.rotation.set(-this.pitch, 0, this.roll)
    // Landing: the suspension eats the hit (the body dips, then springs back).
    r.tilt.position.y = -this.landSquash * 0.14
    r.door.rotation.y = C.anchors.doorOpen * this.doorOpen
    r.steer.rotation.z = this.steerAngle * 2.4 // wheel turns faster than the road wheels
    // Suspension: every wheel rides at ITS OWN ground height, so the body
    // sits on real springs instead of the tyres floating or sinking through
    // a slope. (The pivots live inside the normalised frame, hence the scale.)
    const sc = r.def?.norm?.scale || 1
    for (let i = 0; i < r.wheels.length && i < 4; i++) {
      const w = r.wheels[i]
      w.pivot.rotation.y = w.front ? this.steerAngle : 0
      w.spin.rotation.x = this.wheelSpin
      const travel = clamp((this.wheelH[i] - this.wheelRef) / sc, -C.suspTravel, C.suspTravel)
      w.pivot.position.y = w.rest + travel
    }
  }

  /**
   * Push the car out of any world box it is overlapping and report whether
   * it touched anything. Circles (not boxes) keep corner slides smooth.
   */
  private resolveCollisions(colliders: readonly BoxCollider[]): boolean {
    const R = this.bodyRadius
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw)
    let touched = false
    for (let iter = 0; iter < 2; iter++) {
      let worst = 0
      let nx = 0, nz = 0
      for (const off of this.footprint) {
        // Circle centre for a spine point at `off` metres along forward.
        const cx = this.x + s * off
        const cz = this.z + c * off
        for (const b of colliders) {
          // Never collide with OWN footprint boxes: they are injected into the
          // shared collider list to block pedestrians and they sit exactly on
          // this car, so resolving against them shoves it out of one box and
          // into the next — the car jittered between two spots every frame.
          if (this.selfBoxes.has(b)) continue
          const base = b.base ?? 0
          // Anything at or below the surface we are driving on is road, not
          // wall: bridge pier boxes top out just under the deck, and treating
          // them as obstacles stopped the car dead on the bridge approach.
          if (b.height <= this.surfaceY + C.kerbClearance) continue
          if (this.y + 1.4 < base || this.y > b.height) continue
          const qx = clamp(cx, b.minX, b.maxX)
          const qz = clamp(cz, b.minZ, b.maxZ)
          let dx = cx - qx, dz = cz - qz
          let d = Math.hypot(dx, dz)
          if (d >= R) continue
          let pen: number
          if (d < 1e-6) {
            // Centre inside the box: exit through the nearest face.
            const dl = cx - b.minX, dr = b.maxX - cx
            const db = cz - b.minZ, df = b.maxZ - cz
            const m = Math.min(dl, dr, db, df)
            pen = R + m
            if (m === dl) { dx = -1; dz = 0 }
            else if (m === dr) { dx = 1; dz = 0 }
            else if (m === db) { dx = 0; dz = -1 }
            else { dx = 0; dz = 1 }
          } else {
            pen = R - d
            dx /= d; dz /= d
          }
          if (pen > worst) { worst = pen; nx = dx; nz = dz }
        }
      }
      if (worst <= 1e-4) break
      touched = true
      // Which side took the hit, in the car's own frame (+ = the push came
      // along its right axis). A sideways knock is what rolls it over.
      this.hitSide = nx * c - nz * s
      this.x += nx * worst
      this.z += nz * worst
      // Kill the velocity component into the wall (so it slides along it).
      const into = Math.abs(Math.sin(this.travelYaw) * nx + Math.cos(this.travelYaw) * nz)
      if (into > 0.7) this.speed *= 0.15 // head-on: nearly stopped
      else this.speed *= 0.72
      // A hit also kills the slide: the tyres bite and the car goes where
      // its nose points again.
      this.travelYaw = this.yaw
    }
    return touched
  }

  /**
   * Pedestrian-blocking boxes for this car's current pose (updated per
   * frame by the Cars manager and appended to the world collider list, so
   * a parked car is solid to anyone on foot).
   */
  updateFootBoxes(): BoxCollider[] {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw)
    const R = this.bodyRadius
    for (let i = 0; i < this.footprint.length; i++) {
      const cx = this.x + s * this.footprint[i]
      const cz = this.z + c * this.footprint[i]
      const box = this.footBoxes[i]
      box.minX = cx - R; box.maxX = cx + R
      box.minZ = cz - R; box.maxZ = cz + R
      box.height = this.y + 1.42
      box.base = Math.max(0, this.y - 0.1)
    }
    return this.footBoxes
  }
  get footColliders(): readonly BoxCollider[] { return this.footBoxes }
}

const clamp = THREE.MathUtils.clamp

/**
 * World floor sampler: height at (x,z), and — crucially — `refY`, the height
 * of the thing asking. World.ground only returns a bridge DECK when refY is
 * up at deck level, so a car driving under a bridge stays under it.
 */
export type GroundFn = (x: number, z: number, refY?: number) => number

/** Shortest signed angle from a to b (rad). */
function angleDelta(a: number, b: number) {
  let d = (b - a) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return d
}
