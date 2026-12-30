import * as THREE from 'three'
import { CONFIG, seatStandSpot, driverSeatIndex } from '../config'
import type { Character } from '../character/Character'
import type { BoxCollider } from '../world/types'
import { obbContact } from '../world/obb'
import { Car } from './Car'
import { CarEntry } from './CarEntry'
import { createCarModel, type CarRig } from './CarModel'
import { dentCar } from './deform'
import { CarFx } from './CarFx'
import type { CarNet } from '../multiplayer/protocol'
import type { SurfaceFn } from './surface'

export interface CarsOptions {
  scene: THREE.Scene
  /** The live world collider list (mutated by the streamer, never replaced). */
  colliders: BoxCollider[]
  ground: (x: number, z: number, refY?: number) => number
  /** Surface under a point (asphalt / sand / dirt / grass / water). */
  surface: SurfaceFn
  /** A car took a crash: who was driving it (id, '' if empty) + the impact. */
  onCrash?: (driverId: string, impact: number) => void
  /** A car blew up at (x,y,z): the session kills everyone in range. */
  onExplode?: (x: number, y: number, z: number) => void
  /** A car just caught fire (small pop before the blaze). */
  onFire?: (x: number, y: number, z: number) => void
  /** Host: a body panel was dented — the session sends it to the clients. */
  onDent?: (car: number, d: { x: number; y: number; z: number; nx: number; nz: number; r: number; d: number }) => void
  /**
   * A driver was thrown out through the windscreen: who, the launch velocity
   * (m/s) and where the glass broke. The session hands the rig back to the
   * world and ragdolls it.
   */
  onEject?: (playerId: string, vx: number, vy: number, vz: number, x: number, y: number, z: number) => void
}

/** The driving input a step needs (a subset of InputState). */
export interface DriveKeys {
  moveX: number
  moveZ: number
  handbrake: boolean
  /** Analog quality: 1 = tapped, true = held (kept for future use). */
  run: boolean
}

/** A seating spot: which car (index into `list`) and which seat in it. */
export interface SeatRef {
  car: number
  seat: number
}

const C = CONFIG.car

/** Shortest signed angle from a to b (rad). */
function angleDelta(a: number, b: number) {
  let d = (b - a) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return d
}

/** What pressing Interact actually did (the HUD narrates it). */
export type InteractResult = 'none' | 'enter' | 'exit' | 'shove-ok' | 'shove-fail'

/** A door being animated (remote players get a simple open/close swing). */
interface DoorAnim {
  car: number
  door: number
  t: number
  dur: number
  from: number
  to: number
}

/** One client-side snapshot blend: everything animated on a remote car. */
interface NetBlend {
  fromX: number; fromY: number; fromZ: number; fromYaw: number
  fromRoll: number; fromPitch: number; fromSpeed: number
  fromSteer: number; fromBrake: number; fromSquash: number
  fromDoors: number[]; fromSusp: number[]
  fromSpin: number[]; fromSkid: number[]
  toX: number; toY: number; toZ: number; toYaw: number
  toRoll: number; toPitch: number; toSpeed: number
  toSteer: number; toBrake: number; toSquash: number
  toDoors: number[]; toSusp: number[]
  toSpin: number[]; toSkid: number[]
  airborne: boolean
  t: number; dur: number
}

const fitN = (a: readonly number[] | undefined, n: number): number[] => {
  const out = new Array<number>(n).fill(0)
  if (a) for (let i = 0; i < n && i < a.length; i++) out[i] = a[i]
  return out
}

/** CarHealth.stage order, so it can ride a snapshot as a number. */
const CAR_STAGES = ['ok', 'smoking', 'misfiring', 'burning', 'exploded'] as const

/**
 * Owns every vehicle in the world, who is sitting where, and the local
 * player's enter/exit choreography.
 *
 * Seats: every model has up to four (CONFIG.car.models[x].seats). Pressing
 * Interact near a car picks the FREE seat whose door is closest to you — so
 * you walk up to the driver's door and drive, or to a passenger door and ride.
 * The host owns the seats: a seated player is parented to the seat anchor of
 * the car, and (in a room) their driving input drives it for everyone.
 */
