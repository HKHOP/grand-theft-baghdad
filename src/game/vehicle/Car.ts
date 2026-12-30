import * as THREE from 'three'
import { CONFIG, CAR_SCALE as C_SCALE } from '../config'
import type { BoxCollider } from '../world/types'
import type { CarRig } from './CarModel'
import { CarPhysics, type CarControl, type WheelSet, type WheelGeom } from './CarPhysics'
import { dentCar } from './deform'
import { CarHealth } from './carHealth'
import { vehicleType, type VehicleType } from './vehicleTypes'
import type { SurfaceFn } from './surface'

/** Driving inputs (keyboard / stick / touch all funnel into this). */
export interface CarInput extends CarControl {}

const C = CONFIG.car
const P = C.physics

/** World floor sampler: height at (x,z) for a body whose feet are at refY. */
export type GroundFn = (x: number, z: number, refY?: number) => number

/**
 * One car: its rig (meshes, lamps, door, wheels) plus the GTA V-style
 * physics body. All the driving feel lives in CarPhysics; this class is the
 * seam between that simulation and the rendered rig + the network.
 */
export class Car {
  readonly p: CarPhysics
  readonly type: VehicleType
  /** Headlight level 0…1 (a day/night cycle drives this). */
  headlights = 0
  /**
   * The crash this car just took (fresh each step, null when clean): the
   * impact speed along the contact normal. Drives the driver's health and the
   * HUD; the dent itself is applied to the body panels here.
   */
  crash: { impact: number; x: number; y: number; z: number; nx: number; nz: number } | null = null
  /** Progressive crash damage: dents → smoke → misfire → fire → boom. */
  readonly health = new CarHealth()
  /** The dent applied this step, broadcast to clients by the host. */
  lastDent: { x: number; y: number; z: number; nx: number; nz: number; r: number; d: number } | null = null
  /** Door openings 0 (shut) … 1 (fully open), one per CarModelDef.doors entry. */
  doorsOpen: number[] = []
  /**
   * Per-door rigid-body state (see stepDoors). `frac` mirrors doorsOpen;
   * `vel` is frac/s; a latched door is shut and stays shut until a scripted
   * setDoor() opens it; `heldT` counts down after the last scripted drive.
   */
  private doorStates: Array<{ frac: number; vel: number; latched: boolean; heldT: number; lastSetT: number; lastHeldT: number }> = []
  private doorClock = 0
  private prevSpeed = 0
  private longAcc = 0
  /** Smoothed brake-lamp level 0…1 (the pedal is a switch, the lamp is not). */
  private brakeLevel = 0
  /** Landing dip (0..1) — visual suspension squash, decays quickly. */
  private landSquash = 0
  private wasAirborne = false
  private suspTravel: number[] = [0, 0, 0, 0]
  private wheelRadius: number

  constructor(public rig: CarRig) {
    const def = rig.def
    this.type = vehicleType(def.type)
    const bb = new THREE.Box3().setFromObject(rig.root)
    const sz = bb.getSize(new THREE.Vector3())
    const center = bb.getCenter(new THREE.Vector3())
    const halfW = Number.isFinite(sz.x) && sz.x > 0.5 ? sz.x / 2 : 1.0
    const halfL = Number.isFinite(sz.z) && sz.z > 1 ? sz.z / 2 : 2.4
    const bodyH = Number.isFinite(sz.y) && sz.y > 0.5 ? sz.y : 1.45
    const centerX = Number.isFinite(center.x) ? center.x : 0
    const centerZ = Number.isFinite(center.z) ? center.z : 0

    // Wheel geometry: measured from the model where we can, else the model's
    // declared axle/track (models whose wheels are baked into the body mesh).
    let wheelBase = def.wheels?.wheelBase ?? halfL * 1.24
    let track = def.wheels?.track ?? halfW * 1.72
    let radius = def.wheels?.radius ?? Math.max(0.3 * C_SCALE, bodyH * 0.25)
    if (!def.wheels && rig.wheels.length === 4) {
      const q = rig.wheels.map((w) => normPoint(def, w.pivot.position))
      wheelBase = Math.abs((q[0].z + q[1].z) / 2 - (q[2].z + q[3].z) / 2) || wheelBase
      track = Math.abs((q[0].x + q[2].x) / 2 - (q[1].x + q[3].x) / 2) || track
      radius = Math.max(0.25 * C_SCALE, q[0].y) || radius
    }
    this.wheelRadius = radius
    const hw = track / 2, hb = wheelBase / 2
    const wheels: WheelSet = [
      { lx: hw, lz: hb, radius, front: true },
      { lx: -hw, lz: hb, radius, front: true },
      { lx: hw, lz: -hb, radius, front: false },
      { lx: -hw, lz: -hb, radius, front: false },
    ]
    this.p = new CarPhysics(this.type.handling, wheels, {
      halfWidth: halfW, halfLength: halfL, bodyHeight: bodyH, centerX, centerZ,
    })
    this.doorsOpen = new Array(rig.def.doors.length).fill(0)
    this.resetDoors()
  }

