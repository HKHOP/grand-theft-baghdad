import * as THREE from 'three'
import type { BoxCollider } from './types'

/**
 * Flat physics test course (stairs, beams, hurdles, mantle wall, parkour
 * blocks, slalom pillars). It is NOT part of the shipped world — the
 * gameplay map lives in World.ts — but headless physics tests build this
 * course so every measured movement result stays reproducible.
 */
export const TEST_COURSE_BOUND = 60
export function buildTestCourse(scene: THREE.Scene): { colliders: BoxCollider[] } {
  const S = 120
  const colliders: BoxCollider[] = []

  scene.background = new THREE.Color(0x8fb8d8)
  scene.fog = new THREE.Fog(0xc8d8e2, 90, 220)

  // Ground slab (top surface at y = 0)
  const ground = new THREE.Mesh(
    new THREE.BoxGeometry(S, 1, S),
    new THREE.MeshStandardMaterial({ color: 0xb3a284, roughness: 1 }),
  )
  ground.position.y = -0.5
  ground.receiveShadow = true
  scene.add(ground)

  // Flat road cross through the middle + centre dashes (plain colours)
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x4a4a4f, roughness: 1 })
  const dashMat = new THREE.MeshStandardMaterial({ color: 0xe8e2d0, roughness: 1 })
  for (const rot of [0, Math.PI / 2]) {
    const road = new THREE.Mesh(new THREE.BoxGeometry(S, 0.04, 7), roadMat)
    road.position.y = 0.02
    road.rotation.y = rot
    road.receiveShadow = true
    scene.add(road)
  }
  for (let i = -S / 2 + 4; i < S / 2; i += 6) {
    for (const rot of [0, Math.PI / 2]) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.05, 0.28), dashMat)
      const along = rot === 0 ? new THREE.Vector3(i, 0.045, 0) : new THREE.Vector3(0, 0.045, i)
      d.position.copy(along)
      d.rotation.y = rot
      scene.add(d)
    }
  }

  // Spawn pad
  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(2.2, 2.2, 0.06, 32),
    new THREE.MeshStandardMaterial({ color: 0xd98a2b, roughness: 0.9 }),
  )
  pad.position.set(0, 0.03, 6)
  pad.receiveShadow = true
  scene.add(pad)

  // A few plain placeholder blocks around the edges — collision playground.
  // (Real Baghdad buildings replace these later; keep the data shape.)
  const blocks: Array<{ x: number; z: number; w: number; d: number; h: number; c: number }> = [
    { x: -34, z: -30, w: 14, d: 10, h: 7, c: 0xcbb489 },
    { x: -14, z: -38, w: 10, d: 12, h: 10, c: 0xbf9f6e },
    { x: 22, z: -32, w: 16, d: 10, h: 6, c: 0xd3bc94 },
    { x: 40, z: -8, w: 10, d: 14, h: 9, c: 0xc4a878 },
    { x: 30, z: 26, w: 12, d: 10, h: 5, c: 0xbfa071 },
    { x: -38, z: 18, w: 12, d: 12, h: 8, c: 0xc9ad7d },
    { x: -18, z: 36, w: 14, d: 9, h: 6, c: 0xd6c09c },
  ]
  for (const b of blocks) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(b.w, b.h, b.d),
      new THREE.MeshStandardMaterial({ color: b.c, roughness: 0.95 }),
    )
    m.position.set(b.x, b.h / 2, b.z)
    m.castShadow = true
    m.receiveShadow = true
    scene.add(m)
    colliders.push({ minX: b.x - b.w / 2, maxX: b.x + b.w / 2, minZ: b.z - b.d / 2, maxZ: b.z + b.d / 2, height: b.h })
  }

  // --- Obstacle / test course -------------------------------------------
  // Every surface is data (BoxCollider with height): widen/narrow a
  // tread here and the character's foothold-caution system reacts —
  // narrow surfaces slow you down, wide ones you breeze over.
  const addBox = (x: number, z: number, w: number, d: number, h: number, color: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.95 }))
    m.position.set(x, h / 2, z)
    m.castShadow = true; m.receiveShadow = true
    scene.add(m)
    colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: h })
  }
  const buildStairs = (o: { x: number; z: number; dir: 1 | -1; depth: number; rise: number; width: number; count: number; platLen: number; platWidth: number; color: number }) => {
    for (let i = 1; i <= o.count; i++) {
      addBox(o.x + o.dir * (i - 0.5) * o.depth, o.z, o.depth, o.width, o.rise * i, o.color)
    }
    addBox(o.x + o.dir * (o.count * o.depth + o.platLen / 2), o.z, o.platLen, o.platWidth, o.rise * o.count, o.color)
  }

  // Normal stairs east of spawn (1 m treads, 4 m wide) + flush platform
  buildStairs({ x: 10, z: 6, dir: 1, depth: 1, rise: 0.3, width: 4, count: 6, platLen: 5, platWidth: 6, color: 0xc7ab7d })
  // Narrow stairs south-east: 0.55 m treads, 0.9 m wide — careful now
  buildStairs({ x: 6, z: -14, dir: 1, depth: 0.55, rise: 0.28, width: 0.9, count: 6, platLen: 2.2, platWidth: 1.6, color: 0xa88a5f })
  // Wide stairs north-west: 1.7 m treads, 7 m wide — breeze through
  buildStairs({ x: -6, z: -26, dir: -1, depth: 1.7, rise: 0.35, width: 7, count: 5, platLen: 4, platWidth: 7, color: 0xd6c09c })
  // Steep short-tread stairs south-west: 0.35 m treads (front-to-back
  // narrow, not side-to-side), 3.5 m wide — foot placement matters
  buildStairs({ x: -28, z: 26, dir: 1, depth: 0.35, rise: 0.3, width: 3.5, count: 7, platLen: 2.5, platWidth: 3.5, color: 0x9a7d55 })

  // Balance beam (0.5 m wide, low) west side
  addBox(-16, 14, 10, 0.5, 0.25, 0x8a6f45)
  // Hurdles heading east along the south road
  ;[0.5, 0.8, 1.1, 0.8].forEach((h, i) => addBox(-12 + i * 4, 20, 0.8, 3, h, 0xb5522f))
  // Mantle wall + landing block, east side (approach from the west)
  addBox(26, -7, 2, 6, 2.2, 0xbf9f6e)
  addBox(29.5, -7, 5, 6, 2.2, 0xc7ab7d)
  // Parkour platforms ascending to the north-east (jump the gaps)
  addBox(14, -14, 2, 2, 0.6, 0xbfa071)
  addBox(17.2, -16.5, 2, 2, 1.2, 0xc7ab7d)
  addBox(20.4, -19, 2, 2, 1.8, 0xd3bc94)
  addBox(23.6, -21.5, 3, 3, 2.4, 0xcbb489)
  // Slalom pillars west side
  for (const [x, z] of [[-20, -4], [-18, -8], [-20, -12], [-18, -16]] as const) addBox(x, z, 0.7, 0.7, 3, 0x9a7d55)

  // Perimeter posts so the boundary reads visually
  const postGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.1, 10)
  const postMat = new THREE.MeshStandardMaterial({ color: 0x8a6f45, roughness: 1 })
  const B = TEST_COURSE_BOUND
  for (let i = -B; i <= B; i += 9) {
    for (const [x, z] of [[i, -B], [i, B], [-B, i], [B, i]] as const) {
      const p = new THREE.Mesh(postGeo, postMat)
      p.position.set(x, 0.55, z)
      p.castShadow = true
      scene.add(p)
    }
  }

  return { colliders }
}
