import * as THREE from 'three'
import { CONFIG } from '../config'
import type { Cars } from './Cars'
import type { Car } from './Car'

/**
 * Tyre marks left on the ground while a car slides.
 *
 * One pooled mesh of quads (a ribbon segment per wheel per step), each with
 * its own age: the mark is laid down dark and fades out over
 * CONFIG.car.skidLife seconds, then its slot is recycled. A ring buffer keeps
 * the mesh size fixed, so a long drift never grows the vertex count.
 *
 * Marks are laid from each wheel's real contact patch (WheelState.wx/wz), so
 * they trace what the tyre actually did — including the outside wheels of a
 * slide, which travel further and paint a longer arc.
 */

const MAX_QUADS = 360
const VERTS_PER_QUAD = 4
const INDICES_PER_QUAD = 6

interface PrevPoint {
  x: number
  y: number
  z: number
}

export class SkidMarks {
  readonly mesh: THREE.Mesh
  private geo: THREE.BufferGeometry
  private pos: Float32Array
  private col: Float32Array
  private age: Float32Array
  private alpha0: Float32Array
  private lives: Float32Array
  private next = 0
  private liveCount = 0
  /** Last contact point per wheel per car (index = carIndex * 4 + wheel). */
  private last = new Map<number, PrevPoint[]>()

  constructor(scene: THREE.Scene) {
    this.geo = new THREE.BufferGeometry()
    this.pos = new Float32Array(MAX_QUADS * VERTS_PER_QUAD * 3)
    this.col = new Float32Array(MAX_QUADS * VERTS_PER_QUAD * 4)
    this.age = new Float32Array(MAX_QUADS).fill(1e9)
    this.alpha0 = new Float32Array(MAX_QUADS)
    this.lives = new Float32Array(MAX_QUADS).fill(1)
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3))
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 4))
    const idx = new Uint16Array(MAX_QUADS * INDICES_PER_QUAD)
    for (let q = 0; q < MAX_QUADS; q++) {
      const v = q * VERTS_PER_QUAD
      const o = q * INDICES_PER_QUAD
      idx[o] = v; idx[o + 1] = v + 1; idx[o + 2] = v + 2
      idx[o + 3] = v; idx[o + 4] = v + 2; idx[o + 5] = v + 3
    }
    this.geo.setIndex(new THREE.BufferAttribute(idx, 1))
    this.geo.setDrawRange(0, 0)
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6) // no culling math

    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      // Coplanar with the road: bias the depth so it never z-fights.
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
      side: THREE.DoubleSide,
    })
    this.mesh = new THREE.Mesh(this.geo, mat)
    this.mesh.name = 'skid-marks'
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 1
    this.mesh.matrixAutoUpdate = false
    scene.add(this.mesh)
  }

  /**
   * Per frame: lay marks under every sliding wheel, then fade + retire old
   * ones. `dt` is the render delta (marks are visuals, not physics).
   */
  update(dt: number, cars: Cars) {
    const cfg = CONFIG.car.skidMarks
    for (let ci = 0; ci < cars.list.length; ci++) {
      const car = cars.list[ci]
      let prevs = this.last.get(ci)
      if (!prevs) { prevs = [null, null, null, null] as unknown as PrevPoint[]; this.last.set(ci, prevs) }
      const wheels = car.wheelContacts
      for (let i = 0; i < 4 && i < wheels.length; i++) {
        const w = wheels[i]
        const sliding = w.contact && w.skid > cfg.skidMin && !car.airborne
        if (!sliding) { prevs[i] = undefined as unknown as PrevPoint; continue }
        const p: PrevPoint = { x: w.wx, y: w.groundY + cfg.lift, z: w.wz }
        const prev = prevs[i]
        if (prev) {
          const dx = p.x - prev.x, dz = p.z - prev.z
          const d = Math.hypot(dx, dz)
          // Only paint when the wheel actually travelled (and never bridge a
          // teleport / respawn jump with one giant smear).
          if (d > 0.06 && d < 3) {
            this.addQuad(prev, p, cfg.width * 0.5, this.level(w.skid))
          }
        }
        prevs[i] = p
      }
    }
    this.fade(dt, cfg.life)
  }

  /** Darkness of a mark for a slide of `skid` (0..1). */
  private level(skid: number) {
    return 0.28 + 0.5 * Math.min(1, Math.max(0, skid))
  }

  /** Append a quad between two contact points of one wheel. */
  addQuad(a: PrevPoint, b: PrevPoint, halfWidth: number, alpha: number) {
    let dx = b.x - a.x, dz = b.z - a.z
    const len = Math.hypot(dx, dz)
    if (len < 1e-4) return
    dx /= len; dz /= len
    // Perpendicular in the ground plane.
    const px = -dz * halfWidth, pz = dx * halfWidth
    const q = this.next
    this.next = (this.next + 1) % MAX_QUADS
    this.liveCount = Math.min(MAX_QUADS, this.liveCount + 1)
    const v = q * VERTS_PER_QUAD * 3
    const set = (i: number, x: number, y: number, z: number) => {
      this.pos[v + i * 3] = x
      this.pos[v + i * 3 + 1] = y
      this.pos[v + i * 3 + 2] = z
    }
    set(0, a.x - px, a.y, a.z - pz)
    set(1, a.x + px, a.y, a.z + pz)
    set(2, b.x + px, b.y, b.z + pz)
    set(3, b.x - px, b.y, b.z - pz)
    this.age[q] = 0
    this.alpha0[q] = alpha
    this.lives[q] = CONFIG.car.skidMarks.life
    this.writeColor(q, alpha)
    ;(this.geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true
    ;(this.geo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true
    this.geo.setDrawRange(0, this.liveCount * INDICES_PER_QUAD)
  }

  /** Rubber: near-black with the mark's current alpha. */
  private writeColor(q: number, a: number) {
    const c = q * VERTS_PER_QUAD * 4
    for (let i = 0; i < VERTS_PER_QUAD; i++) {
      this.col[c + i * 4] = 0.045
      this.col[c + i * 4 + 1] = 0.045
      this.col[c + i * 4 + 2] = 0.05
      this.col[c + i * 4 + 3] = a
    }
  }

  /** Age every quad; alpha ramps to 0 over its life, then the slot is free. */
  private fade(dt: number, life: number) {
    let dirty = false
    for (let q = 0; q < MAX_QUADS; q++) {
      const age = this.age[q]
      if (age > this.lives[q]) continue
      const nextAge = age + dt
      this.age[q] = nextAge
      const t = Math.max(0, 1 - nextAge / (this.lives[q] || life))
      // Eased fade across the whole life: dark while fresh, gone at the end.
      const a = this.alpha0[q] * t * t
      this.writeColor(q, a)
      dirty = true
    }
    if (dirty) {
      ;(this.geo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true
    }
  }

  /** Drop the trail anchors (car respawned / exited). */
  reset(carIndex?: number) {
    if (carIndex === undefined) this.last.clear()
    else this.last.delete(carIndex)
  }

  dispose() {
    this.geo.dispose()
    ;(this.mesh.material as THREE.Material).dispose()
    this.mesh.removeFromParent()
  }
}

/** Convenience for callers that hold a Car but not its index. */
export type SkidCar = Car