  /** All doors shut and latched (spawn / teleport). */
  private resetDoors() {
    this.doorStates = this.rig.def.doors.map(() => ({
      frac: 0, vel: 0, latched: true, heldT: 0, lastSetT: -9, lastHeldT: -9,
    }))
    this.doorsOpen.fill(0)
    this.prevSpeed = 0
    this.longAcc = 0
  }

  // ---- simulation state, forwarded -----------------------------------------
  get x() { return this.p.x }
  set x(v: number) { this.p.x = v }
  get y() { return this.p.y }
  set y(v: number) { this.p.y = v }
  get z() { return this.p.z }
  set z(v: number) { this.p.z = v }
  get yaw() { return this.p.yaw }
  set yaw(v: number) { this.p.yaw = v }
  get speed() { return this.p.speed }
  set speed(v: number) { this.p.setSpeed(v) }
  /**
   * Script-drive one door (index into CarModelDef.doors): entry beats,
   * remote door swings and net snapshots all drive doors this way. While
   * driven the panel is kinematic and its swing velocity is tracked, so
   * when the driving stops it swings free with that momentum (and latches
   * if it slams shut). Opening past a crack unlatches a shut door.
   */
  setDoor(i: number, v: number) {
    if (i < 0 || i >= this.rig.def.doors.length) return
    const d = this.doorStates[i]
    if (!d) { this.doorsOpen[i] = THREE.MathUtils.clamp(v, 0, 1); return }
    const nv = THREE.MathUtils.clamp(v, 0, 1)
    if (nv > 0.015) d.latched = false
    const dtSet = this.doorClock - d.lastSetT
    if (dtSet > 1e-4 && dtSet < 0.5) {
      const inst = (nv - d.frac) / dtSet
      d.vel = d.vel * 0.5 + inst * 0.5
    }
    d.frac = nv
    d.lastSetT = this.doorClock
    d.lastHeldT = this.doorClock
    d.heldT = C.doors.heldTime
    this.doorsOpen[i] = nv
  }

