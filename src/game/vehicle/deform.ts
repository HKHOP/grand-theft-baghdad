/**
 * Crash deformation: dents the body panels where the car was actually hit.
 *
 * Every car gets its own copy of the body geometry (the GLB's buffers are
 * shared by all clones, so a dent has to be per-car) plus a snapshot of its
 * rest positions. A hit pushes the vertices around the contact point inward
 * along the impact normal with a smooth falloff — the same vertex may be
 * dented again by later hits, but never further than `maxDepth` from the
 * shape it left the factory in, so a car crumples instead of turning inside
 * out.
 *
 * Everything is in the mesh's own local space (the contact point and normal
 * are transformed in), so the dent lands where the hit was in world space
 * whatever the door/panel transform is.
 */
import * as THREE from 'three'
import { CONFIG } from '../config'
import type { CarRig } from './CarModel'

export interface DeformPart {
  mesh: THREE.Mesh
  /** Position attribute array (same buffer as the geometry's). */
  pos: Float32Array
  /** Untouched positions — the reference the max depth is measured from. */
  rest: Float32Array
}

const _local = new THREE.Vector3()
const _dir = new THREE.Vector3()
const _inv = new THREE.Matrix4()

/** Meshes that must never dent (they move on their own). */
function isPanel(obj: THREE.Object3D): boolean {
  for (let o: THREE.Object3D | null = obj; o; o = o.parent) {
    const n = o.name
    if (n.startsWith('car-wheel') || n.startsWith('car-seat') || n === 'car-steer' || n === 'car-steer-spin') return false
  }
  return true
}

/**
 * Give a freshly cloned rig its own deformable body geometry. Called once per
 * car instance (after the template clone), so the template stays pristine.
 */
export function makeDeformable(rig: CarRig): DeformPart[] {
  const parts: DeformPart[] = []
  rig.tilt.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh || !isPanel(mesh)) return
    const geo = mesh.geometry as THREE.BufferGeometry
    const src = geo.getAttribute('position')
    if (!src) return
    // Own copy of the buffers: the clone shares the template's geometry.
    const own = geo.clone()
    mesh.geometry = own
    const attr = own.getAttribute('position') as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    parts.push({ mesh, pos: arr, rest: new Float32Array(arr) })
  })
  return parts
}

/**
 * Dent `parts` around a world-space contact. `nx/ny/nz` is the impact
 * direction in world space (the way the metal is pushed); `depth` is the
 * dent depth at its centre in metres.
 */
export function dentCar(
  parts: readonly DeformPart[] | undefined,
  hx: number, hy: number, hz: number,
  nx: number, ny: number, nz: number,
  radius: number,
  depth: number,
) {
  if (!parts || !parts.length || depth <= 0) return
  const maxDepth = CONFIG.car.deform.maxDepth
  const r2 = radius * radius
  for (const part of parts) {
    const mesh = part.mesh
    mesh.updateWorldMatrix(true, false)
    _inv.copy(mesh.matrixWorld).invert()
    _local.set(hx, hy, hz).applyMatrix4(_inv)
    _dir.set(nx, ny, nz).transformDirection(_inv)
    const lx = _local.x, ly = _local.y, lz = _local.z
    const dx = _dir.x, dy = _dir.y, dz = _dir.z
    const pos = part.pos, rest = part.rest
    let touched = false
    for (let i = 0; i < pos.length; i += 3) {
      const ox = rest[i] - lx, oy = rest[i + 1] - ly, oz = rest[i + 2] - lz
      const d2 = ox * ox + oy * oy + oz * oz
      if (d2 > r2) continue
      const d = Math.sqrt(d2)
      const u = 1 - d / radius
      const w = u * u * (3 - 2 * u) // smoothstep: full at the contact, 0 at the rim
      // Push from the panel's CURRENT position (dents add up)…
      let px = pos[i] + dx * depth * w
      let py = pos[i + 1] + dy * depth * w
      let pz = pos[i + 2] + dz * depth * w
      // …but never further from the original shape than maxDepth.
      const rx = px - rest[i], ry = py - rest[i + 1], rz = pz - rest[i + 2]
      const rd = Math.hypot(rx, ry, rz)
      if (rd > maxDepth) {
        const k = maxDepth / rd
        px = rest[i] + rx * k
        py = rest[i + 1] + ry * k
        pz = rest[i + 2] + rz * k
      }
      pos[i] = px; pos[i + 1] = py; pos[i + 2] = pz
      touched = true
    }
    if (touched) {
      const attr = mesh.geometry.getAttribute('position') as THREE.BufferAttribute
      attr.needsUpdate = true
      mesh.geometry.computeVertexNormals()
      mesh.geometry.computeBoundingSphere()
    }
  }
}
