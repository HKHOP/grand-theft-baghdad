import * as THREE from 'three'
import { CONFIG, CAR_SCALE } from '../config'
import { rayBoxHit, SmoothFollow } from '../camera/ThirdPersonCamera'
import { colliderExitXZ, colliderInside3D } from '../world/obb'
import type { BoxCollider } from '../world/types'
import type { Car } from './Car'

const C = CONFIG.car
/** Hard floor for the boom when geometry truly forces it in (safety clamp). */
const CAM_MIN_BOOM = 0.3 * CAR_SCALE
/** Soft floor for ordinary pull-ins: collapsing to a few cm behind the car
 *  made the view whip around whenever a roadside box grazed the ray. */
const CAM_SOFT_MIN_BOOM = 1.8 * CAR_SCALE
/** Two-pole follow rate (1/s) for the chase point — hides the 60 Hz staircase. */
const CAM_FOLLOW = 34

/**
 * Chase camera for a driven car. Same drag-to-look contract as the on-foot
 * camera, but the boom trails the car's heading: the player's look offset
 * eases back to "behind the car" as soon as it is rolling, so driving never
 * fights the mouse/touch stick.
 *
 * Collision uses the world collider list and skips the driven car's own
 * boxes — the look target is INSIDE them, and a ray starting inside a box
 * would collapse the boom to nothing.
 */
/** How far the lens stays above the ground / road (m, world scale). */
const GROUND_CLEAR = 0.35

export class CarCamera {
  /** Look offset from the car's heading (rad) — user controlled. */
  yawOffset = 0
  pitch = C.camPitch
  distance = C.camDistance
  /**
   * Terrain/road sampler `(x, z, refY) => height`. With it the lens is kept
   * above the ground, so dragging the camera down (or driving over a crest)
   * cannot push it under the terrain. `refY` is the car's height, which is
   * what makes a bridge deck count as the floor when driving on one.
   */
  private groundAt: ((x: number, z: number, refY: number) => number) | null
  private pos = new THREE.Vector3()
  private look = new THREE.Vector3()
  /** Eased follow point: the car advances in fixed sim steps, so tracking the
   *  raw position stairs on the lens. Two-pole follow = glued on, no judder. */
  private eye = new THREE.Vector3()
  private ex = new SmoothFollow()
  private ey = new SmoothFollow()
  private ez = new SmoothFollow()
  private hasEye = false

  constructor(groundAt: ((x: number, z: number, refY: number) => number) | null = null) {
    this.groundAt = groundAt
  }
  /** Eased boom length (m): pulled in fast (rate-limited), released smoothly. */
  private boom = C.camDistance
  /** Recent raw boom goals for the median filter (CONFIG.camera.boomFilterFrames). */
  private goalHist: number[] = []
  /** Absolute look yaw (world) — the last thing the chase view looked along. */
  yaw = 0
  private snapped = false

