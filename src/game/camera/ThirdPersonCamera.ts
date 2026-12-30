import * as THREE from 'three'
import { CONFIG } from '../config'
import type { BoxCollider } from '../world/types'

const _tmpLook = new THREE.Vector3()

/** Camera-relative wish direction for ANY yaw (local player or a remote
 *  player's input replayed on the host). Input convention: moveZ = -1 forward. */
export function cameraRelativeWish(moveX: number, moveZ: number, yaw: number, out: THREE.Vector3) {
  const sin = Math.sin(yaw)
  const cos = Math.cos(yaw)
  out.set(-moveZ * sin - moveX * cos, 0, -moveZ * cos + moveX * sin)
  if (out.lengthSq() > 1) out.normalize()
  return out
}

/** Nearest ray/AABB hit distance within [0, maxT], or Infinity if clear.
 *  Colliders are ground-based boxes: x/z footprint, 0..height. */
export function rayBoxHit(
  ox: number, oy: number, oz: number,
  dx: number, dy: number, dz: number,
  maxT: number,
  b: BoxCollider,
): number {
  const eps = 0.02 // small margin so the near plane never grazes a face
  const base = b.base ?? 0
  const minX = b.minX - eps, maxX = b.maxX + eps
  const minY = base - eps, maxY = b.height + eps
  const minZ = b.minZ - eps, maxZ = b.maxZ + eps
  let tmin = 0
  let tmax = maxT
  const slab = (o: number, d: number, lo: number, hi: number): boolean => {
    if (Math.abs(d) < 1e-9) return o >= lo && o <= hi
    let t1 = (lo - o) / d
    let t2 = (hi - o) / d
    if (t1 > t2) { const t = t1; t1 = t2; t2 = t }
    if (t1 > tmin) tmin = t1
    if (t2 < tmax) tmax = t2
    return tmin <= tmax
  }
  if (!slab(ox, dx, minX, maxX)) return Infinity
  if (!slab(oy, dy, minY, maxY)) return Infinity
  if (!slab(oz, dz, minZ, maxZ)) return Infinity
  return tmin
}

/**
 * GTA-style third-person shoulder camera.
 *
 * The boom sits behind and to the RIGHT of the character, and the look
 * target is shifted right by the same amount — so the camera still looks
 * straight along its yaw, but the character reads off-centre on the LEFT
 * of the frame (like GTA V on foot) instead of dead centre. The shift is
 * a fraction of the half-frame width, so the composition holds across
 * aspect ratios and zoom levels. The boom also pulls in when a collider
 * (wall, block, platform) gets between the camera and the character.
 */
export class ThirdPersonCamera {
  yaw = Math.PI // behind the player at spawn, looking +Z→-Z route
  pitch = CONFIG.camera.pitch
  distance = CONFIG.camera.distance
  private colliders: readonly BoxCollider[]
  private groundAt: ((x: number, z: number) => number) | null
  /** Eased boom length (m) — pulled in instantly, released smoothly. */
  private boom = CONFIG.camera.distance
  /** Eased lateral shoulder offset (m). */
  private shoulder = 0
  private pos = new THREE.Vector3()
  private look = new THREE.Vector3()

  constructor(
    colliders: readonly BoxCollider[] = [],
    /** Optional terrain height sampler so the boom never dips into hills. */
    groundAt: ((x: number, z: number) => number) | null = null,
  ) {
    this.colliders = colliders
    this.groundAt = groundAt
  }

