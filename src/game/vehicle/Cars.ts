import * as THREE from 'three'
import { CONFIG, standSpotOf } from '../config'
import type { Character } from '../character/Character'
import type { BoxCollider } from '../world/types'
import { Car } from './Car'
import { CarEntry } from './CarEntry'
import { createCarModel, type CarRig } from './CarModel'
import type { CarNet } from '../multiplayer/protocol'
import type { SurfaceFn } from './surface'

export interface CarsOptions {
  scene: THREE.Scene
  /** The live world collider list (mutated by the streamer, never replaced). */
  colliders: BoxCollider[]
  ground: (x: number, z: number, refY?: number) => number
  /** Surface under a point (asphalt / sand / dirt / grass / water). */
  surface: SurfaceFn
}

/** The driving input a step needs (a subset of InputState). */
export interface DriveKeys {
  moveX: number
  moveZ: number
  handbrake: boolean
  /** Analog quality: 1 = tapped, true = held (kept for future use). */
  run: boolean
}

const C = CONFIG.car

/** What pressing Interact actually did (the HUD narrates it). */
export type InteractResult = 'none' | 'enter' | 'exit' | 'shove-ok' | 'shove-fail'

/**
 * Owns every vehicle in the world plus the local player's enter/exit
 * choreography. One car per CONFIG.car.spawns entry, each with its own
 * GTA V handling class (vehicle/vehicleTypes.ts).
 */
export class Cars {
  list: Car[] = []
  entry = new CarEntry()
  /** The car the local player is currently in (null = on foot). */
  driving: Car | null = null
  /** Nearest usable car this frame (for the interaction prompt). */
  candidate: Car | null = null
  loaded = false
  /**
   * Client mode: the host owns the cars, so this side only replays the
   * snapshot (no local physics, no getting in).
   */
  remote = false
  /** Network id of whoever is in our car ('' = empty, 'host' = the host). */
  driverId = ''

  constructor(private env: CarsOptions) {}

  /** Load the model and place the parked cars. Safe to call once. */
  async load() {
    if (this.loaded) return
    this.loaded = true
    const rigs: CarRig[] = []
    for (let i = 0; i < C.spawns.length; i++) rigs.push(await createCarModel(C.spawns[i].model))
    for (let i = 0; i < C.spawns.length; i++) {
      const s = C.spawns[i]
      const car = new Car(rigs[i])
      car.placeAt(s.x, s.z, s.yaw, (x, z) => this.env.ground(x, z))
      car.syncRig()
      this.env.scene.add(rigs[i].root)
      this.list.push(car)
    }
  }

  /** Nearest car whose driver's door is inside interact reach. */
  nearest(x: number, z: number): Car | null {
    let best: Car | null = null
    let bestD = C.enterRange
    for (const car of this.list) {
      // Measure to the driver's door (each model has its own stand spot).
      const s = Math.sin(car.yaw), c = Math.cos(car.yaw)
      const spot = standSpotOf(car.rig.def)
      const dx = x - (car.x + spot.x * c + spot.z * s)
      const dz = z - (car.z - spot.x * s + spot.z * c)
      const d = Math.hypot(dx, dz)
      if (d < bestD) { bestD = d; best = car }
    }
    return best
  }

  /** Interact pressed: get in the nearest car, or get out of the one we're in. */
  tryInteract(char: Character, playerId = 'host'): InteractResult {
    if (this.remote) return 'none' // the host owns the cars in a room
    if (this.entry.driving && this.driving) {
      this.entry.startExit({ car: this.driving, char, scene: this.env.scene, ground: this.env.ground })
      return 'exit'
    }
    if (this.entry.active) return 'none' // mid-sequence: ignore
    const car = this.nearest(char.position.x, char.position.z)
    if (!car) return 'none'
    if (car.flipped || car.rightingUp) {
      // On its roof: you cannot get in — you shove it. A shove is a TRY: it
      // only works if the car rolls over the balance point.
      return car.tryRightUp() ? 'shove-ok' : 'shove-fail'
    }
    this.driving = car
    this.driverId = playerId
    this.entry.startEnter({ car, char, scene: this.env.scene, ground: this.env.ground })
    return 'enter'
  }

