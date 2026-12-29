import * as THREE from 'three'
import { applyHeightFog } from './heightFog'

const _c = new THREE.Color()
const _c2 = new THREE.Color()

/**
 * Accumulates flat-shaded, vertex-coloured quads/boxes into one BufferGeometry.
 * Hundreds of city blocks render in a single draw call, with face-dependent
 * brightness baked in so plain materials still read as 3D.
 */
export class MeshBuilder {
  private pos: number[] = []
  private nrm: number[] = []
  private col: number[] = []
  private idx: number[] = []

  /** Quad given counter-clockwise from outside; normal is fixed for all 4 verts. */
  quad(
    ax: number, ay: number, az: number,
    bx: number, by: number, bz: number,
    cx: number, cy: number, cz: number,
    dx: number, dy: number, dz: number,
    color: number, shade = 1,
    nx = 0, ny = 1, nz = 0,
  ) {
    const base = this.pos.length / 3
    _c.set(color)
    for (const [x, y, z] of [[ax, ay, az], [bx, by, bz], [cx, cy, cz], [dx, dy, dz]]) {
      this.pos.push(x, y, z)
      this.nrm.push(nx, ny, nz)
      this.col.push(_c.r * shade, _c.g * shade, _c.b * shade)
    }
    this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3)
  }

  /** Single triangle (CCW from outside) with an explicit flat normal. */
  tri(
    ax: number, ay: number, az: number,
    bx: number, by: number, bz: number,
    cx: number, cy: number, cz: number,
    color: number, shade = 1,
    nx = 0, ny = 1, nz = 0,
  ) {
    const base = this.pos.length / 3
    _c.set(color)
    for (const [x, y, z] of [[ax, ay, az], [bx, by, bz], [cx, cy, cz]]) {
      this.pos.push(x, y, z)
      this.nrm.push(nx, ny, nz)
      this.col.push(_c.r * shade, _c.g * shade, _c.b * shade)
    }
    this.idx.push(base, base + 1, base + 2)
  }

  /** Axis-aligned box from y0 up to y0+h (optionally rotated around Y for decor). */
  box(
    cx: number, y0: number, cz: number, w: number, h: number, d: number,
    color: number, opts: { rotY?: number; topColor?: number } = {},
  ) {
    const rot = opts.rotY ?? 0
    const co = Math.cos(rot), si = Math.sin(rot)
    const P = (lx: number, y: number, lz: number): [number, number, number] => {
      const x = lx * co - lz * si, z = lx * si + lz * co
      return [cx + x, y, cz + z]
    }
    const hw = w / 2, hd = d / 2, y1 = y0 + h
    const top = opts.topColor ?? color
    const q = (a: number[], b: number[], c: number[], dd: number[], col: number, shade: number, nx: number, ny: number, nz: number) =>
      this.quad(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], dd[0], dd[1], dd[2], col, shade, nx, ny, nz)
    // Rotated normals
    const N = (lx: number, lz: number): [number, number] => [lx * co - lz * si, lx * si + lz * co]
    const npx = N(1, 0), nnx = N(-1, 0), npz = N(0, 1), nnz = N(0, -1)
    // +X
    q(P(hw, y0, -hd), P(hw, y1, -hd), P(hw, y1, hd), P(hw, y0, hd), color, 0.86, npx[0], 0, npx[1])
    // -X
    q(P(-hw, y0, hd), P(-hw, y1, hd), P(-hw, y1, -hd), P(-hw, y0, -hd), color, 0.8, nnx[0], 0, nnx[1])
    // +Z
    q(P(hw, y0, hd), P(hw, y1, hd), P(-hw, y1, hd), P(-hw, y0, hd), color, 0.9, npz[0], 0, npz[1])
    // -Z
    q(P(-hw, y0, -hd), P(-hw, y1, -hd), P(hw, y1, -hd), P(hw, y0, -hd), color, 0.74, nnz[0], 0, nnz[1])
    // +Y
    q(P(-hw, y1, -hd), P(-hw, y1, hd), P(hw, y1, hd), P(hw, y1, -hd), top, 1.0, 0, 1, 0)
    // -Y (rarely seen; keep watertight)
    q(P(-hw, y0, -hd), P(hw, y0, -hd), P(hw, y0, hd), P(-hw, y0, hd), color, 0.55, 0, -1, 0)
  }

  /** Horizontal quad on the ground (normal up); corners in CCW order
   *  seen from above, e.g. NW → SW → SE → NE. */
  groundQuad(x1: number, z1: number, x2: number, z2: number, x3: number, z3: number, x4: number, z4: number, y: number, color: number, shade = 1) {
    this.quad(x1, y, z1, x2, y, z2, x3, y, z3, x4, y, z4, color, shade, 0, 1, 0)
  }

  get isEmpty() { return this.idx.length === 0 }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3))
    g.setIndex(this.idx)
    g.computeBoundingSphere()
    return g
  }
}

const matCache = new Map<string, THREE.MeshStandardMaterial>()
/** Shared plain material by hex/roughness/metalness/emissive-ish spec. */
export function plainMat(color: number, opts: { rough?: number; metal?: number; emissive?: number; transparent?: boolean; opacity?: number } = {}): THREE.MeshStandardMaterial {
  const rough = opts.rough ?? 0.92, metal = opts.metal ?? 0, emissive = opts.emissive ?? 0
  const key = `${color}|${rough}|${metal}|${emissive}|${opts.transparent ? 1 : 0}|${opts.opacity ?? 1}`
  const hit = matCache.get(key)
  if (hit) return hit
  const m = applyHeightFog(new THREE.MeshStandardMaterial({
    color, roughness: rough, metalness: metal, emissive,
    transparent: opts.transparent ?? false, opacity: opts.opacity ?? 1,
  }))
  matCache.set(key, m)
  return m
}

/** Mesh helper: adds a cast/receive-shadow mesh to the scene. */
export function addMesh<T extends THREE.BufferGeometry>(
  parent: THREE.Object3D, geo: T, material: THREE.Material,
  x = 0, y = 0, z = 0, opts: { cast?: boolean; receive?: boolean; rotY?: number; rx?: number; rz?: number } = {},
): THREE.Mesh<T> {
  const m = new THREE.Mesh(geo, material)
  m.position.set(x, y, z)
  if (opts.rotY) m.rotation.y = opts.rotY
  if (opts.rx) m.rotation.x = opts.rx
  if (opts.rz) m.rotation.z = opts.rz
  m.castShadow = opts.cast ?? true
  m.receiveShadow = opts.receive ?? false
  parent.add(m)
  return m
}
