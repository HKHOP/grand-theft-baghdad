import * as THREE from 'three'

/** Small shared builders for the code-built character meshes. */

export interface MeshOpts {
  x?: number; y?: number; z?: number
  rx?: number; ry?: number; rz?: number
  sx?: number; sy?: number; sz?: number
  /** Tiny facial features: receive shadows but don't cast speckle. */
  noCast?: boolean
}

export function M(geo: THREE.BufferGeometry, material: THREE.Material, o: MeshOpts = {}) {
  const m = new THREE.Mesh(geo, material)
  m.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0)
  m.rotation.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0)
  m.scale.set(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1)
  if (o.noCast) m.userData.noCast = true
  m.castShadow = true
  return m
}

export function ball(material: THREE.Material, r: number, o: MeshOpts = {}, w = 20, h = 14) {
  return M(new THREE.SphereGeometry(r, w, h), material, o)
}

export function capsule(material: THREE.Material, r: number, len: number, o: MeshOpts = {}) {
  return M(new THREE.CapsuleGeometry(r, len, 6, 12), material, o)
}

/**
 * Tapered limb segment hanging from its pivot (points down -Y), with
 * joint caps top and bottom so elbows/knees/shoulders stay closed
 * when bent. Smooth shading — the old flat-shaded low-poly look is gone.
 */
export function limb(
  rTop: number, rBottom: number, len: number, material: THREE.Material, seg = 20,
) {
  const g = new THREE.Group()
  const geo = new THREE.CylinderGeometry(rTop, rBottom, len, seg, 3)
  g.add(M(geo, material, { y: -len / 2 }))
  g.add(ball(material, rTop, { y: 0 }, 16, 12))
  g.add(ball(material, rBottom, { y: -len }, 16, 12))
  return g
}

/** Clamp01 smoothstep; works with inverted edges too. */
export function sstep(a: number, b: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Gaussian bump around 0. */
export const gauss = (d: number, w: number) => Math.exp(-(d * d) / (w * w))

/** Deform every vertex of a geometry in place, then refresh normals. */
export function deform(geo: THREE.BufferGeometry, fn: (x: number, y: number, z: number) => [number, number, number]) {
  const pos = geo.getAttribute('position')
  for (let i = 0; i < pos.count; i++) {
    const [x, y, z] = fn(pos.getX(i), pos.getY(i), pos.getZ(i))
    pos.setXYZ(i, x, y, z)
  }
  pos.needsUpdate = true
  geo.computeVertexNormals()
  return geo
}