export class Cars {
  list: Car[] = []
  entry = new CarEntry()
  /** The car the local player is currently in (null = on foot). */
  driving: Car | null = null
  /** Which seat of that car the local player took. */
  seatIndex = 0
  /** Nearest free seat this frame (for the interaction prompt). */
  candidate: SeatRef | null = null
  loaded = false
  /**
   * Client mode: the host owns the cars, so this side only replays the
   * snapshot (no local physics, no getting in).
   */
  remote = false

  /** Player id per seat per car ('' = free). Host authoritative. */
  private occ: string[][] = []
  /** Remote players' driving inputs (host): playerId → drive. */
  private remoteDrive = new Map<string, { throttle: number; steer: number; handbrake: boolean }>()
  /** Pending door animations (remote enter / exit). */
  private doorAnims: DoorAnim[] = []
  /** Client: per-car interpolation window between host snapshots. */
  private netInterp: Array<NetBlend | null> = []

  /** Damage / explosion effects (smoke, fire, the fireball). */
  private fx: CarFx | null = null
  private burners: Array<ReturnType<CarFx['newBurner']>> = []
  private wasBurning: boolean[] = []
  private wasExploded: boolean[] = []
  /** A car that just blew up this step (the session clears it). */
  exploded: Car | null = null

  constructor(private env: CarsOptions) {}

  private ensureFx() {
    if (!this.fx) this.fx = new CarFx(this.env.scene)
    return this.fx
  }

  /** A burst of glass (windscreen) at a world point. */
  shatterAt(x: number, y: number, z: number, count = 30) {
    this.ensureFx().shatter(x, y, z, count)
  }

  /** Client: the host blew a car up — play the fireball here too. */
  netBoom(x: number, y: number, z: number) {
    this.ensureFx().explode(x, y, z, 1)
  }

  /** Client: the host dented a panel — apply the same dent locally. */
  netDent(carIndex: number, x: number, y: number, z: number, nx: number, nz: number, r: number, d: number) {
    const car = this.list[carIndex]
    if (car) dentCar(car.rig.deform, x, y, z, nx, 0, nz, r, d)
  }

  /**
   * Above CONFIG.car.eject.minKmh there is a high chance the driver goes
   * through the windscreen: the seat empties, the glass bursts and the driver
   * is launched forward faster than the car was going.
   */
  private tryEject(ci: number, car: Car, impact: number) {
    const E = CONFIG.car.eject
    if (impact * 3.6 < E.minKmh) return
    const def = car.rig.def
    const seat = driverSeatIndex(def)
    const id = this.occupant(ci, seat)
    if (!id) return
    if (Math.random() > E.chance) return
    this.occ[ci][seat] = ''
    const fwdX = Math.sin(car.yaw), fwdZ = Math.cos(car.yaw)
    const out = E.push + impact * E.pushPerSpeed
    // Only a light share of the car's own velocity: it is thrown forward
    // through the glass, not fired at the wall at the car's speed.
    const vx = car.p.vx * 0.1 + fwdX * out
    const vz = car.p.vz * 0.1 + fwdZ * out
    // The local player's choreography/seat state has to let go too.
    if (this.driving === car) {
      this.entry.cancel()
      this.driving = null
    }
    this.ensureFx().shatter(car.x + fwdX * 0.8, car.y + 0.85, car.z + fwdZ * 0.8, E.shards)
    this.env.onEject?.(id, vx, E.up, vz, car.x, car.y, car.z)
  }