  applyDrag(dx: number, dy: number) {
    this.yaw -= dx * 0.005
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * 0.005, CONFIG.camera.pitchMin, CONFIG.camera.pitchMax)
  }

  applyZoom(steps: number) {
    this.distance = THREE.MathUtils.clamp(
      this.distance + steps * 0.9, CONFIG.camera.minDistance, CONFIG.camera.maxDistance)
  }

  /** Snap back to the default framing (Reset Camera / Respawn). */
  reset() {
    this.yaw = Math.PI
    this.pitch = CONFIG.camera.pitch
    this.distance = CONFIG.camera.distance
    this.boom = CONFIG.camera.distance
    this.shoulder = 0
  }

  /** Wish direction (world space) for a camera-relative move input. */
  moveToWorld(moveX: number, moveZ: number, out: THREE.Vector3) {
    return cameraRelativeWish(moveX, moveZ, this.yaw, out)
  }

  update(camera: THREE.Camera, focus: THREE.Vector3, dt: number, snap = false) {
    const cfg = CONFIG.camera
    const cp = Math.cos(this.pitch)
    const sp = Math.sin(this.pitch)
    const fwdX = Math.sin(this.yaw)
    const fwdZ = Math.cos(this.yaw)
    const rightX = -fwdZ
    const rightZ = fwdX
    const eyeX = focus.x, eyeY = focus.y + cfg.eyeHeight, eyeZ = focus.z

    const persp = camera as THREE.PerspectiveCamera
    const aspect = persp.isPerspectiveCamera ? persp.aspect : 16 / 9
    const vFov = persp.isPerspectiveCamera ? THREE.MathUtils.degToRad(persp.fov) : Math.PI / 3
    const tanHalfV = Math.tan(vFov * 0.5)
    // Keep the character on the side on wide screens, but ease the shift
    // back on portrait phones so it doesn't hide under the left joystick.
    const shoulderFrac = cfg.shoulder * THREE.MathUtils.clamp((aspect - 0.35) / 1.15, 0.4, 1)

    // --- Shoulder offset -------------------------------------------------
    // Framed off the REQUESTED boom, not the collision-shortened one: letting
    // the boom feed the shoulder width (which then feeds the boom ray origin)
    // made the two re-solve against each other and the view juddered / stuck
    // whenever a wall clipped the shot. One-way now.
    const halfW = this.distance * cp * tanHalfV * aspect
    let shoulderGoal = shoulderFrac * halfW
    if (this.colliders.length && shoulderGoal > 1e-4) {
      // Clamp the lateral ray so the look target never enters a wall.
      let hitS = Infinity
      for (const b of this.colliders) {
        const t = rayBoxHit(eyeX, eyeY, eyeZ, rightX, 0, rightZ, shoulderGoal, b)
        if (t < hitS) hitS = t
      }
      if (hitS < Infinity) shoulderGoal = Math.max(0, hitS - cfg.collisionPad)
    }
    if (snap) this.shoulder = shoulderGoal
    else {
      const rate = shoulderGoal < this.shoulder ? cfg.shoulderIn : cfg.shoulderOut
      this.shoulder += (shoulderGoal - this.shoulder) * (1 - Math.exp(-rate * dt))
    }

    const lookX = eyeX + rightX * this.shoulder
    const lookZ = eyeZ + rightZ * this.shoulder

    // --- Boom length -----------------------------------------------------
    // Ray from the look point straight back along the boom (unit vector: the
    // pitch terms already sum to 1). Shorten on contact; never grow past the
    // requested distance.
    const dirX = -fwdX * cp, dirY = sp, dirZ = -fwdZ * cp
    let boomGoal = this.distance
    if (this.colliders.length) {
      let hit = Infinity
      for (const b of this.colliders) {
        const t = rayBoxHit(lookX, eyeY, lookZ, dirX, dirY, dirZ, boomGoal, b)
        if (t < hit) hit = t
      }
      if (hit < boomGoal) boomGoal = Math.max(cfg.minBoom, hit - cfg.collisionPad)
    }
    if (snap || boomGoal < this.boom) {
      // Adopt a pull-in immediately — the lens is never inside geometry.
      this.boom = boomGoal
    } else {
      // Release smoothly so leaving cover doesn't pop the view back out.
      this.boom += (boomGoal - this.boom) * (1 - Math.exp(-cfg.boomRelease * dt))
    }

    // --- Final pose ------------------------------------------------------
    const camX = lookX + dirX * this.boom
    let camY = eyeY + dirY * this.boom
    const camZ = lookZ + dirZ * this.boom
    // Keep the lens above the terrain (and above the sea surface). When the
    // boom bottoms out while looking up, the clamped shortfall turns into
    // aim elevation instead of being thrown away: the lens stays on the
    // ground but the view still reaches the requested pitch, so looking up
    // at the sky works from a standing character.
    let aimY = eyeY
    const floor = Math.max(0.4, CONFIG.world.seaLevel + 0.3,
      this.groundAt ? this.groundAt(camX, camZ) + 0.45 : 0.4)
    if (camY < floor) {
      aimY += floor - camY
      camY = floor
    }

    if (snap) {
      this.pos.set(camX, camY, camZ)
      this.look.set(lookX, aimY, lookZ)
    } else {
      // The boom is already eased, so the lens follows the character rigidly
      // (no extra positional lag); only the look target is smoothed.
      this.pos.set(camX, camY, camZ)
      this.look.lerp(_tmpLook.set(lookX, aimY, lookZ), 1 - Math.exp(-18 * dt))
    }
    camera.position.copy(this.pos)
    camera.lookAt(this.look)
  }
}