  /** True while the door is latched shut (rigid-body state, for tests/HUD). */
  isDoorLatched(i: number): boolean { return this.doorStates[i]?.latched ?? true }
  /** Door swing velocity in frac/s (rigid-body state, for tests). */
  doorVelocity(i: number): number { return this.doorStates[i]?.vel ?? 0 }
  /** Seat anchor (rider rig root is parented here). */
  seatAnchor(i: number): THREE.Group {
    const n = this.rig.seats.length
    const k = Math.max(0, Math.min(n - 1, Math.floor(i) || 0))
    return this.rig.seats[k]
  }
  /** Front/rear wheel slip (0..1) — tyre smoke / skid marks. */
  get wheelSkid() { return this.p.wheelStates.map((w) => w.skid) }
  /** Per-wheel angular velocity (rad/s) — sent to clients so tyres roll. */
  get wheelSpinRates() { return this.p.wheelStates.map((w) => w.spin) }
  /** Per-wheel suspension travel (m) used by the rig. */
  get suspensionTravel(): readonly number[] { return this.suspTravel }
  /** Visual landing squash 0..1. */
  get squash() { return this.landSquash }
  /** Per-wheel world contact patch (x/z/groundY/contact/skid) — skid marks. */
  get wheelContacts() { return this.p.wheelStates }
  get steerAngle() { return this.p.steerAngle }
  set steerAngle(v: number) { this.p.steerAngle = v }
  get engineOn(): boolean { return this.p.engineOn }
  set engineOn(v: boolean) { this.p.engineOn = v }
  /** True while the engine still turns over (a broken one reads as off). */
  get engineAlive(): boolean { return this.p.engineOn && this.health.canRun }
  get wheelSpin() { return this.p.wheelSpin }
  get gear() { return this.p.gear }
  get rpm() { return this.p.rpm }
  get damaged(): number { return this.p.damage }
  get flipped() { return this.p.flipped }
  get rightingUp() { return this.p.rightingUp }
  get airborne() { return this.p.airborne }
  get slipAngle() { return this.p.slipAngle }
  get yawRate() { return this.p.yawRate }
  get rollAngle() { return this.p.roll }
  get pitchAngle() { return this.p.pitch }
  get surface() { return this.p.surface }
  get skid() { return this.p.skid }
  get lastHit() { return this.p.lastHit }
  get footColliders(): readonly BoxCollider[] { return this.p.footColliders }
  get selfBoxes(): ReadonlySet<BoxCollider> { return this.p.selfBoxColliderSet }
  get mass() { return this.p.mass }
  get brakeLamps() { return this.brakeLevel }

  tryRightUp() { return this.p.tryRightUp() }

  placeAt(x: number, z: number, yaw: number, ground: GroundFn) {
    this.p.placeAt(x, z, yaw, (gx, gz) => ground(gx, gz))
    this.resetDoors()
    this.syncRig()
  }

  /** World position of a car-local point (x left, y up, z forward). */
  toWorld(lx: number, ly: number, lz: number, out: THREE.Vector3) {
    const t = { x: 0, y: 0, z: 0 }
    this.p.toWorld(lx, ly, lz, t)
    return out.set(t.x, t.y, t.z)
  }
  worldYaw() { return this.p.yaw }

