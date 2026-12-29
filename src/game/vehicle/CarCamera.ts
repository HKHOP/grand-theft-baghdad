import * as THREE from 'three'
import { CONFIG } from '../config'
import { rayBoxHit } from '../camera/ThirdPersonCamera'
import type { BoxCollider } from '../world/types'
import type { Car } from './Car'

const C = CONFIG.car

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
export class CarCamera {
  /** Look offset from the car's heading (rad) — user controlled. */
  yawOffset = 0
  pitch = C.camPitch
  distance = C.camDistance
  private pos = new THREE.Vector3()
  private look = new THREE.Vector3()
  /** Absolute look yaw (world) — the last thing the chase view looked along. */
  yaw = 0
  private snapped = false

  applyDrag(dx: number, dy: number) {
    this.yawOffset -= dx * 0.005
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * 0.005, -0.5, 1.1)
  }

  applyZoom(steps: number) {
    this.distance = THREE.MathUtils.clamp(this.distance + steps * 1.1, 4.2, 14)
  }

  reset() {
    this.yawOffset = 0
    this.pitch = C.camPitch
    this.distance = C.camDistance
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
    const targetYaw = car.yaw + this.yawOffset
    let d = targetYaw - this.yaw
    while (d > Math.PI) d -= Math.PI * 2
    while (d < -Math.PI) d += Math.PI * 2
    this.yaw += d * (this.snapped ? 1 : 1 - Math.exp(-9 * dt))
    if (this.snapped) { this.yaw = targetYaw; this.snapped = false }

    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch)
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
    const eyeX = car.x, eyeY = car.y + C.camEye, eyeZ = car.z

    let boom = this.distance
    // Pull the boom in when a building gets between the lens and the car.
    const bx = eyeX - fx * cp * boom
    const by = eyeY + sp * boom
    const bz = eyeZ - fz * cp * boom
    const dx = bx - eyeX, dy = by - eyeY, dz = bz - eyeZ
    const len = Math.hypot(dx, dy, dz)
    if (len > 1e-5 && colliders.length) {
      const nx = dx / len, ny = dy / len, nz = dz / len
      let hit = Infinity
      for (const b of colliders) {
        if (ignore.has(b)) continue
        const t = rayBoxHit(eyeX, eyeY, eyeZ, nx, ny, nz, len, b)
        if (t < hit) hit = t
      }
      if (hit < len) boom = Math.max(1.2, hit - 0.25)
    }
    const camX = eyeX - fx * cp * boom
    const camZ = eyeZ - fz * cp * boom
    const camY = Math.max(0.5, eyeY + sp * boom)

    if (this.pos.lengthSq() === 0) this.snapTo(camX, camY, camZ, eyeX, eyeY, eyeZ)
    const k = 1 - Math.exp(-14 * dt)
    this.pos.x += (camX - this.pos.x) * k
    this.pos.y += (camY - this.pos.y) * k
    this.pos.z += (camZ - this.pos.z) * k
    const kl = 1 - Math.exp(-18 * dt)
    this.look.x += (eyeX - this.look.x) * kl
    this.look.y += (eyeY - this.look.y) * kl
    this.look.z += (eyeZ - this.look.z) * kl

    camera.position.copy(this.pos)
    camera.lookAt(this.look)
  }

  /** Hard-cut to the chase pose (used when the player first gets in). */
  snap(car: Car) {
    this.yaw = car.yaw + this.yawOffset
    this.yawOffset = 0
    this.pitch = C.camPitch
    this.distance = C.camDistance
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
