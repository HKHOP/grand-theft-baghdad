import * as THREE from 'three'
import { CONFIG } from '../config'
import type { Character } from '../character/Character'
import type { BoxCollider } from '../world/types'
import { Car } from './Car'
import { CarEntry } from './CarEntry'
import { createCarModel, type CarRig } from './CarModel'
import type { CarNet } from '../multiplayer/protocol'

export interface CarsOptions {
  scene: THREE.Scene
  /** The live world collider list (mutated by the streamer, never replaced). */
  colliders: BoxCollider[]
  ground: (x: number, z: number) => number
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
 * choreography. One shared GLB, one car per CONFIG.car.spawns entry.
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
      // Measure to the driver's door (car-local x = +1.06 is the door skin).
      const s = Math.sin(car.yaw), c = Math.cos(car.yaw)
      const dx = x - (car.x + 1.06 * c + 0.2 * s)
      const dz = z - (car.z - 1.06 * s + 0.2 * c)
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
      car.x = s.x; car.y = s.y; car.z = s.z; car.yaw = s.yaw
      car.speed = s.speed; car.steerAngle = s.steer
      car.doorOpen = s.door; car.engineOn = s.engine
      car.setLampLevels(s.brake, s.head)
      car.setRoll(s.roll)
      car.syncRig()
    }
  }

  /**
   * Advance every car. Handles the local player's choreography and driving
   * when they are in one, then keeps the parked cars solid to pedestrians.
   */
  step(dt: number, char: Character, keys: DriveKeys) {
    if (this.remote) {
      // Client: the host already moved them; just keep them solid to walkers.
      this.candidate = null
      this.attachFootBoxes()
      return
    }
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
        }, this.env.colliders, this.env.ground)
      } else {
        // Parked / mid-animation: no throttle, but the body still settles
        // onto the ground (suspension + tilt) and the rig follows.
        car.step(dt, { throttle: 0, steer: 0, handbrake: true }, this.env.colliders, this.env.ground)
      }
      if (!this.entry.active) this.driving = null
    }

    // --- every other car --------------------------------------------------
    for (const car of this.list) {
      if (car === this.driving) continue
      car.step(dt, { throttle: 0, steer: 0, handbrake: true }, this.env.colliders, this.env.ground)
    }
    if (!this.entry.active) {
      this.candidate = this.nearest(char.position.x, char.position.z)
    } else {
      this.candidate = null
    }

    this.attachFootBoxes()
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
          const lx = C.standSpot.x, lz = C.standSpot.z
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