  /**
   * Blow a car up: the fireball, the push on the neighbours, and the report
   * to the session (which kills everyone inside the blast radius).
   */
  private detonate(car: Car, ci: number) {
    const E = CONFIG.car.explosion
    const fx = this.ensureFx()
    car.p.vx *= 0.2; car.p.vz *= 0.2
    car.scorch() // soot the body so a wreck reads as a wreck
    fx.explode(car.x, car.y, car.z, 1)
    this.exploded = car
    this.env.onExplode?.(car.x, car.y, car.z)
    // Cars in range take structural damage and get thrown.
    for (let i = 0; i < this.list.length; i++) {
      if (i === ci) continue
      const other = this.list[i]
      const dx = other.x - car.x, dz = other.z - car.z
      const d = Math.hypot(dx, dz)
      if (d > E.carRadius) continue
      const k = 1 - d / E.carRadius
      const nx = d > 0.01 ? dx / d : 1, nz = d > 0.01 ? dz / d : 0
      other.p.applyImpulse(nx * E.push * other.mass * k, nz * E.push * other.mass * k, other.x, other.z)
      other.health.crash(90 * k, () => 1) // structural damage, no instant second boom
      // Chain reaction: the blast lights the cars around it on a short fuse,
      // so one explosion can walk down a row of parked cars.
      if (d <= E.chainRadius && !other.health.exploded) {
        other.health.ignite(E.chainFuse * (0.55 + 0.45 * (d / E.chainRadius)))
      }
    }
  }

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
    this.ensureOcc()
  }

  /** Make sure the occupancy table matches the car list. */
  private ensureOcc() {
    while (this.occ.length < this.list.length) {
      const car = this.list[this.occ.length]
      this.occ.push(new Array(car.rig.def.seats.length).fill(''))
    }
  }

  /** Occupant of a seat ('' = free). */
  occupant(ci: number, seat: number): string {
    this.ensureOcc()
    return this.occ[ci]?.[seat] ?? ''
  }

  /** Where a player is sitting, or null when on foot. */
  seatOf(playerId: string): (SeatRef & { carObj: Car }) | null {
    this.ensureOcc()
    for (let ci = 0; ci < this.list.length; ci++) {
      const row = this.occ[ci]
      if (!row) continue
      const si = row.indexOf(playerId)
      if (si >= 0) return { car: ci, seat: si, carObj: this.list[ci] }
    }
    return null
  }

  /**
   * Nearest FREE seat to a point: each seat is measured at its own door-side
   * standing spot, so walking up to the passenger door gives the passenger
   * seat, the driver's door gives the driver's, and a full front gives the
   * back. Returns null when nothing is in reach.
   */
  nearestSeat(x: number, z: number): (SeatRef & { dist: number }) | null {
    this.ensureOcc()
    let best: (SeatRef & { dist: number }) | null = null
    let bestD = C.enterRange
    for (let ci = 0; ci < this.list.length; ci++) {
      const car = this.list[ci]
      const def = car.rig.def
      const s = Math.sin(car.yaw), c = Math.cos(car.yaw)
      for (let si = 0; si < def.seats.length; si++) {
        if (this.occupant(ci, si)) continue
        const spot = seatStandSpot(def, si)
        const wx = car.x + spot.x * c + spot.z * s
        const wz = car.z - spot.x * s + spot.z * c
        const d = Math.hypot(x - wx, z - wz)
        if (d < bestD) { bestD = d; best = { car: ci, seat: si, dist: d } }
      }
    }
    return best
  }

  /** Interact pressed: get in the nearest free seat, or get out of ours. */
  tryInteract(char: Character, playerId = 'host'): InteractResult {
    if (this.remote) return 'none' // the host owns the cars in a room
    if (this.entry.driving && this.driving) {
      const ctx = {
        car: this.driving, char, scene: this.env.scene, ground: this.env.ground, seat: this.seatIndex,
      }
      // Moving fast? GTA-style bail: door flies open and the body is thrown
      // out ragdolling (CarEntry 'bailOut') instead of the calm step-out.
      const sp = Math.hypot(this.driving.p.vx, this.driving.p.vz)
      if (sp >= C.bailSpeed) this.entry.startBailExit(ctx)
      else this.entry.startExit(ctx)
      return 'exit'
    }
    if (this.entry.active) {
      // Pressing Interact mid get-in cancels the attempt (the watchdog in
      // CarEntry also catches unreachable spots / a car that drove off).
      if (this.entry.entering) this.entry.abortEnter()
      return 'none'
    }
    const hit = this.nearestSeat(char.position.x, char.position.z)
    if (!hit) return 'none'
    const car = this.list[hit.car]
    if (car.flipped || car.rightingUp) {
      // On its roof: you cannot get in — you shove it. A shove is a TRY.
      return car.tryRightUp() ? 'shove-ok' : 'shove-fail'
    }
    this.driving = car
    this.seatIndex = hit.seat
    this.occ[hit.car][hit.seat] = playerId
    this.entry.startEnter({
      car, char, scene: this.env.scene, ground: this.env.ground, seat: hit.seat,
    })
    return 'enter'
  }

  /**
   * Host side: a remote player asked to get in / out. No choreography for
   * them — they are snapped into the seat and the door is swung open and shut
   * so everyone sees it happen.
   */
  remoteInteract(playerId: string, char: Character) {
    const seated = this.seatOf(playerId)
    if (seated) {
      const ci = seated.car
      const car = seated.carObj
      this.occ[ci][seated.seat] = ''
      const def = car.rig.def
      const sd = def.seats[seated.seat] ?? def.seats[0]
      const spot = seatStandSpot(def, seated.seat)
      const s = Math.sin(car.yaw), c = Math.cos(car.yaw)
      const wx = car.x + spot.x * c + spot.z * s
      const wz = car.z - spot.x * s + spot.z * c
      this.env.scene.add(char.group)
      char.group.position.set(wx, this.env.ground(wx, wz, car.y), wz)
      char.group.rotation.set(0, car.yaw + Math.atan2(sd.x - spot.x, sd.z - spot.z), 0)
      char.yaw = char.group.rotation.y
      char.velocity.set(0, 0, 0)
      char.scripted = false
      char.clearSeatPose()
      // Fast bail for remote riders too: thrown out ragdolling with the car.
      const bsp = Math.hypot(car.p.vx, car.p.vz)
      if (bsp >= C.bailSpeed) {
        const side = sd.x >= 0 ? 1 : -1
        const outSpeed = C.bailPush + bsp * C.bailPushSpeed
        char.goRagdoll(car.p.vx * C.bailKeep + side * c * outSpeed, car.p.vz * C.bailKeep - side * s * outSpeed, C.bailUp)
      }
      this.swingDoor(ci, sd.door, 1, 0, 0.45)
      // engine off if the driver left
      if (driverSeatIndex(def) === seated.seat) car.engineOn = false
      return
    }
    const hit = this.nearestSeat(char.position.x, char.position.z)
    if (!hit) return
    const car = this.list[hit.car]
    if (car.flipped || car.rightingUp) return
    const def = car.rig.def
    const sd = def.seats[hit.seat] ?? def.seats[0]
    this.occ[hit.car][hit.seat] = playerId
    car.seatAnchor(hit.seat).add(char.group)
    char.group.position.set(0, 0, 0)
    char.group.rotation.set(0, 0, 0)
    char.velocity.set(0, 0, 0)
    char.scripted = true
    char.clearSeatPose()
    if (sd.driver) car.engineOn = true
    // door: closed → open → closed over a beat
    this.swingDoor(hit.car, sd.door, 0, 1, 0.3)
    this.swingDoor(hit.car, sd.door, 1, 0, 0.45, 0.6)
  }

  /** The remote player's driving input (host). */
  setRemoteDrive(playerId: string, d: { throttle: number; steer: number; handbrake: boolean } | null) {
    if (d) this.remoteDrive.set(playerId, d)
    else this.remoteDrive.delete(playerId)
  }

  /** Queue a door swing (door index 0..3; null = seat has no door). */
  private swingDoor(ci: number, door: number | null, from: number, to: number, dur: number, delay = 0) {
    if (door === null) return
    this.doorAnims = this.doorAnims.filter((a) => !(a.car === ci && a.door === door))
    this.doorAnims.push({ car: ci, door, t: -delay, dur, from, to })
  }

  /** Host → clients: every car's authoritative state for a snapshot. */
  netState(): CarNet[] {
    this.ensureOcc()
    return this.list.map((car, id) => ({
      id,
      x: car.x, y: car.y, z: car.z, yaw: car.yaw,
      speed: car.speed, steer: car.steerAngle,
      doors: car.doorsOpen.slice(),
      engine: car.engineOn,
      brake: car.brakeLamps, head: car.headlights, roll: car.rollAngle,
      pitch: car.pitchAngle, gear: car.gear, rpm: car.rpm,
      spin: car.wheelSpinRates,
      susp: car.suspensionTravel.slice(),
      skid: car.wheelSkid,
      squash: car.squash,
      airborne: car.airborne,
      seats: (this.occ[id] ?? []).slice(),
      // Crash state: the client needs it to show the wounds (smoke, fire,
      // soot, a dead engine) — the host owns every crash.
      dmg: car.health.damage,
      stage: CAR_STAGES.indexOf(car.health.stage),
      engFail: car.health.engineFailed,
      soot: car.health.exploded,
    }))
  }

  /** Client: adopt the host's car states; everything animates in step(). */
  applyNet(states: readonly CarNet[]) {
    while (this.netInterp.length < this.list.length) this.netInterp.push(null)
    const dur = 1 / Math.max(1, CONFIG.network.snapshotRate)
    for (const s of states) {
      const car = this.list[s.id]
      if (!car) continue
      const nDoors = car.rig.def.doors.length
      const doors = fitN(s.doors, nDoors)
      const susp = fitN(s.susp, 4)
      const spin = fitN(s.spin, 4)
      const skid = fitN(s.skid, 4)
      const squash = s.squash ?? 0
      const airborne = s.airborne === true
      // Crash state from the host (smoke, fire, dead engine, a scorched
      // wreck). Applied before the pose so the effects follow the body.
      if (s.dmg !== undefined || s.stage !== undefined) {
        const stage = CAR_STAGES[Math.max(0, Math.min(CAR_STAGES.length - 1, s.stage ?? 0))]
        car.health.applyNet(s.dmg ?? 0, stage, s.engFail === true, s.soot === true)
        if (s.soot) car.scorch()
      }
      car.engineOn = s.engine
      car.headlights = THREE.MathUtils.clamp(s.head, 0, 1)
      car.setDrive(s.gear, s.rpm, car.steerAngle) // gear/rpm: HUD/audio
      // Seat occupancy (ids) so clients know who rides where.
      if (!this.occ[s.id]) this.occ[s.id] = new Array(car.rig.def.seats.length).fill('')
      for (let i = 0; i < this.occ[s.id].length; i++) this.occ[s.id][i] = s.seats[i] ?? ''
      const cur = this.netInterp[s.id]
      if (!cur || Math.hypot(s.x - car.x, s.z - car.z) > 12) {
        // First snapshot / respawn / host teleport: snap all visual state.
        car.setNetState(s.x, s.y, s.z, s.yaw, s.speed)
        car.setRoll(s.roll, s.pitch)
        car.setDrive(s.gear, s.rpm, s.steer)
        car.setLampLevels(s.brake, s.head)
        car.setNetDoors(doors)
        car.setNetSusp(susp)
        car.setNetSquash(squash)
        car.setNetEffects(spin, skid, airborne)
        car.syncRig()
        this.netInterp[s.id] = {
          fromX: s.x, fromY: s.y, fromZ: s.z, fromYaw: s.yaw,
          fromRoll: s.roll, fromPitch: s.pitch, fromSpeed: s.speed,
          fromSteer: s.steer, fromBrake: s.brake, fromSquash: squash,
          fromDoors: doors.slice(), fromSusp: susp.slice(),
          fromSpin: spin.slice(), fromSkid: skid.slice(),
          toX: s.x, toY: s.y, toZ: s.z, toYaw: s.yaw,
          toRoll: s.roll, toPitch: s.pitch, toSpeed: s.speed,
          toSteer: s.steer, toBrake: s.brake, toSquash: squash,
          toDoors: doors.slice(), toSusp: susp.slice(),
          toSpin: spin.slice(), toSkid: skid.slice(),
          airborne,
          t: dur, dur,
        }
        continue
      }
      // Blend from the currently displayed state to the new snapshot state.
      this.netInterp[s.id] = {
        fromX: car.x, fromY: car.y, fromZ: car.z, fromYaw: car.yaw,
        fromRoll: car.rollAngle, fromPitch: car.pitchAngle, fromSpeed: car.speed,
        fromSteer: car.steerAngle, fromBrake: car.brakeLamps, fromSquash: car.squash,
        fromDoors: car.doorsOpen.slice(), fromSusp: car.suspensionTravel.slice(),
        fromSpin: car.wheelSpinRates, fromSkid: car.wheelSkid,
        toX: s.x, toY: s.y, toZ: s.z, toYaw: s.yaw,
        toRoll: s.roll, toPitch: s.pitch, toSpeed: s.speed,
        toSteer: s.steer, toBrake: s.brake, toSquash: squash,
        toDoors: doors, toSusp: susp,
        toSpin: spin, toSkid: skid,
        airborne,
        t: 0, dur,
      }
    }
  }

  /** Client: ease every animated car part through the snapshot window. */
  private advanceNet(dt: number) {
    for (let i = 0; i < this.list.length; i++) {
      const car = this.list[i]
      const e = this.netInterp[i]
      if (e && e.t < e.dur) {
        e.t = Math.min(e.dur, e.t + dt)
        const u = e.dur > 0 ? e.t / e.dur : 1
        const lerp = (a: number, b: number) => a + (b - a) * u
        const lerpArr = (a: readonly number[], b: readonly number[], n: number) => {
          const out = new Array<number>(n)
          for (let j = 0; j < n; j++) out[j] = lerp(a[j] ?? 0, b[j] ?? 0)
          return out
        }
        const yaw = e.fromYaw + angleDelta(e.fromYaw, e.toYaw) * u
        car.setNetState(
          lerp(e.fromX, e.toX), lerp(e.fromY, e.toY), lerp(e.fromZ, e.toZ),
          yaw, lerp(e.fromSpeed, e.toSpeed),
        )
        car.setRoll(lerp(e.fromRoll, e.toRoll), lerp(e.fromPitch, e.toPitch))
        car.setDrive(car.gear, car.rpm, lerp(e.fromSteer, e.toSteer))
        car.setLampLevels(lerp(e.fromBrake, e.toBrake), car.headlights)
        car.setNetSquash(lerp(e.fromSquash, e.toSquash))
        car.setNetDoors(lerpArr(e.fromDoors, e.toDoors, e.toDoors.length))
        car.setNetSusp(lerpArr(e.fromSusp, e.toSusp, 4))
        car.setNetEffects(
          lerpArr(e.fromSpin, e.toSpin, 4),
          lerpArr(e.fromSkid, e.toSkid, 4),
          e.airborne,
        )
      }
      // Tyres keep rolling between snapshots; contact patches feed marks/audio.
      car.advanceNetWheels(dt)
      car.updateNetContacts(this.env.ground, this.env.surface)
      car.syncRig()
    }
  }

  /**
   * Advance every car. The local player's entry runs its choreography; the
   * driver's input (ours, or a remote player's on the host) steers the car.
   */
  step(dt: number, char: Character, keys: DriveKeys, localId = 'host') {
    this.ensureOcc()
    if (this.remote) {
      // Client: replay the host's cars smoothly and keep them solid to
      // walkers. The prompt must still work so a client can ask the host
      // for a seat (the host owns the actual seating).
      this.advanceNet(dt)
      // Smoke and flames follow the host's damage state, so a burning wreck
      // looks the same on every screen.
      const rfx = this.ensureFx()
      while (this.burners.length < this.list.length) this.burners.push(rfx.newBurner())
      for (let ci = 0; ci < this.list.length; ci++) {
        const car = this.list[ci]
        const h = car.health
        if (h.smokeLevel > 0 || h.fireLevel > 0) {
          rfx.updateCar(dt, car.x, car.y + CONFIG.car.deform.hitHeight + 0.12, car.z,
            h.smokeLevel, h.fireLevel, this.burners[ci])
        }
      }
      rfx.update(dt)
      if (char && char.group.parent === this.env.scene) {
        this.candidate = this.nearestSeat(char.position.x, char.position.z)
      } else {
        this.candidate = null
      }
      this.attachFootBoxes()
      return
    }
    // Every car's own foot boxes are handled by the car-vs-car solver, so the
    // world collider pass ignores all of them (no double collisions).
    const ignore = this.allFootBoxes()
    const surf = this.env.surface
    const env = this.env

    // --- the local player's choreography -----------------------------------
    if (this.entry.active && this.driving) {
      this.entry.update(dt, { steer: this.driving.steerAngle })
    }
    if (this.entry.finished) {
      // A sequence ended this frame (exit done, watchdog/interact abort, or
      // bail-out throw): free the seat unless we ended seated (ready).
      this.entry.finished = false
      if (!this.entry.seated && this.driving) {
        const ci = this.list.indexOf(this.driving)
        if (ci >= 0 && this.occ[ci]?.[this.seatIndex] === localId) this.occ[ci][this.seatIndex] = ''
        this.driving = null
      }
    }

    // --- every car: pick its driver and step the physics --------------------
    for (let ci = 0; ci < this.list.length; ci++) {
      const car = this.list[ci]
      const def = car.rig.def
      const drvSeat = driverSeatIndex(def)
      const driverId = this.occupant(ci, drvSeat)
      let inp = { throttle: 0, steer: 0, handbrake: true }
      const localDriving = this.driving === car && this.entry.driving && this.seatIndex === drvSeat
      if (localDriving && car.engineOn) {
        inp = { throttle: -keys.moveZ, steer: keys.moveX, handbrake: keys.handbrake }
      } else if (driverId && driverId !== localId) {
        const d = this.remoteDrive.get(driverId)
        if (d && car.engineOn) inp = d
      }
      car.step(dt, inp, env.colliders, env.ground, surf, ignore)
    }

    // --- door swings for remote players ------------------------------------
    if (this.doorAnims.length) {
      for (const a of this.doorAnims) {
        a.t += dt
        if (a.t < 0) continue
        const u = Math.min(1, a.t / a.dur)
        const e = u * u * (3 - 2 * u)
        this.list[a.car]?.setDoor(a.door, a.from + (a.to - a.from) * e)
      }
      this.doorAnims = this.doorAnims.filter((a) => a.t < a.dur)
    }

    // --- car vs car -------------------------------------------------------
    this.resolveCarCar(dt)

    // --- crashes hurt the driver (walls above, cars in resolveCarPair) -----
    for (let ci = 0; ci < this.list.length; ci++) {
      const car = this.list[ci]
      if (!car.crash) continue
      // A fast enough hit can throw the driver out through the windscreen.
      this.tryEject(ci, car, car.crash.impact)
      if (env.onCrash) {
        const id = this.occupant(ci, driverSeatIndex(car.rig.def))
        if (id) env.onCrash(id, car.crash.impact)
      }
    }
    // Dents this step: the host sends each one to the clients so their panels
    // crumple where ours did.
    if (env.onDent) {
      for (let ci = 0; ci < this.list.length; ci++) {
        const car = this.list[ci]
        if (!car.lastDent) continue
        env.onDent(ci, car.lastDent)
        car.lastDent = null
      }
    }

    // --- damage effects + burning cars blowing up -------------------------
    this.exploded = null
    const fx = this.ensureFx()
    while (this.burners.length < this.list.length) this.burners.push(fx.newBurner())
    while (this.wasBurning.length < this.list.length) this.wasBurning.push(false)
    while (this.wasExploded.length < this.list.length) this.wasExploded.push(false)
    for (let ci = 0; ci < this.list.length; ci++) {
      const car = this.list[ci]
      const h = car.health
      fx.updateCar(dt, car.x, car.y + CONFIG.car.deform.hitHeight + 0.12, car.z,
        h.smokeLevel, h.fireLevel, this.burners[ci])
      if (h.burning && !this.wasBurning[ci]) this.env.onFire?.(car.x, car.y + 0.6, car.z)
      this.wasBurning[ci] = h.burning
      h.tick(dt) // burns the fuse down
      // Blow it up the first frame it is gone — whether the fuse ran out or the
      // hit itself killed it. Reached by every car, so the blast that ignites a
      // neighbour chains into HIS explosion too.
      if (h.exploded && !this.wasExploded[ci]) {
        this.wasExploded[ci] = true
        this.detonate(car, ci)
      }
    }
    fx.update(dt)

    // --- pedestrians get out of the way (or get knocked) ------------------
    if (char) this.knockCharacter(char)

    if (!this.entry.active && !this.driving) {
      this.candidate = this.nearestSeat(char.position.x, char.position.z)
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
        // Quick reject: bounding circles (the diagonal, not the length —
        // perpendicular cars can touch corner-to-corner closer than L/2).
        const oa = a.p.obb, ob = b.p.obb
        const dx0 = oa.cx - ob.cx, dz0 = oa.cz - ob.cz
        const ra = Math.hypot(a.p.bodyWidth, a.p.bodyLength) * 0.5
        const rb = Math.hypot(b.p.bodyWidth, b.p.bodyLength) * 0.5
        const reach = ra + rb + 0.1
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
      // `sp` is the CAR's speed — that, not the scaled knock impulse, is what
      // the victim's health is charged for.
      char.knock(outX * push + car.p.vx * 0.55, outZ * push + car.p.vz * 0.55,
        Math.min(1, sp / 14), sp)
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
          const spot = seatStandSpot(car.rig.def, this.seatIndex)
          const wx = car.x + spot.x * c + spot.z * s
          const wz = car.z - spot.x * s + spot.z * c
          char.group.position.set(wx, this.env.ground(wx, wz, car.y), wz)
        }
      }
      char.yaw = car ? car.yaw : char.yaw
      char.clearSeatPose()
    }
    if (car) {
      const ci = this.list.indexOf(car)
      if (ci >= 0 && this.occ[ci]) this.occ[ci][this.seatIndex] = ''
      for (let i = 0; i < car.doorsOpen.length; i++) car.setDoor(i, 0)
    }
    this.entry.cancel()
    this.driving = null
  }

  /** Speed readout for the HUD (0 on foot). */
  get speedKmh(): number {
    return this.driving && this.entry.driving ? Math.abs(this.driving.speed) * 3.6 : 0
  }
  /** True only while the local player is the one DRIVING (not a passenger). */
  get isDriving(): boolean { return !!this.driving && this.entry.driving }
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
    for (const car of this.list) {
      scene.remove(car.rig.root)
      // The dented body panels own a private copy of the geometry (see
      // deform.ts) — the shared template buffers are freed elsewhere.
      for (const p of car.rig.deform ?? []) p.mesh.geometry.dispose()
    }
    this.list.length = 0
    this.driving = null
    this.entry.cancel()
    this.occ = []
    this.remoteDrive.clear()
    this.doorAnims = []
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
  const res = obbContact(a.p.obb, b.p.obb)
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
  // Dent both shells at the contact (a car-on-car crash crumples both) and
  // let each car's health model judge the hit by speed.
  const D = CONFIG.car.deform
  if (impact > D.minImpact) {
    const kmh = impact * 3.6
    const ya = a.p.y + D.hitHeight, yb = b.p.y + D.hitHeight
    for (const [car, dir, y] of [[a, 1, ya], [b, -1, yb]] as const) {
      const out = car.health.crash(kmh)
      const scale = out.band === 'severe' ? D.severeScale : out.band === 'heavy' ? D.heavyScale
        : out.band === 'medium' ? D.mediumScale : 1
      const depth = Math.min(D.maxDepth * scale, (impact - D.minImpact) * D.depthPerImpact * scale)
      dentCar(car.rig.deform, px, y, pz, nx * dir, 0, nz * dir, D.radius, depth)
      car.lastDent = { x: px, y, z: pz, nx: nx * dir, nz: nz * dir, r: D.radius, d: depth }
    }
    a.crash = { impact, x: px, y: ya, z: pz, nx, nz }
    b.crash = { impact, x: px, y: yb, z: pz, nx: -nx, nz: -nz }
  }
  // Water drags both cars to a stop when the wreck ends up in the river.
  if (a.surface === 'water' || b.surface === 'water') {
    a.p.vx *= 0.9; a.p.vz *= 0.9
    b.p.vx *= 0.9; b.p.vz *= 0.9
  }
  return jImp
}


