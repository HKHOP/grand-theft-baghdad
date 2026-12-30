import * as THREE from 'three'
import { CONFIG } from '../config'
import type { CharacterRig } from './buildCharacter'
import { colliderClosestXZ, colliderToLocal, type Vec2 } from '../world/obb'
import type { BoxCollider } from '../world/types'

export interface JointRef { obj: THREE.Object3D; axis: 'x' | 'z' }

/**
 * A capsule segment between two rig joints (thigh, forearm, torso…).
 * Joint spheres alone miss the limb *between* joints clipping a
 * corner — segments don't. Core segments shove the root; limb
 * segments bend their joints away (solved by the caller).
 */
export interface BodySegment {
  a: THREE.Object3D
  b: THREE.Object3D
  r: number
  core: boolean
  joints: JointRef[]
}

const J = (obj: THREE.Object3D, axis: 'x' | 'z'): JointRef => ({ obj, axis })

export function buildBodySegments(rig: CharacterRig): BodySegment[] {
  const armJoints = (shoulder: THREE.Object3D, fore: THREE.Object3D): JointRef[] =>
    [J(shoulder, 'x'), J(shoulder, 'z'), J(fore, 'x')]
  const legJoints = (hip: THREE.Object3D, shin: THREE.Object3D): JointRef[] =>
    [J(hip, 'x'), J(hip, 'z'), J(shin, 'x')]
  const BS = CONFIG.player.bodyScale // radii are world units; rig is baked at bodyScale
  return [
    // Radii match the actual limb meshes (+~0.01) — fatter than the
    // mesh means arms can never hang beside a wall without "penetrating".
    { a: rig.hips, b: rig.chest, r: 0.25 * BS, core: true, joints: [] },
    { a: rig.chest, b: rig.head, r: 0.18 * BS, core: true, joints: [] },
    { a: rig.legL, b: rig.shinL, r: 0.11 * BS, core: false, joints: legJoints(rig.legL, rig.shinL) },
    { a: rig.shinL, b: rig.footL, r: 0.08 * BS, core: false, joints: legJoints(rig.legL, rig.shinL) },
    { a: rig.legR, b: rig.shinR, r: 0.11 * BS, core: false, joints: legJoints(rig.legR, rig.shinR) },
    { a: rig.shinR, b: rig.footR, r: 0.08 * BS, core: false, joints: legJoints(rig.legR, rig.shinR) },
    { a: rig.armL, b: rig.foreL, r: 0.07 * BS, core: false, joints: armJoints(rig.armL, rig.foreL) },
    { a: rig.foreL, b: rig.handL, r: 0.065 * BS, core: false, joints: armJoints(rig.armL, rig.foreL) },
    { a: rig.armR, b: rig.foreR, r: 0.07 * BS, core: false, joints: armJoints(rig.armR, rig.foreR) },
    { a: rig.foreR, b: rig.handR, r: 0.065 * BS, core: false, joints: armJoints(rig.armR, rig.foreR) },
  ]
}

export interface Penetration {
  seg: BodySegment
  /** World-space push that would free the deepest sample point */
  push: THREE.Vector3
  /** World position of that sample point */
  point: THREE.Vector3
}

const _pa = new THREE.Vector3()
const _pb = new THREE.Vector3()
const _sp = new THREE.Vector3()
const _push = new THREE.Vector3()
const _bcClosest: Vec2 = { x: 0, z: 0 }
const _bcLocal: Vec2 = { x: 0, z: 0 }
const SAMPLES = [0.05, 0.25, 0.5, 0.75, 0.95, 1.0]

/**
 * Deepest capsule-vs-AABB penetration over all segments, or null.
 * Top-surface contacts (push mostly +Y) are ignored for limbs:
 * standing on a tread / gripping a ledge is contact, not clipping.
 */
