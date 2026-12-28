import * as THREE from 'three'
import { SPAWN } from './districts'
import { addMesh, plainMat } from './geometry'
import { LANDMARKS, type LandmarkDef } from './landmarks'
import type { Terrain } from './terrain'
import type { BoxCollider } from './types'

/** A landmark's built group (world-coordinate meshes, visibility toggled by streaming). */
export interface LandmarkInstance {
  def: LandmarkDef
  group: THREE.Group
}

interface Cx { group: THREE.Group; cols: BoxCollider[] }

interface SolidOpts {
  kind?: BoxCollider['kind']
  collide?: boolean
  base?: number
  rotY?: number
  rough?: number
  metal?: number
  transparent?: boolean
  opacity?: number
}

/** Visual box + matching AABB collider from y0 up to y0+h. Returns top Y. */
function solid(cx: Cx, x: number, z: number, w: number, d: number, y0: number, h: number, color: number, o: SolidOpts = {}): number {
  addMesh(cx.group, new THREE.BoxGeometry(w, h, d), plainMat(color, { rough: o.rough, metal: o.metal, transparent: o.transparent, opacity: o.opacity }),
    x, y0 + h / 2, z, { rotY: o.rotY, cast: true, receive: true })
  const top = y0 + h
  if (o.collide !== false) {
    const base = o.base ?? y0
    // Rotated boxes get a conservative AABB collider.
    const rot = o.rotY ?? 0
    const co = Math.abs(Math.cos(rot)), si = Math.abs(Math.sin(rot))
    const hw = (w / 2) * co + (d / 2) * si, hd = (w / 2) * si + (d / 2) * co
    cx.cols.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, height: top, base, kind: o.kind ?? 'landmark', color })
  }
  return top
}

interface CylOpts {
  seg?: number
  metal?: number
  rough?: number
  collide?: boolean
  half?: number
  base?: number
  top?: number
  kind?: BoxCollider['kind']
  rotX?: number
  rotZ?: number
  transparent?: boolean
  opacity?: number
}

function cyl(cx: Cx, x: number, z: number, rTop: number, rBot: number, y0: number, h: number, color: number, o: CylOpts = {}): number {
  addMesh(cx.group, new THREE.CylinderGeometry(rTop, rBot, h, o.seg ?? 16), plainMat(color, { rough: o.rough, metal: o.metal, transparent: o.transparent, opacity: o.opacity }),
    x, y0 + h / 2, z, { rx: o.rotX, rz: o.rotZ, cast: true, receive: true })
  const top = y0 + h
  if (o.collide) {
    const half = o.half ?? Math.max(rTop, rBot)
    cx.cols.push({
      minX: x - half, maxX: x + half, minZ: z - half, maxZ: z + half,
      height: o.top ?? top, base: o.base ?? y0, kind: o.kind ?? 'landmark', color,
    })
  }
  return top
}

function dome(cx: Cx, x: number, y: number, z: number, r: number, color: number, o: { metal?: number; rough?: number; squash?: number; seg?: number } = {}) {
  const geo = new THREE.SphereGeometry(r, o.seg ?? 20, 12, 0, Math.PI * 2, 0, Math.PI / 2)
  const m = addMesh(cx.group, geo, plainMat(color, { rough: o.rough ?? 0.55, metal: o.metal ?? 0.25 }), x, y, z, { cast: true })
  m.scale.y = o.squash ?? 0.85
}

function cone(cx: Cx, x: number, z: number, r: number, h: number, y0: number, color: number, o: { metal?: number; rough?: number; seg?: number } = {}) {
  addMesh(cx.group, new THREE.ConeGeometry(r, h, o.seg ?? 12), plainMat(color, { rough: o.rough ?? 0.45, metal: o.metal ?? 0.45 }), x, y0 + h / 2, z, { cast: true })
}

function sphere(cx: Cx, x: number, y: number, z: number, r: number, color: number, o: { metal?: number; rough?: number; seg?: number } = {}) {
  addMesh(cx.group, new THREE.SphereGeometry(r, o.seg ?? 16, 12), plainMat(color, { rough: o.rough ?? 0.5, metal: o.metal ?? 0.4 }), x, y, z, { cast: true })
}