  /**
   * Advance one fixed step. `colliders` is the live world collider list
   * (boxes at or below road level are road, not wall), `ground` the floor
   * sampler and `surface` the per-point surface (asphalt / sand / dirt / …).
   */
  step(
    dt: number,
    input: CarInput,
    colliders: readonly BoxCollider[],
    ground: GroundFn,
    surface?: SurfaceFn,
    ignore?: ReadonlySet<BoxCollider> | null,
  ) {
    const surf: SurfaceFn = surface ?? (() => 'asphalt')
    // Wounded cars still drive — the damage only trims the power (and a dead
    // engine gives up most of it).
    this.p.step(dt, {
      throttle: input.throttle * this.health.power, steer: input.steer, handbrake: input.handbrake,
    }, { colliders, ground, surface: surf, ignore })
    // --- crash: dent the panel where it was hit ----------------------------
    this.crash = null
    const hit = this.p.lastHit
    const D = CONFIG.car.deform
    if (hit && hit.impact > D.minImpact) {
      const y = this.p.y + D.hitHeight
      // Judge the hit in km/h and let the health model decide what broke.
      const kmh = hit.impact * 3.6
      const out = this.health.crash(kmh)
      const scale = out.band === 'severe' ? D.severeScale
        : out.band === 'heavy' ? D.heavyScale
        : out.band === 'medium' ? D.mediumScale : 1
      const depth = Math.min(D.maxDepth * scale, (hit.impact - D.minImpact) * D.depthPerImpact * scale)
      // A faster hit crumples a WIDER area too: the dent radius grows with the
      // band, so a >100 km/h impact folds the whole nose instead of a bruise.
      const radius = D.radius * (out.band === 'severe' ? 2.3 : out.band === 'heavy' ? 1.55 : 1)
      // The contact normal points AWAY from the obstacle, so the metal is
      // pushed along its negative.
      dentCar(this.rig.deform, hit.x, y, hit.z, -hit.nx, 0, -hit.nz, radius, depth)
      this.crash = { impact: hit.impact, x: hit.x, y, z: hit.z, nx: hit.nx, nz: hit.nz }
      this.lastDent = { x: hit.x, y, z: hit.z, nx: -hit.nx, nz: -hit.nz, r: radius, d: depth }
    }

    this.stepDoors(dt)

    // --- lamps -------------------------------------------------------------
    const on = this.p.engineOn ? 1 : 0
    const braking = this.p.braking
    this.brakeLevel += ((braking ? 1 : 0) - this.brakeLevel) * (1 - Math.exp(-30 * dt))

    // --- landing / suspension effects ---------------------------------------
    if (this.wasAirborne && !this.p.airborne) {
      this.landSquash = Math.min(1, Math.abs(this.p.vy) / 14 + 0.35)
    }
    this.wasAirborne = this.p.airborne
    this.landSquash = Math.max(0, this.landSquash - dt * 3.4)

    // --- wheel suspension travel for the rig --------------------------------
    const sag = P.sagRatio / this.type.handling.suspensionForce
    const wheels = this.p.wheelStates
    for (let i = 0; i < 4; i++) {
      const w = wheels[i]
      const lim = this.type.handling
      this.suspTravel[i] = THREE.MathUtils.clamp(
        w.compression - sag, lim.suspensionLowerLimit, lim.suspensionUpperLimit)
    }

    this.syncRig()
  }

  /**
   * Free-swinging door panels (rigid bodies on their hinges), integrated
   * once per step. Script-driven panels (heldT > 0: entry beats, remote
   * swings, net snapshots) stay kinematic; released ones swing under the
   * car's longitudinal/lateral acceleration and body tilt (gravity through
   * the hinge), hinge damping/friction, and an aerodynamic closing bias
   * that grows with road speed. Limits: the check strap stops the panel at
   * full open; slamming into the frame either latches (gentle, or just
   * handed over by a hand) or bounces once and rattles in. A latched door
   * is shut until something script-drives it open again.
   */
  private stepDoors(dt: number) {
    if (!this.doorStates.length) return
    this.doorClock += dt
    const p = this.p
    const D = C.doors
    if (dt > 0) {
      const a = (p.speed - this.prevSpeed) / dt
      this.longAcc += (a - this.longAcc) * (1 - Math.exp(-8 * dt))
      this.prevSpeed = p.speed
    }
    // Specific force (per unit mass) at the panel CoM, in the car frame:
    // pseudo-forces from longitudinal/lateral acceleration + gravity tilt.
    const fx = -p.yawRate * p.speed - 9.81 * Math.sin(p.roll)
    const fz = -this.longAcc + 9.81 * Math.sin(p.pitch)
    const speed2 = p.vx * p.vx + p.vz * p.vz
    for (let i = 0; i < this.doorStates.length; i++) {
      const d = this.doorStates[i]
      if (d.heldT > 0) {
        d.heldT -= dt
        this.doorsOpen[i] = d.frac
        continue
      }
      if (d.latched) {
        d.frac = 0; d.vel = 0
        this.doorsOpen[i] = 0
        continue
      }
      const open = this.rig.def.doors[i]?.open ?? 1.05
      const th = d.frac * open
      // Torque about the hinge from CoM offset (panel extends rearward from
      // the front hinge): com = L·(−sinθ, 0, −cosθ) rel. hinge, rod inertia
      // L²/3 ⇒ θ¨ = 3·(−cosθ·Fx + sinθ·Fz)/L.
      let acc = (3 / D.length) * (-Math.cos(th) * fx + Math.sin(th) * fz) / open
      if (d.frac > 0.02) acc -= D.aero * speed2 // airflow pushes it shut
      d.vel += acc * dt
      d.vel *= Math.exp(-D.damping * dt)
      const fr = D.friction * dt
      d.vel = Math.abs(d.vel) <= fr ? 0 : d.vel - Math.sign(d.vel) * fr
      d.frac += d.vel * dt
      if (d.frac >= 1) {
        d.frac = 1
        if (d.vel > 0) d.vel = 0 // check strap stop
      } else if (d.frac <= 0) {
        d.frac = 0
        if (d.vel < 0) {
          const recentHeld = this.doorClock - d.lastHeldT < 0.25
          if (recentHeld || Math.abs(d.vel) < D.latchVel) {
            d.latched = true
            d.vel = 0
          } else {
            d.vel = -d.vel * D.bounce // slammed: rattles off the frame, next hit latches
          }
        } else {
          d.vel = 0
        }
      }
      this.doorsOpen[i] = d.frac
    }
  }