  applyDrag(dx: number, dy: number) {
    this.yawOffset -= dx * 0.005
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * 0.005, -0.5, 1.1)
  }

  applyZoom(steps: number) {
    this.distance = THREE.MathUtils.clamp(this.distance + steps * 1.1 * CAR_SCALE, 4.2 * CAR_SCALE, 14 * CAR_SCALE)
  }

  reset() {
    this.yawOffset = 0
    this.pitch = C.camPitch
    this.distance = C.camDistance
    this.boom = C.camDistance
    this.goalHist.length = 0
    this.snapped = false
  }

  update(
    camera: THREE.PerspectiveCamera,
    car: Car,
    dt: number,
    colliders: readonly BoxCollider[],
    ignore: ReadonlySet<BoxCollider>,
  ) {
    // Ease the look offset back behind the car once it is actually rolling.
    const rolling = Math.min(1, Math.abs(car.speed) / 6)
    if (rolling > 0.01) {
      this.yawOffset *= Math.exp(-2.4 * rolling * dt)
      // ...and a little pitch recovery too, so the horizon returns.
      this.pitch += (C.camPitch - this.pitch) * (1 - Math.exp(-0.7 * rolling * dt))
    }
    const hardSnap = this.snapped
    this.snapped = false
    const targetYaw = car.yaw + this.yawOffset
    let d = targetYaw - this.yaw
    while (d > Math.PI) d -= Math.PI * 2
    while (d < -Math.PI) d += Math.PI * 2
    this.yaw += d * (hardSnap ? 1 : 1 - Math.exp(-9 * dt))
    if (hardSnap) this.yaw = targetYaw

    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch)
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
    if (hardSnap || !this.hasEye) {
      this.hasEye = true
      this.eye.set(car.x, car.y + C.camEye, car.z)
      this.ex.reset(car.x); this.ey.reset(car.y + C.camEye); this.ez.reset(car.z)
    } else {
      this.eye.set(
        this.ex.step(car.x, CAM_FOLLOW, dt),
        this.ey.step(car.y + C.camEye, CAM_FOLLOW, dt),
        this.ez.step(car.z, CAM_FOLLOW, dt),
      )
    }
    const eyeX = this.eye.x, eyeY = this.eye.y, eyeZ = this.eye.z

    // Boom ray: from the car's eye straight back to where the lens wants to
    // be. Shorten on contact; pull in HARD (never inside a wall) and release
    // smoothly, so brushing a wall corner doesn't make the view judder.
    const dirX = -fx * cp, dirY = sp, dirZ = -fz * cp
    let boomGoal = this.distance
    const hits: Array<[number, BoxCollider]> = []
    if (colliders.length) {
      let hit = Infinity
      for (const b of colliders) {
        if (ignore.has(b)) continue
        const t = rayBoxHit(eyeX, eyeY, eyeZ, dirX, dirY, dirZ, boomGoal, b)
        if (t < hit) hit = t
        if (t < this.distance) hits.push([t, b])
      }
      if (hit < boomGoal) boomGoal = Math.max(CAM_SOFT_MIN_BOOM, hit - 0.25 * CAR_SCALE)
    }
    // Median-filter the goal + rate-limit the pull-in: roadside boxes graze
    // the ray for a frame or two at speed, and instant pull-in to every
    // graze pumped the camera back and forth. The safety clamp below still
    // snaps the boom out whenever the lens would actually be inside a box.
    this.goalHist.push(boomGoal)
    const histN = Math.max(1, Math.min(5, Math.floor(CONFIG.camera.boomFilterFrames) || 1))
    while (this.goalHist.length > histN) this.goalHist.shift()
    let goal = boomGoal
    if (this.goalHist.length >= histN && histN >= 3) {
      const sorted = [...this.goalHist].sort((a, b) => a - b)
      goal = sorted[Math.floor(sorted.length / 2)]
    }
    if (hardSnap) this.boom = goal
    else if (boomGoal < this.boom) this.boom = Math.max(boomGoal, this.boom - CONFIG.camera.boomPullInSpeed * dt)
    else this.boom = Math.min(goal, this.boom + CONFIG.camera.boomRelease * dt)

    let camX = eyeX + dirX * this.boom
    let camZ = eyeZ + dirZ * this.boom
    let camY = eyeY + dirY * this.boom
    // Safety slide-out (see ThirdPersonCamera): centimetre push through the
    // nearest face for grazes; boom snap only when genuinely buried.
    for (const [hitT, b] of hits) {
      if (colliderInside3D(b, camX, camY, camZ)) {
        const ex = colliderExitXZ(b, camX, camZ, 0.02)
        if (ex.depth > 0.6) {
          this.boom = Math.max(CAM_MIN_BOOM, hitT - 0.25 * CAR_SCALE)
          camX = eyeX + dirX * this.boom
          camZ = eyeZ + dirZ * this.boom
          camY = eyeY + dirY * this.boom
        } else {
          camX = ex.x
          camZ = ex.z
        }
        break
      }
    }

    // Ground collision: the lens never goes under the terrain or the road it
    // is driving on. When the boom bottoms out while looking up, the clamped
    // shortfall turns into aim elevation instead of being thrown away, so the
    // view still reaches the requested pitch from a low camera.
    let aimY = eyeY
    const floor = Math.max(
      CONFIG.world.seaLevel + GROUND_CLEAR,
      this.groundAt ? this.groundAt(camX, camZ, car.y) + GROUND_CLEAR : 0.5 * CAR_SCALE,
    )
    if (camY < floor) {
      aimY += floor - camY
      camY = floor
    }

    if (this.pos.lengthSq() === 0) this.snapTo(camX, camY, camZ, eyeX, eyeY, eyeZ)
    this.pos.set(camX, camY, camZ)
    const kl = 1 - Math.exp(-18 * dt)
    this.look.x += (eyeX - this.look.x) * kl
    this.look.y += (aimY - this.look.y) * kl
    this.look.z += (eyeZ - this.look.z) * kl

    camera.position.copy(this.pos)
    // Explosion shake (same idea as the on-foot camera).
    if (this.shake > 0.001) {
      const s = this.shake
      const t = performance.now() * 0.001
      camera.position.x += Math.sin(t * 71.3) * 0.2 * s
      camera.position.y += Math.sin(t * 93.7) * 0.16 * s
      camera.position.z += Math.sin(t * 84.1) * 0.2 * s
      this.shake = Math.max(0, s - 2.6 * dt)
    }
    camera.lookAt(this.look)
  }

  private shake = 0

  /** Add camera shake (an explosion nearby). */
  addShake(amount: number) {
    if (amount <= 0) return
    this.shake = Math.min(2.5, this.shake + amount)
  }

  /** Current (eased) boom length in metres — exposed for the camera tests. */
  get boomLength() { return this.boom }

  /** Hard-cut to the chase pose (used when the player first gets in). */
  snap(car: Car) {
    this.yaw = car.yaw + this.yawOffset
    this.yawOffset = 0
    this.pitch = C.camPitch
    this.distance = C.camDistance
    this.boom = C.camDistance
    this.hasEye = false
    this.snapped = true
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch)
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
    this.snapTo(
      car.x - fx * cp * this.distance, car.y + C.camEye + sp * this.distance, car.z - fz * cp * this.distance,
      car.x, car.y + C.camEye, car.z,
    )
  }

  private snapTo(x: number, y: number, z: number, lx: number, ly: number, lz: number) {
    this.pos.set(x, y, z)
    this.look.set(lx, ly, lz)
  }
}