export function findWorstPenetration(
  segments: BodySegment[],
  colliders: BoxCollider[],
): Penetration | null {
  let worst: Penetration | null = null
  let worstMag = 0.001
  for (const seg of segments) {
    seg.a.getWorldPosition(_pa)
    seg.b.getWorldPosition(_pb)
    const minX = Math.min(_pa.x, _pb.x) - seg.r, maxX = Math.max(_pa.x, _pb.x) + seg.r
    const minY = Math.min(_pa.y, _pb.y) - seg.r, maxY = Math.max(_pa.y, _pb.y) + seg.r
    const minZ = Math.min(_pa.z, _pb.z) - seg.r, maxZ = Math.max(_pa.z, _pb.z) + seg.r
    for (const c of colliders) {
      const base = c.base ?? 0
      if (maxX < c.minX || minX > c.maxX || maxY < base || minY > c.height || maxZ < c.minZ || minZ > c.maxZ) continue
      for (const t of SAMPLES) {
        _sp.lerpVectors(_pa, _pb, t)
        colliderClosestXZ(c, _sp.x, _sp.z, _bcClosest)
        const cx = _bcClosest.x
        const cy = THREE.MathUtils.clamp(_sp.y, base, c.height)
        const cz = _bcClosest.z
        const dx = _sp.x - cx, dy = _sp.y - cy, dz = _sp.z - cz
        const distSq = dx * dx + dy * dy + dz * dz
        if (distSq >= seg.r * seg.r) continue
        const insideBox = distSq <= 1e-8
        if (!insideBox) {
          const dist = Math.sqrt(distSq)
          const s = (seg.r - dist) / dist
          _push.set(dx * s, dy * s, dz * s)
        } else {
          // Sample inside the box: exit through the nearest face (expanded
          // by r). No bottom face: boxes sit on the ground, so exiting
          // downward is never a real surface — including it made low
          // samples (feet/shins inside a footprint) pick a downward
          // push that then got skipped as "top contact", leaving the
          // limb embedded in the side face.
          let bestLen = Infinity
          const consider = (x: number, y: number, z: number) => {
            const lenSq = x * x + y * y + z * z
            if (lenSq < bestLen) { bestLen = lenSq; _push.set(x, y, z) }
          }
          const o = c.obb
          if (o) {
            colliderToLocal(c, _sp.x, _sp.z, _bcLocal)
            const lx = _bcLocal.x, lz = _bcLocal.z
            const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
            const eL = lx + o.hw + seg.r
            const eR = o.hw - lx + seg.r
            const eB = lz + o.hl + seg.r
            const eF = o.hl - lz + seg.r
            consider(-co * eL, 0, si * eL)
            consider(co * eR, 0, -si * eR)
            consider(0, c.height + seg.r - _sp.y, 0)
            if (base > 0.05) consider(0, base - seg.r - _sp.y, 0)
            consider(-si * eB, 0, -co * eB)
            consider(si * eF, 0, co * eF)
          } else {
            consider(c.minX - seg.r - _sp.x, 0, 0)
            consider(c.maxX + seg.r - _sp.x, 0, 0)
            consider(0, c.height + seg.r - _sp.y, 0)
            if (base > 0.05) consider(0, base - seg.r - _sp.y, 0)
            consider(0, 0, c.minZ - seg.r - _sp.z)
            consider(0, 0, c.maxZ + seg.r - _sp.z)
          }
        }
        const horizontal = Math.hypot(_push.x, _push.z)
        // Top-surface CONTACT (sample outside/above the box, resting on
        // it) is exempt. But a sample INSIDE the box below its top is
        // buried — that's clipping (e.g. thigh walking into a 0.6 m
        // platform face), not contact, and must be corrected upward/out.
        if (!seg.core && !insideBox && _push.y > horizontal) continue
        const mag = seg.core ? horizontal : _push.length()
        if (mag > worstMag) {
          worstMag = mag
          worst = { seg, push: _push.clone(), point: _sp.clone() }
        }
      }
    }
  }
  return worst
}