  /** Host → clients: every car's authoritative state for a snapshot. */
  netState(): CarNet[] {
    return this.list.map((car, id) => ({
      id,
      x: car.x, y: car.y, z: car.z, yaw: car.yaw,
      speed: car.speed, steer: car.steerAngle,
      door: car.doorOpen, engine: car.engineOn,
      brake: car.brakeLamps, head: car.headlights, roll: car.rollAngle,
      pitch: car.pitchAngle, gear: car.gear, rpm: car.rpm,
      driver: car === this.driving ? this.driverId : '',
    }))
  }

  /** Which car a network player is sitting in (client side). */
  carForDriver(playerId: string): Car | null {
    const i = this.netDrivers.indexOf(playerId)
    return i >= 0 ? (this.list[i] ?? null) : null
  }
  private netDrivers: string[] = []

  /** Client: adopt the host's car states verbatim. */
  applyNet(states: readonly CarNet[]) {
    this.netDrivers = states.map((s) => s.driver)
    for (const s of states) {
      const car = this.list[s.id]
      if (!car) continue
      car.setNetState(s.x, s.y, s.z, s.yaw, s.speed)
      car.doorOpen = s.door
      car.engineOn = s.engine
      car.setLampLevels(s.brake, s.head)
      car.setRoll(s.roll, s.pitch)
      car.setDrive(s.gear, s.rpm, s.steer)
      car.syncRig()
    }
  }

  /**
   * Advance every car. Handles the local player's choreography and driving
   * when they are in one, resolves car-vs-car collisions, and keeps the
   * parked cars solid to pedestrians.
   */
  step(dt: number, char: Character, keys: DriveKeys) {
    if (this.remote) {
      // Client: the host already moved them; just keep them solid to walkers.
      this.candidate = null
      this.attachFootBoxes()
      return
    }
    // Every car's own foot boxes are handled by the car-vs-car solver, so the
    // world collider pass ignores all of them (no double collisions).
    const ignore = this.allFootBoxes()
    const surf = this.env.surface
    const env = this.env

    // --- the local player's car (choreography + driving) ------------------
    if (this.entry.active && this.driving) {
      const car = this.driving
      const steerInput = keys.moveX
      this.entry.update(dt, { steer: car.steerAngle })
      if (this.entry.driving && car.engineOn) {
        car.step(dt, {
          throttle: -keys.moveZ, // moveZ = -1 is "forward" in the walk controller
          steer: steerInput,
          handbrake: keys.handbrake,
        }, env.colliders, env.ground, surf, ignore)
      } else {
        // Parked / mid-animation: no throttle, but the body still settles
        // onto the ground (suspension + tilt) and the rig follows.
        car.step(dt, { throttle: 0, steer: 0, handbrake: true }, env.colliders, env.ground, surf, ignore)
      }
      if (!this.entry.active) this.driving = null
    }

    // --- every other car --------------------------------------------------
    for (const car of this.list) {
      if (car === this.driving) continue
      car.step(dt, { throttle: 0, steer: 0, handbrake: true }, env.colliders, env.ground, surf, ignore)
    }

    // --- car vs car -------------------------------------------------------
    this.resolveCarCar(dt)

    // --- pedestrians get out of the way (or get knocked) ------------------
    if (char) this.knockCharacter(char)

    if (!this.entry.active) {
      this.candidate = this.nearest(char.position.x, char.position.z)
    } else {
      this.candidate = null
    }

    this.attachFootBoxes()
  }

  /** All cars' foot boxes (they are the cars themselves to a walker). */
  private allFootBoxes(): ReadonlySet<BoxCollider> {
    const s = new Set<BoxCollider>()
    for (const car of this.list) for (const b of car.footColliders) s.add(b)
    return s
  }