  /** Adopt the host's lamp levels on a client. */
  setLampLevels(brake: number, head: number) {
    this.brakeLevel = THREE.MathUtils.clamp(brake, 0, 1)
    this.headlights = THREE.MathUtils.clamp(head, 0, 1)
  }
  /** Adopt the host's attitude on a client. */
  setRoll(r: number, pitch = 0) { this.p.setAttitude(pitch, r) }
  /** Adopt the host's full car state on a client. */
  setNetState(x: number, y: number, z: number, yaw: number, speed: number) {
    this.p.setNetState(x, y, z, yaw, speed)
  }
  /** Adopt a host gear/rpm for the HUD/audio. */
  setDrive(gear: number, rpm: number, steer: number) {
    this.p.gear = gear
    this.p.rpm = rpm
    this.p.steerAngle = steer
  }
  /** Adopt host door openings directly (no free-swing integration on clients). */
  setNetDoors(levels: readonly number[]) {
    for (let i = 0; i < this.doorsOpen.length; i++) {
      const v = THREE.MathUtils.clamp(levels[i] ?? 0, 0, 1)
      this.doorsOpen[i] = v
      const d = this.doorStates[i]
      if (d) {
        d.frac = v
        d.vel = 0
        d.heldT = 0
        d.latched = v <= 0.015
      }
    }
  }
  /** Adopt host suspension travel per wheel. */
  setNetSusp(travel: readonly number[]) {
    for (let i = 0; i < this.suspTravel.length; i++) {
      this.suspTravel[i] = travel[i] ?? 0
    }
  }
  /** Adopt the host's landing squash. */
  setNetSquash(v: number) { this.landSquash = THREE.MathUtils.clamp(v, 0, 1) }
  /**
   * Adopt host wheel spin rates, skid levels and airborne flag. The spin
   * ANGLE keeps integrating locally in advanceNetWheels() so the tyres roll
   * smoothly between snapshots instead of jumping at 20 Hz.
   */
  setNetEffects(spin: readonly number[], skid: readonly number[], airborne: boolean) {
    const ws = this.p.wheelStates
    let skidSum = 0
    for (let i = 0; i < 4 && i < ws.length; i++) {
      const w = ws[i]
      w.spin = spin[i] ?? 0
      w.skid = THREE.MathUtils.clamp(skid[i] ?? 0, 0, 1)
      skidSum += w.skid
    }
    this.p.skid = ws.length ? skidSum / Math.min(4, ws.length) : 0
    this.p.airborne = airborne
  }
  /** Client: integrate the tyres' spin angles from the adopted spin rates. */
  advanceNetWheels(dt: number) {
    const ws = this.p.wheelStates
    for (let i = 0; i < 4 && i < ws.length; i++) ws[i].spinAngle += ws[i].spin * dt
    this.p.wheelSpin = ws[2]?.spinAngle ?? 0
  }
  /**
   * Char the body: an exploded car burns down to soot so you can tell from
   * across the street that it went up. Materials are shared with the other
   * clones of the model, so they are cloned once, here, before darkening.
   */
  private scorched = false
  scorch() {
    if (this.scorched) return
    this.scorched = true
    const k = CONFIG.car.scorch
    // A seated driver's rig is parented to a seat anchor INSIDE this tree, so
    // the traverse has to skip those subtrees or the player they were sitting
    // in gets painted soot too ("am coal now after i exploded").
    const isRider = (o: THREE.Object3D) => {
      for (let p = o.parent; p; p = p.parent) if (p.name.startsWith('car-seat')) return true
      return false
    }
    this.rig.root.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (!mesh.isMesh || isRider(mesh)) return
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      const dark = mats.map((m) => {
        const c = (m as THREE.MeshStandardMaterial).clone()
        if (c.color) c.color.multiplyScalar(k)
        if (c.emissive) c.emissive.setRGB(0, 0, 0)
        c.roughness = 1
        c.metalness = 0.15
        return c
      })
      mesh.material = Array.isArray(mesh.material) ? dark : dark[0]
    })
  }

  /** Client: refresh wheel contact patches for skid marks / tyre audio. */
  updateNetContacts(ground: GroundFn, surface: SurfaceFn) {
    this.p.updateNetContacts(ground, surface)
  }

  /** Move every rigid part to the current pose (cheap; called every step). */
  syncRig() {
    const r = this.rig
    const p = this.p
    const L = C.lights
    const on = p.engineOn ? 1 : 0
    const tail = on * (L.tailGlow + (L.brakeGlow - L.tailGlow) * this.brakeLevel)
    for (const m of r.lights.brake) m.emissiveIntensity = tail
    const head = this.headlights * L.headGlow
    for (const m of r.lights.head) m.emissiveIntensity = head

    r.root.position.set(p.x, p.renderY, p.z)
    r.root.rotation.set(0, p.yaw, 0)
    // pitch is rotation about the car's left axis (+ = nose down);
    // roll is rotation about its forward axis (+ = leaning right).
    r.tilt.rotation.set(p.pitch, 0, p.roll)
    r.tilt.position.y = -this.landSquash * 0.14
    for (let i = 0; i < r.doors.length && i < r.def.doors.length; i++) {
      r.doors[i].rotation.y = r.def.doors[i].open * (this.doorsOpen[i] ?? 0)
    }
    // Steering wheels turn the opposite way about their column axis to the
    // road-wheel yaw (see the axis comment in makeSeatRig): a right turn is
    // a clockwise turn of the rim from the driver's seat.
    r.steer.rotation.z = -p.steerAngle * C.steerWheelGain

    const sc = r.def?.norm?.scale || 1
    const states = p.wheelStates
    for (let i = 0; i < r.wheels.length && i < 4; i++) {
      const w = r.wheels[i]
      const st = states[i]
      w.pivot.rotation.y = w.front ? p.steerAngle : 0
      w.spin.rotation.x = st.spinAngle
      const travel = THREE.MathUtils.clamp(this.suspTravel[i] / sc, -0.4, 0.4)
      w.pivot.position.y = w.rest + travel
    }
  }

  /**
   * Pedestrian-blocking boxes for this car's current pose (updated per frame
   * by the Cars manager and appended to the world collider list).
   */
  updateFootBoxes(): BoxCollider[] { return this.p.updateFootBoxes() }
}

/** Raw GLB point → the normalised car frame (+Z forward, +X left, +Y up). */
function normPoint(def: CarRig['def'], p: THREE.Vector3) {
  const c = Math.cos(def.norm.rotY), s = Math.sin(def.norm.rotY)
  const x = p.x * c + p.z * s
  const z = -p.x * s + p.z * c
  return {
    x: x * def.norm.scale + def.norm.x,
    y: p.y * def.norm.scale + def.norm.y,
    z: z * def.norm.scale + def.norm.z,
  }
}