/** Stair flight ascending along +X, -X, +Z or -Z. Steps are walkable (rise ≤ 0.3 m). */
function stairs(cx: Cx, x: number, z: number, w: number, d: number, y0: number, steps: number, rise: number, run: number, axis: 'x' | 'z', dir: 1 | -1, color: number) {
  for (let i = 1; i <= steps; i++) {
    const top = y0 + rise * i
    const off = ((i - 0.5) * run) * dir
    const sx = axis === 'x' ? x + off : x
    const sz = axis === 'z' ? z + off : z
    const sw = axis === 'x' ? run : w
    const sd = axis === 'z' ? run : d
    solid(cx, sx, sz, sw, sd, y0 - 0.4, top - (y0 - 0.4), color, { kind: 'stair', base: y0 - 0.4 })
  }
}

export interface LandmarkWorld {
  instances: LandmarkInstance[]
  colliders: BoxCollider[]
}

/** Build all real-scale Baghdad landmarks once; streaming toggles their visibility. */
export function buildAllLandmarks(scene: THREE.Scene, terrain: Terrain): LandmarkWorld {
  const instances: LandmarkInstance[] = []
  const allCols: BoxCollider[] = []

  for (const def of LANDMARKS) {
    const group = new THREE.Group()
    group.name = `landmark-${def.id}`
    group.matrixAutoUpdate = false
    scene.add(group)
    const cx: Cx = { group, cols: [] }
    const g = terrain.meshHeightAt(def.x, def.z)
    const x = def.x, z = def.z

    switch (def.id) {
      case 'freedom': {
        // Stepped limestone plinth with a 50 m bronze relief wall and ring.
        const t1 = solid(cx, x, z, 66, 32, g - 0.3, 0.62, 0xcbbda4, { kind: 'stair', base: g - 0.3 })
        const t2 = solid(cx, x, z, 56, 25, t1, 0.36, 0xd2c5ac, { kind: 'stair', base: t1 })
        const t3 = solid(cx, x, z, 44, 17, t2, 0.34, 0xd9cdb6, { kind: 'stair', base: t2 })
        solid(cx, x, z, 12, 9, t3, 15.5, 0xd4c7ae, { base: t3 })
        const ring = addMesh(group, new THREE.TorusGeometry(12.5, 1.5, 12, 48, Math.PI * 1.55), plainMat(0x2f8f83, { rough: 0.42, metal: 0.55 }),
          x, t3 + 10.5, z, { cast: true })
        ring.rotation.z = -1.15
        cyl(cx, x, z, 1.6, 2.1, t3 + 0.2, 8.5, 0x8a6a3d, { metal: 0.7, rough: 0.4, seg: 12 })
        sphere(cx, x, t3 + 9.4, z, 2.0, 0x8a6a3d, { metal: 0.7, rough: 0.4 })
        // Bronze relief slabs flanking the pylon.
        for (const s of [-1, 1]) solid(cx, x + s * 17, z, 16, 1.4, t3, 4.6, 0x8a6a3d, { collide: false, metal: 0.5 })
        break
      }
      case 'mutanabbi': {
        const stallCols = [0xb5522f, 0x2e7d6b, 0xd98a2b, 0x35548f, 0x8f355f, 0x7a8a2a]
        const awnCols = [0xe9d8b8, 0x2f8f83, 0xc9563a, 0x3f6fa3, 0xe0b35a]
        for (const side of [-1, 1] as const) {
          for (let i = 0; i < 13; i++) {
            const sx = x - 132 + i * 22, sz = z + side * 11.5
            solid(cx, sx, sz, 11, 6, g - 0.2, 3.6, stallCols[i % stallCols.length], { base: g - 0.2 })
            solid(cx, sx, sz - side * 0.8, 12.4, 7.8, g + 3.6, 0.18, awnCols[(i + (side > 0 ? 2 : 0)) % awnCols.length], { collide: false })
          }
        }
        // Entrance arch at the west end.
        for (const s of [-1, 1]) solid(cx, x - 146, z + s * 7.2, 2.2, 2.2, g - 0.4, 11, 0xcdbb9c, { base: g - 0.4 })
        solid(cx, x - 146, z, 2.6, 17.5, g + 10.6, 1.8, 0xcdbb9c, { base: g + 10.6 })
        break
      }
      case 'abbasid': {
        const brick = 0xb47a4f
        // Four wings around a 46×38 m courtyard with an arched south gate.
        solid(cx, x, z - 32, 88, 22, g - 0.6, 16.5, brick, { base: g - 0.6 })
        for (const s of [-1, 1]) solid(cx, x + s * 27, z + 32, 34, 22, g - 0.6, 16.5, brick, { base: g - 0.6 })
        for (const s of [-1, 1]) solid(cx, x + s * 34, z, 20, 42, g - 0.6, 16.5, brick, { base: g - 0.6 })
        // Gate iwan: two towers + suspended lintel arch you can walk under.
        for (const s of [-1, 1]) solid(cx, x + s * 8, z + 36, 6, 16, g - 0.6, 22, 0xa66c43, { base: g - 0.6 })
        solid(cx, x, z + 36, 10, 16, g + 14, 8, 0xa66c43, { base: g + 14 })
        dome(cx, x, g + 22, z + 36, 5.2, 0xd8c39a, { squash: 0.75 })
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          solid(cx, x + sx * 40, z + sz * 39, 8, 8, g - 0.6, 28, brick, { base: g - 0.6 })
          dome(cx, x + sx * 40, g + 27.4, z + sz * 39, 4.4, 0xd8c39a, { squash: 0.72 })
        }
        dome(cx, x, g + 15.9, z - 32, 8.5, 0xd8c39a, { squash: 0.72 })
        stairs(cx, x, z + 55, 12, 5, g, 4, 0.3, 1.2, 'x', 1, 0xc7b28c)
        break
      }
      case 'abu-hanifa': {
        const top = solid(cx, x, z - 4, 60, 50, g - 0.6, 14, 0xcdb794, { base: g - 0.6 })
        solid(cx, x, z + 24, 26, 8, g - 0.4, 13.5, 0xbfa780, { base: g - 0.4 })
        solid(cx, x, z + 28.1, 10, 0.2, g + 1, 8.5, 0x35261d, { collide: false })
        dome(cx, x, top, z - 6, 12.5, 0xcbb58d, { squash: 0.8 })
        cone(cx, x, z - 6, 1.4, 5.5, top + 10, 0xd9a441, { metal: 0.7 })
        // Minaret: square base, round shaft, balcony, green cap.
        const mx = x + 30, mz = z - 20
        solid(cx, mx, mz, 6, 6, g - 0.6, 20, 0xc2a57c, { base: g - 0.6 })
        cyl(cx, mx, mz, 2.2, 2.6, g + 19.4, 18, 0xcdb794, { seg: 14 })
        cyl(cx, mx, mz, 4.0, 3.8, g + 36.5, 1.3, 0x9b8a6c, { seg: 16 })
        cone(cx, mx, mz, 2.8, 8, g + 37.8, 0x7d9483, { seg: 14 })
        stairs(cx, x, z + 31, 12, 3.2, g, 4, 0.3, 1.0, 'x', 1, 0xc7b28c)
        break
      }
      case 'kadhimiya': {
        const marble = 0xd6cab2
        // Marble courtyard plinth (190×150) with steps on all four sides.
        const plinth = solid(cx, x, z, 190, 150, g - 0.4, 1.4, marble, { kind: 'stair', base: g - 0.4 })
        for (const s of [-1, 1]) {
          stairs(cx, x, z + s * 76, 46, 6, g, 4, 0.3, 1.4, 'z', s > 0 ? 1 : -1, marble)
          stairs(cx, x + s * 96, z, 40, 6, g, 4, 0.3, 1.4, 'x', s > 0 ? 1 : -1, marble)
        }
        // Golden-domed shrine hall on a raised platform.
        const hallBase = solid(cx, x, z - 6, 86, 68, plinth, 2.2, 0xe1d7c2, { kind: 'stair', base: plinth })
        const hallTop = solid(cx, x, z - 6, 74, 56, hallBase, 17, 0xd8c7a4, { base: hallBase })
        const drumTop = cyl(cx, x, z - 6, 17.5, 18.5, hallTop, 9, 0xcdbb9c, { seg: 28 })
        dome(cx, x, drumTop, z - 6, 18.5, 0xdaa945, { metal: 0.82, rough: 0.24, squash: 0.9, seg: 28 })
        cyl(cx, x, z - 6, 0.5, 1.2, drumTop + 14.5, 8, 0xdaa945, { metal: 0.82, seg: 8 })
        // Front iwan facing south, walk-under arch.
        for (const s of [-1, 1]) solid(cx, x + s * 15, z + 34, 14, 12, plinth, 24, 0xc9b388, { base: plinth })
        solid(cx, x, z + 34, 16, 12, plinth + 15, 9, 0xc9b388, { base: plinth + 15 })
        solid(cx, x, z + 40.2, 9, 0.3, plinth + 0.4, 11, 0x1f5a63, { collide: false })
        // Two golden minarets at the rear corners of the hall.
        for (const s of [-1, 1]) {
          const mx = x + s * 42, mz = z - 34
          solid(cx, mx, mz, 7, 7, plinth, 30, 0xd6cab2, { base: plinth })
          cyl(cx, mx, mz, 2.2, 2.6, plinth + 29.4, 26, 0xd6b87a, { seg: 14 })
          cyl(cx, mx, mz, 3.9, 3.7, plinth + 54.5, 1.4, 0xbfa56e, { seg: 16 })
          cyl(cx, mx, mz, 1.8, 2.2, plinth + 55.9, 9, 0xd6b87a, { seg: 14 })
          cone(cx, mx, mz, 2.4, 6.5, plinth + 64.9, 0xdaa945, { seg: 12, metal: 0.82 })
        }
        // Corner pavilions on the courtyard.
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          const px = x + sx * 80, pz = z + sz * 60
          const pt = solid(cx, px, pz, 20, 20, plinth, 8, 0xcdbf9f, { base: plinth })
          dome(cx, px, pt, pz, 7.5, 0xdaa945, { squash: 0.72, metal: 0.7, seg: 20 })
          for (const ax of [-1, 1]) for (const az of [-1, 1]) cyl(cx, px + ax * 8.5, pz + az * 8.5, 1.1, 1.3, plinth, 8, 0xd6cab2, { seg: 10 })
        }
        break
      }
      case 'sadr-market': {
        const roof = solid(cx, x, z - 6, 130, 80, g - 0.5, 9, 0xc7b49a, { base: g - 0.5 })
        solid(cx, x, z - 6, 138, 88, roof, 1.3, 0x74838c, { base: roof, metal: 0.2, rough: 0.6 })
        for (const s of [-1, 1]) {
          solid(cx, x + s * 22, z + 42, 34, 10, g - 0.4, 10.5, 0xbfa780, { base: g - 0.4 })
          solid(cx, x + s * 62, z + 42, 18, 9, g - 0.4, 6.5, 0xb89772, { base: g - 0.4 })
          solid(cx, x + s * 16, z + 47.2, 22, 0.3, g + 2.2, 5, 0x1f5a63, { collide: false })
        }
        solid(cx, x, z + 43, 16, 10, g - 0.4, 12, 0xcdb48c, { base: g - 0.4 })
        break
      }
      case 'karrada-bazaar': {
        const topA = solid(cx, x - 34, z - 8, 54, 44, g - 0.5, 14, 0xd9b58c, { base: g - 0.5 })
        solid(cx, x + 34, z - 8, 54, 44, g - 0.5, 18, 0xc99f76, { base: g - 0.5 })
        solid(cx, x, z + 28, 62, 18, g - 0.5, 9, 0xe0c7a2, { base: g - 0.5 })
        dome(cx, x - 34, topA, z - 8, 7, 0xd8c39a, { squash: 0.7 })
        // Awnings over the central shopping lane.
        for (let i = 0; i < 6; i++) {
          solid(cx, x - 25 + (i % 3) * 25, z + 15, 22, 26, g + 6.2, 0.22, i % 2 ? 0xb5522f : 0x2e7d6b, { collide: false })
        }
        break
      }
      case 'baghdad-mall': {
        const podium = solid(cx, x, z, 150, 100, g - 0.8, 18, 0xc9bda8, { base: g - 0.8 })
        solid(cx, x, z - 6, 92, 62, podium, 19, 0x8fb0c2, { base: podium, metal: 0.35, rough: 0.35 })
        const tower = solid(cx, x + 42, z - 22, 38, 38, podium, 26, 0xbcc4c9, { base: podium })
        solid(cx, x + 42, z - 22, 22, 22, tower, 8, 0x8fb0c2, { base: tower, metal: 0.4, rough: 0.3 })
        // Glass shopfront strips.
        solid(cx, x, z + 50.15, 128, 0.2, g + 1, 10, 0x5e8ea8, { collide: false, metal: 0.4, rough: 0.3 })
        solid(cx, x + 75.15, z, 0.2, 78, g + 1, 10, 0x5e8ea8, { collide: false, metal: 0.4, rough: 0.3 })
        solid(cx, x, z - 6, 94, 1.2, podium + 18.6, 0.5, 0xe0b35a, { collide: false })
        cyl(cx, x - 20, z + 30, 0.5, 0.7, podium, 24, 0xa8adb0, { seg: 8, metal: 0.5 })
        break
      }
      case 'republican-palace': {
        const top = solid(cx, x, z, 160, 70, g - 0.8, 26, 0xdccfb8, { base: g - 0.8 })
        for (const s of [-1, 1]) {
          const wt = solid(cx, x - 10, z + s * 72, 90, 44, g - 0.8, 18, 0xd2c5ad, { base: g - 0.8 })
          dome(cx, x - 10, wt, z + s * 72, 10, 0xd9b45c, { squash: 0.8, metal: 0.5 })
          solid(cx, x - 10, z + s * 50, 110, 6, wt, 4, 0xd2c5ad, { base: wt, collide: false })
        }
        const drum = cyl(cx, x, z, 17, 18, top, 10, 0xd2c5ad, { seg: 28 })
        dome(cx, x, drum, z, 18, 0xd9b45c, { squash: 0.84, metal: 0.55, seg: 28 })
        cyl(cx, x, z, 0.4, 1.1, drum + 14.5, 7, 0xcaa64a, { seg: 8, metal: 0.7 })
        // East portico facing the river: columns + canopy + steps.
        for (let i = 0; i < 8; i++) cyl(cx, x + 84, z - 31.5 + i * 9, 1.2, 1.4, g, 13, 0xe0d5bf, { seg: 12 })
        solid(cx, x + 82, z, 10, 76, g + 13, 2.4, 0xd2c5ad, { base: g + 13 })
        stairs(cx, x + 94, z, 46, 8, g, 5, 0.3, 1.5, 'x', 1, 0xd6cab2)
        break
      }
      case 'baghdad-tower': {
        const base = solid(cx, x, z, 48, 48, g - 0.4, 0.9, 0xbfb6a4, { kind: 'stair', base: g - 0.4 })
        stairs(cx, x + 28, z, 16, 4, g, 3, 0.3, 1.4, 'x', 1, 0xbfb6a4)
        // 200 m tower: shaft to 128, observation deck 128–142, mast to 200.
        cyl(cx, x, z, 3.6, 5.0, base, 127, 0xd0c6b2, { seg: 20, collide: true, half: 5, base, top: base + 34 })
        cyl(cx, x, z, 16, 16, base + 127, 2.2, 0xc4b9a4, { seg: 28 })
        cyl(cx, x, z, 15, 15.6, base + 129.2, 7.6, 0x7fa3b8, { seg: 28, metal: 0.45, rough: 0.3 })
        cyl(cx, x, z, 17.2, 17.2, base + 136.8, 2.4, 0xc4b9a4, { seg: 28 })
        cyl(cx, x, z, 4.0, 4.6, base + 139.2, 30, 0xd0c6b2, { seg: 16 })
        cyl(cx, x, z, 0.5, 1.2, base + 169, 29, 0xc24a3a, { seg: 8 })
        break
      }
      case 'victory-arch': {
        const plinth = solid(cx, x, z, 130, 64, g - 0.4, 0.8, 0xb9ad97, { kind: 'stair', base: g - 0.4 })
        for (const s of [-1, 1]) {
          const px = x + s * 30
          const ped = solid(cx, px, z, 14, 14, plinth, 6.5, 0x8c7f6a, { base: plinth })
          // Forearm rising from the bronze fist.
          solid(cx, px, z, 5.4, 5.4, ped, 23, 0x6f7a6e, { base: ped, metal: 0.55, rough: 0.45, rotY: 0 })
          sphere(cx, px, ped + 24.5, z, 4.4, 0x6f7a6e, { metal: 0.55, rough: 0.45 })
          // Sword hilt blocks.
          solid(cx, px - s * 5.5, z, 9, 3.2, ped + 22.5, 1.6, 0x4d5a50, { collide: false, metal: 0.6 })
        }
        const sw = plainMat(0x4d5a50, { rough: 0.5, metal: 0.6 })
        const blade = new THREE.BoxGeometry(88, 2.4, 3.4)
        const s1 = addMesh(group, blade, sw, x, plinth + 40, z, { rz: 0.42, cast: false })
        const s2 = addMesh(group, blade.clone(), sw, x, plinth + 40, z, { rz: -0.42, cast: false })
        void s1; void s2
        break
      }
      case 'zawra-fountain': {
        const rim = g + 0.9
        cyl(cx, x, z, 18, 18.6, g - 0.3, 1.2, 0xcfc3ab, { seg: 32 })
        cyl(cx, x, z, 17, 17, g + 0.65, 0.1, 0x3d8fae, { seg: 30, metal: 0.25, rough: 0.15 })
        for (const [w, d] of [[33, 22], [22, 33], [27, 27]] as const) {
          cx.cols.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: rim, base: g - 0.4, kind: 'landmark', color: 0xcfc3ab })
        }
        cyl(cx, x, z, 1.8, 2.6, g + 0.9, 4.6, 0xd9cfbb, { seg: 14 })
        cyl(cx, x, z, 3.6, 2.8, g + 5.5, 1.1, 0xd9cfbb, { seg: 18 })
        cyl(cx, x, z, 0.3, 0.9, g + 6.6, 13, 0x9fd8e8, { seg: 8, transparent: true, opacity: 0.72, rough: 0.2 })
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2
          cyl(cx, x + Math.cos(a) * 8.4, z + Math.sin(a) * 8.4, 0.18, 0.55, g + 1.0, 6.5, 0x9fd8e8, { seg: 6, transparent: true, opacity: 0.65, rough: 0.2 })
        }
        break
      }
      case 'hurriya-market': {
        const cols = [0xc98f4a, 0xb5522f, 0xcdb48c, 0x2e7d6b, 0xb8a48c, 0xd1b98f]
        const awns = [0xb5522f, 0x2e7d6b, 0xd98a2b, 0x35548f, 0xe0b35a, 0x8f355f]
        for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
          const sx = x + (c - 1) * 40, sz = z + (r - 0.5) * 40
          const top = solid(cx, sx, sz, 28, 20, g - 0.4, 6.4, cols[r * 3 + c], { base: g - 0.4 })
          solid(cx, sx, sz, 31, 23, top, 0.25, awns[r * 3 + c], { collide: false })
        }
        break
      }
      case 'university': {
        const plinth = solid(cx, x, z, 140, 96, g - 0.4, 1.8, 0xd7cbb6, { kind: 'stair', base: g - 0.4 })
        stairs(cx, x + 78, z, 34, 5, g, 6, 0.3, 1.4, 'x', 1, 0xd0c3ac)
        const hallTop = solid(cx, x - 8, z, 84, 62, plinth, 26, 0xd9cdb8, { base: plinth })
        const drum = cyl(cx, x - 8, z, 15, 16, hallTop, 7, 0xd2c5ad, { seg: 28 })
        dome(cx, x - 8, drum, z, 16, 0x6f9b94, { squash: 0.84, metal: 0.3, rough: 0.45, seg: 28 })
        cone(cx, x - 8, z, 1.2, 5.5, drum + 13, 0xd9a441, { metal: 0.7 })
        // Clock tower + east gate.
        const twr = solid(cx, x + 38, z - 30, 16, 16, plinth, 42, 0xd4c8b3, { base: plinth })
        solid(cx, x + 38, z - 30, 11, 11, twr, 6, 0x5f8c86, { base: twr, collide: false })
        for (const s of [-1, 1]) solid(cx, x + 96, z + s * 14, 8, 8, g - 0.4, 24, 0xcdbf9f, { base: g - 0.4 })
        solid(cx, x + 96, z, 6, 36, g + 20, 4, 0xcdbf9f, { base: g + 20 })
        // Campus faculty blocks flanking the court.
        solid(cx, x + 10, z - 66, 80, 26, g - 0.5, 16, 0xd4c8b3, { base: g - 0.5 })
        solid(cx, x + 10, z + 66, 80, 26, g - 0.5, 16, 0xd4c8b3, { base: g - 0.5 })
        break
      }
      case 'dora-refinery': {
        const tanks: Array<[number, number, number]> = [[-140, -90, 26], [-10, -120, 24], [120, -95, 26], [-110, 70, 24], [20, 95, 28], [140, 65, 24]]
        for (const [ox, oz, r] of tanks) {
          const tx = x + ox, tz = z + oz
          cyl(cx, tx, tz, r, r, g - 0.4, 20, 0xc9ccce, { seg: 28, metal: 0.35, rough: 0.5 })
          cyl(cx, tx, tz, r * 0.92, r, g + 19.4, 1.4, 0xaeb4b8, { seg: 28 })
          for (const [w, d] of [[r * 1.9, r * 1.2], [r * 1.2, r * 1.9]] as const) {
            cx.cols.push({ minX: tx - w / 2, maxX: tx + w / 2, minZ: tz - d / 2, maxZ: tz + d / 2, height: g + 20.4, base: g - 0.4, kind: 'landmark', color: 0xc9ccce })
          }
        }
        // Pipe racks and fractionation columns.
        for (const dz of [-40, 30]) solid(cx, x, z + dz, 260, 1.4, g + 3.5, 1.4, 0x9aa0a3, { collide: false, metal: 0.4 })
        for (const ox of [-70, -55, 65]) {
          cyl(cx, x + ox, z - 10, 2.2, 2.8, g - 0.4, 34, 0xc2c7ca, { seg: 14, metal: 0.3 })
          cyl(cx, x + ox, z - 10, 1.4, 1.8, g + 33.6, 8, 0xb3b9bc, { seg: 12 })
        }
        const fx = x + 185, fz = z - 150
        cyl(cx, fx, fz, 1.2, 2.0, g - 0.5, 74, 0xd6d2ca, { seg: 14, collide: true, half: 2.0, base: g - 0.5 })
        for (const band of [52, 62, 70]) cyl(cx, fx, fz, 2.4, 2.5, g + band, 2, 0xc24a3a, { seg: 14 })
        cone(cx, fx, fz, 1.4, 6, g + 73.5, 0xe08a3a, { metal: 0.2, rough: 0.4 })
        break
      }
      case 'airport-terminal': {
        const top = solid(cx, x, z, 320, 92, g - 0.8, 21, 0xd7d9d7, { base: g - 0.8 })
        solid(cx, x, z + 46.15, 290, 0.3, g + 2, 12, 0x7fa3b8, { collide: false, metal: 0.4, rough: 0.3 })
        solid(cx, x, z, 326, 98, top, 1.4, 0xb9c2c6, { collide: false })
        // Concourse piers reaching toward the apron.
        for (const s of [-1, 1]) {
          solid(cx, x + s * 95, z + 78, 44, 64, g - 0.8, 13, 0xcfd4d5, { base: g - 0.8 })
          solid(cx, x + s * 95, z + 78, 46, 66, g + 12.2, 1.2, 0xb9c2c6, { collide: false })
        }
        // Control tower.
        const tx = x + 140, tz = z - 92
        solid(cx, tx, tz, 14, 14, g - 0.8, 18, 0xc7ccce, { base: g - 0.8 })
        cyl(cx, tx, tz, 3.2, 4.0, g + 17.2, 42, 0xd7d9d7, { seg: 16, collide: true, half: 4.0, base: g + 17.2 })
        cyl(cx, tx, tz, 7.4, 5.6, g + 57, 9, 0x79a6bd, { seg: 20, metal: 0.4, rough: 0.3 })
        cyl(cx, tx, tz, 8.2, 8.2, g + 66, 1.6, 0xb9c2c6, { seg: 20 })
        cyl(cx, tx, tz, 0.35, 0.5, g + 67.6, 10, 0xc24a3a, { seg: 6 })
        // Two hangars west of the terminal.
        for (const s of [-1, 1]) {
          const hx = x - 300, hz = z + s * 110
          const htop = solid(cx, hx, hz, 140, 88, g - 0.8, 26, 0xb9c2c6, { base: g - 0.8 })
          solid(cx, hx, hz, 148, 94, htop, 4, 0xa8b3b8, { base: htop, collide: false })
          solid(cx, hx + 70.2, hz, 0.3, 64, g + 0.5, 20, 0x46525a, { collide: false })
        }
        break
      }
      case 'al-shaheed': {
        // Split turquoise dome on a round plaza inside a shallow reflecting lake.
        const base = solid(cx, x, z, 104, 104, g - 0.5, 0.9, 0xcfc9bb, { kind: 'stair', base: g - 0.5 })
        cyl(cx, x, z, 64, 66, g - 0.6, 0.55, 0x6fa3c2, { seg: 36, transparent: true, opacity: 0.8, rough: 0.2, metal: 0.2 })
        cyl(cx, x, z, 16, 18, base, 10, 0xcdc6b6, { seg: 24, collide: true, base, half: 17, top: base + 10 })
        const mat = plainMat(0x2f9a94, { rough: 0.35, metal: 0.5 })
        for (const s of [-1, 1]) {
          const geo = new THREE.SphereGeometry(30, 28, 16, 0, Math.PI, 0, Math.PI / 2)
          const m = new THREE.Mesh(geo, mat)
          m.scale.set(0.92, 1.25, 0.92)
          m.position.set(x + s * 3.2, base + 9.4, z)
          m.rotation.y = s > 0 ? 0 : Math.PI
          m.rotation.z = -s * 0.06
          m.castShadow = true
          group.add(m)
        }
        break
      }
      case 'al-mustansiriya': {
        const brick = 0xb47a4f
        // Two-storey madrasa around a central courtyard, south gate arch.
        solid(cx, x, z - 28, 76, 18, g - 0.6, 14, brick, { base: g - 0.6 })
        for (const s of [-1, 1]) {
          solid(cx, x + s * 24, z + 28, 28, 18, g - 0.6, 14, brick, { base: g - 0.6 })
          solid(cx, x + s * 29, z, 18, 38, g - 0.6, 14, brick, { base: g - 0.6 })
        }
        for (const s of [-1, 1]) solid(cx, x + s * 7.5, z + 32, 6, 17, g - 0.6, 21, 0xa66c43, { base: g - 0.6 })
        solid(cx, x, z + 32, 9, 17, g + 13, 8, 0xa66c43, { base: g + 13 })
        dome(cx, x, g + 21, z + 32, 4.6, 0xd8c39a, { squash: 0.75 })
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          solid(cx, x + sx * 34, z + sz * 33, 7, 7, g - 0.6, 25, brick, { base: g - 0.6 })
          dome(cx, x + sx * 34, g + 24.4, z + sz * 33, 3.6, 0xd8c39a, { squash: 0.72 })
        }
        // Minaret on the north-east corner.
        const mx = x + 30, mz = z - 36
        solid(cx, mx, mz, 6, 6, g - 0.6, 26, brick, { base: g - 0.6 })
        cyl(cx, mx, mz, 1.8, 2.2, g + 25.4, 14, 0xcdb794, { seg: 12 })
        cyl(cx, mx, mz, 3.2, 3.0, g + 38.6, 1.2, 0x9b8a6c, { seg: 14 })
        cone(cx, mx, mz, 2.2, 5.5, g + 39.8, 0x7d9483, { seg: 12 })
        break
      }
      case 'firdos': {
        // Roundabout plaza with a 30 m memorial column and flagpoles.
        const base = solid(cx, x, z, 42, 42, g - 0.4, 0.7, 0xcfc5b0, { kind: 'stair', base: g - 0.4 })
        const ped = solid(cx, x, z, 12, 12, base, 3.2, 0xd6ccb8, { base })
        const col = cyl(cx, x, z, 1.2, 1.6, base + 3.2, 26, 0xd9d0bf, { seg: 18, collide: true, half: 1.7, base: base + 3.2 })
        sphere(cx, x, col + 2.4, z, 2.4, 0x8a6a3d, { metal: 0.7, rough: 0.4 })
        void ped
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2
          cyl(cx, x + Math.cos(a) * 36, z + Math.sin(a) * 36, 0.18, 0.26, g, 12, 0xbfc4c6, { seg: 6, metal: 0.5 })
        }
        break
      }
    }
    allCols.push(...cx.cols)
    instances.push({ def, group })
  }

  // Amber spawn pad at Tahrir Square (purely visual; walkable ground stays flat).
  const sg = terrain.meshHeightAt(SPAWN.x, SPAWN.z)
  addMesh(scene, new THREE.CylinderGeometry(3.4, 3.4, 0.06, 28), plainMat(0xd98a2b, { rough: 0.9 }),
    SPAWN.x, sg + 0.04, SPAWN.z, { cast: false, receive: true })
  addMesh(scene, new THREE.TorusGeometry(3.55, 0.08, 6, 32), plainMat(0xf0c070, { rough: 0.75 }),
    SPAWN.x, sg + 0.08, SPAWN.z, { rx: Math.PI / 2, cast: false })

  return { instances, colliders: allCols }
}