  /**
   * Car-vs-car collisions: mass-weighted separation plus an impulse along the
   * contact normal, applied at the contact point so an off-centre ram spins
   * the struck car (a PIT manoeuvre), and both take damage from the hit.
   */
  private resolveCarCar(dt: number) {
    const list = this.list
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j]
        // Quick reject.
        const dx0 = a.x - b.x, dz0 = a.z - b.z
        const reach = (a.p.bodyLength + b.p.bodyLength) * 0.5 + 0.5
        if (dx0 * dx0 + dz0 * dz0 > reach * reach) continue
        resolveCarPair(a, b)
      }
    }
    void dt
  }

  /** A moving car shoves a pedestrian out of the way (GTA-style knock). */
  knockCharacter(char: Character) {
    if (char.group.parent !== this.env.scene) return // seated in a car
    const px = char.position.x, pz = char.position.z
    for (const car of this.list) {
      const sp = Math.hypot(car.p.vx, car.p.vz)
      if (sp < 0.6) continue
      const s = Math.sin(car.yaw), c = Math.cos(car.yaw)
      // car-local position of the character
      const dx = px - car.x, dz = pz - car.z
      const lx = dx * c - dz * s
      const lz = dx * s + dz * c
      const reach = car.p.bodyWidth * 0.5 + 0.45
      const halfL = car.p.bodyLength * 0.5 + 0.3
      if (Math.abs(lz) > halfL || Math.abs(lx) > reach) continue
      // Push out sideways (away from the car's centreline) + carry velocity.
      const side = lx >= 0 ? 1 : -1
      const outX = c * side, outZ = -s * side
      const push = Math.max(1.5, sp * 0.85)
      char.knock(outX * push + car.p.vx * 0.55, outZ * push + car.p.vz * 0.55,
        Math.min(1, sp / 14))
      break
    }
  }

  /**
   * Keep the cars solid to anyone on foot. The world rebuilds its collider
   * array in place, so re-attach our boxes whenever they went missing.
   */
  private attachFootBoxes() {
    const cols = this.env.colliders
    const boxes: BoxCollider[] = []
    for (const car of this.list) boxes.push(...car.updateFootBoxes())
    if (boxes.length) {
      const n = boxes.length
      if (cols.length < n || cols[cols.length - n] !== boxes[0]) cols.push(...boxes)
    }
  }

  /**
   * Drop the choreography mid-sequence (respawn / leaving the session): the
   * character is handed back to the scene and the seat pose is cleared.
   */
  abortEntry(scene: THREE.Scene) {
    const char = this.entry.char
    const car = this.driving
    if (char) {
      if (char.group.parent !== scene) {
        scene.add(char.group)
        if (car) {
          const s = Math.sin(car.yaw), c = Math.cos(car.yaw)
          const spot = standSpotOf(car.rig.def)
          const lx = spot.x, lz = spot.z
          char.group.position.set(car.x + lx * c + lz * s, this.env.ground(car.x, car.z), car.z - lx * s + lz * c)
        }
      }
      char.yaw = car ? car.yaw : char.yaw
      char.clearSeatPose()
    }
    if (car) car.doorOpen = 0
    this.entry.cancel()
    this.driving = null
  }

  /** Speed readout for the HUD (0 on foot). */
  get speedKmh(): number {
    return this.driving && this.entry.driving ? Math.abs(this.driving.speed) * 3.6 : 0
  }
  /** Gear + rpm for the HUD (0,0 on foot). */
  get driveInfo(): { gear: number; rpm: number } {
    if (!this.driving || !this.entry.driving) return { gear: 0, rpm: 0 }
    return { gear: this.driving.gear, rpm: this.driving.rpm }
  }

  /** The local character is parented to a car seat (its position is the car's). */
  get seated(): boolean { return this.entry.seated }
  /** The camera should frame the car rather than the walking character. */
  get inVehicle(): boolean { return this.entry.inVehicle }

  /**
   * Collider boxes belonging to a car (the chase camera skips its own car —
   * the look target sits inside them, so the boom would collapse to zero).
   */
  boxesOf(car: Car | null): ReadonlySet<BoxCollider> {
    if (!car) return EMPTY
    if (this.boxCacheFor !== car) {
      this.boxCacheFor = car
      this.boxCache = new Set(car.footColliders)
    }
    return this.boxCache
  }
  private boxCacheFor: Car | null = null
  private boxCache: ReadonlySet<BoxCollider> = EMPTY

  dispose(scene: THREE.Scene) {
    for (const car of this.list) scene.remove(car.rig.root)
    this.list.length = 0
    this.driving = null
    this.entry.cancel()
  }
}

const EMPTY: ReadonlySet<BoxCollider> = new Set()

/**
 * Resolve one car-vs-car contact: mass-weighted separation, an impulse along
 * the contact normal applied at the contact point (so an off-centre ram
 * spins the other car — a PIT manoeuvre), and damage on both.
 * Exported so the headless harness can drive it directly.
 * Returns the impulse magnitude (N·s), 0 when they are not touching.
 */
export function resolveCarPair(a: Car, b: Car): number {
  const res = carCarContact(a, b)
  if (!res) return 0
  const { pen, nx, nz, px, pz } = res
  const wA = 1 / a.mass, wB = 1 / b.mass
  const shareA = wA / (wA + wB), shareB = wB / (wA + wB)
  a.x += nx * pen * shareA
  a.z += nz * pen * shareA
  b.x -= nx * pen * shareB
  b.z -= nz * pen * shareB
  // Relative velocity at the contact point along the normal.
  const oax = px - a.x, oaz = pz - a.z
  const obx = px - b.x, obz = pz - b.z
  const vax = a.p.vx + a.p.yawRate * oaz, vaz = a.p.vz - a.p.yawRate * oax
  const vbx = b.p.vx + b.p.yawRate * obz, vbz = b.p.vz - b.p.yawRate * obx
  const vn = (vax - vbx) * nx + (vaz - vbz) * nz
  if (vn >= 0) return 0
  const e = 0.25
  const jImp = (-(1 + e) * vn) / (wA + wB)
  a.p.applyImpulse(nx * jImp, nz * jImp, px, pz)
  b.p.applyImpulse(-nx * jImp, -nz * jImp, px, pz)
  const impact = Math.abs(vn)
  a.p.addDamage(impact)
  b.p.addDamage(impact)
  // Water drags both cars to a stop when the wreck ends up in the river.
  if (a.surface === 'water' || b.surface === 'water') {
    a.p.vx *= 0.9; a.p.vz *= 0.9
    b.p.vx *= 0.9; b.p.vz *= 0.9
  }
  return jImp
}

/** Deepest circle-vs-circle contact between two cars' footprint circles. */
function carCarContact(a: Car, b: Car): { pen: number; nx: number; nz: number; px: number; pz: number } | null {
  const ra = a.p.bodyWidth * 0.5, rb = b.p.bodyWidth * 0.5
  const fa = footprintOffsets(a), fb = footprintOffsets(b)
  const sa = Math.sin(a.yaw), ca = Math.cos(a.yaw)
  const sb = Math.sin(b.yaw), cb = Math.cos(b.yaw)
  let best: { pen: number; nx: number; nz: number; px: number; pz: number } | null = null
  for (const oa of fa) {
    const ax = a.x + sa * oa, az = a.z + ca * oa
    for (const ob of fb) {
      const bx = b.x + sb * ob, bz = b.z + cb * ob
      const dx = ax - bx, dz = az - bz
      const d = Math.hypot(dx, dz)
      const pen = ra + rb - d
      if (pen <= 0) continue
      if (!best || pen > best.pen) {
        const nx = d > 1e-5 ? dx / d : 0
        const nz = d > 1e-5 ? dz / d : 1
        best = {
          pen, nx, nz,
          px: bx + nx * rb, pz: bz + nz * rb,
        }
      }
    }
  }
  return best
}

const footprintCache = new WeakMap<Car, number[]>()
function footprintOffsets(car: Car): number[] {
  let f = footprintCache.get(car)
  if (!f) {
    const p = car.p as unknown as { footprint?: number[] }
    f = p.footprint ?? [-(car.p.bodyLength / 2 - car.p.bodyWidth / 2), 0, car.p.bodyLength / 2 - car.p.bodyWidth / 2]
    footprintCache.set(car, f)
  }
  return f
}

