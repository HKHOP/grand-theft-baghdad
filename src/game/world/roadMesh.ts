import * as THREE from 'three'
import type { BridgeDef } from './bridges'
import { MeshBuilder, plainMat } from './geometry'
import type { Terrain } from './terrain'
import type { BoxCollider, Road, RoadKind } from './types'

const ROAD_COLORS: Record<RoadKind, number> = {
  highway: 0x565b63,
  ring: 0x585d65,
  arterial: 0x5c6169,
  street: 0x666a71,
  alley: 0x6b6e74,
  bridge: 0x5a5f66,
  runway: 0x8e9296,
  path: 0xae9f85,
}

const DASH_KINDS = new Set<RoadKind>(['highway', 'ring', 'arterial', 'bridge', 'runway'])

/** Base vertical lift of road ribbons above the terrain triangles (m). */
const ROAD_BASE_LIFT = 0.1

/**
 * Extra lift per road kind, so crossing ribbons never sit on the same plane.
 * Two coplanar road quads z-fight: the darker kind wins in bands and the road
 * turns into a blotchy mesh. Stacking by importance also reads correctly —
 * the highway passes over the street, not under it.
 */
export const ROAD_KIND_LIFT: Record<RoadKind, number> = {
  path: 0.0,
  alley: 0.006,
  street: 0.012,
  arterial: 0.018,
  ring: 0.024,
  bridge: 0.030,
  runway: 0.036,
  highway: 0.042,
}
const MAX_KIND_LIFT = 0.042
/** Markings sit this far above their own ribbon, always under the next kind. */
const MARK_LIFT = 0.003

/** Highest road ribbon above the terrain — the physics floor uses this. */
export const ROAD_LIFT = ROAD_BASE_LIFT + MAX_KIND_LIFT

/** Stable per-road tie-break (0…3 mm) so two same-kind roads that cross
 *  don't share a plane either. Identical roads hash alike, which is fine —
 *  the same geometry at the same depth renders the same. */
function roadTieBreak(name: string): number {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0
  return (h % 3) * 0.0015
}

/** Drawn height of a road's ribbon above the terrain (m). */
export function roadSurfaceLift(kind: RoadKind, name = ''): number {
  return ROAD_BASE_LIFT + (ROAD_KIND_LIFT[kind] ?? 0) + roadTieBreak(name)
}

const SAMPLE_STEP = 4

let roadMat: THREE.MeshStandardMaterial | null = null
let markMat: THREE.MeshStandardMaterial | null = null
export function roadMaterial(): THREE.MeshStandardMaterial {
  if (!roadMat) {
    roadMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 1, metalness: 0,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    })
  }
  return roadMat
}
export function markingMaterial(): THREE.MeshStandardMaterial {
  if (!markMat) {
    markMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 1, metalness: 0,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    })
  }
  return markMat
}

function groundY(terrain: Terrain, x: number, z: number, lift: number): number {
  return terrain.meshHeightAt(x, z) + lift
}

/** One quad strip segment between two centreline samples, subdivided across the width. */
function ribbon(
  b: MeshBuilder, terrain: Terrain,
  x0: number, z0: number, x1: number, z1: number,
  hw: number, lift: number, color: number,
) {
  const dx = x1 - x0, dz = z1 - z0
  const len = Math.hypot(dx, dz)
  if (len < 1e-4) return
  const sx = (-dz / len) * hw, sz = (dx / len) * hw
  const cols = hw >= 9 ? 4 : hw >= 4 ? 2 : 1
  for (let c = 0; c < cols; c++) {
    const s0 = -1 + (2 * c) / cols, s1 = -1 + (2 * (c + 1)) / cols
    const ax = x0 + sx * s0, az = z0 + sz * s0
    const bx = x1 + sx * s0, bz = z1 + sz * s0
    const cx = x1 + sx * s1, cz = z1 + sz * s1
    const ex = x0 + sx * s1, ez = z0 + sz * s1
    // Wound a → e → c → b so the face normal points up (+Y); the other
    // order faces down and gets culled from above.
    b.quad(
      ax, groundY(terrain, ax, az, lift), az,
      ex, groundY(terrain, ex, ez, lift), ez,
      cx, groundY(terrain, cx, cz, lift), cz,
      bx, groundY(terrain, bx, bz, lift), bz,
      color, 1, 0, 1, 0,
    )
  }
}

/** Round joint cap (fan) so bends in a road have no wedge gaps. */
function jointCap(b: MeshBuilder, terrain: Terrain, cx: number, cz: number, r: number, lift: number, color: number) {
  const cy = groundY(terrain, cx, cz, lift)
  const seg = r > 8 ? 14 : 8
  let px = cx + r, pz = cz
  let py = groundY(terrain, px, pz, lift)
  for (let k = 1; k <= seg; k++) {
    const a = (k / seg) * Math.PI * 2
    const nx = cx + Math.cos(a) * r, nz = cz + Math.sin(a) * r
    const ny = groundY(terrain, nx, nz, lift)
    b.tri(cx, cy, cz, nx, ny, nz, px, py, pz, color, 1, 0, 1, 0)
    px = nx; py = ny; pz = nz
  }
}

/**
 * Build the drawn road meshes for one streamed chunk: draped ribbons that
 * follow the terrain, dashed centre markings, kerb-level joint caps.
 * Returns the meshes it added to `parent` (empty if there are no roads).
 */
export function buildRoadMeshesForChunk(parent: THREE.Object3D, terrain: Terrain, roads: readonly Road[]): THREE.Mesh[] {
  const added: THREE.Mesh[] = []
  const b = new MeshBuilder()
  const dashes = new MeshBuilder()

  for (const road of roads) {
    if (road.kind === 'bridge') continue
    const lift = roadSurfaceLift(road.kind, road.name)
    const color = ROAD_COLORS[road.kind]
    const hw = road.width / 2
    const isRunway = road.kind === 'runway'
    const dashLen = isRunway ? 30 : road.kind === 'highway' || road.kind === 'ring' ? 5 : 4.2
    const period = isRunway ? 52 : road.kind === 'highway' || road.kind === 'ring' ? 15 : 12
    const dashHw = isRunway ? 0.45 : 0.18
    let carry = 0
    for (let i = 0; i + 1 < road.points.length; i++) {
      const [x0, z0] = road.points[i]
      const [x1, z1] = road.points[i + 1]
      const segLen = Math.hypot(x1 - x0, z1 - z0)
      if (segLen < 1e-3) continue
      const n = Math.max(1, Math.ceil(segLen / SAMPLE_STEP))
      for (let k = 0; k < n; k++) {
        const t0 = k / n, t1 = (k + 1) / n
        ribbon(b, terrain, x0 + (x1 - x0) * t0, z0 + (z1 - z0) * t0, x0 + (x1 - x0) * t1, z0 + (z1 - z0) * t1, hw, lift, color)
      }
      if (DASH_KINDS.has(road.kind)) {
        let d = carry
        while (d + dashLen <= segLen) {
          const a = d / segLen, e = (d + dashLen) / segLen
          ribbon(dashes, terrain, x0 + (x1 - x0) * a, z0 + (z1 - z0) * a, x0 + (x1 - x0) * e, z0 + (z1 - z0) * e, dashHw, lift + MARK_LIFT, isRunway ? 0xe4dfcf : 0xd8d2bc)
          d += period
        }
        carry = d - segLen
      }
    }
    for (const [jx, jz] of road.points) jointCap(b, terrain, jx, jz, hw, lift, color)
  }

  if (!b.isEmpty) {
    const mesh = new THREE.Mesh(b.build(), roadMaterial())
    mesh.name = 'roads'
    mesh.receiveShadow = true
    mesh.matrixAutoUpdate = false
    parent.add(mesh)
    added.push(mesh)
  }
  if (!dashes.isEmpty) {
    const mesh = new THREE.Mesh(dashes.build(), markingMaterial())
    mesh.name = 'road-markings'
    mesh.receiveShadow = true
    mesh.matrixAutoUpdate = false
    parent.add(mesh)
    added.push(mesh)
  }
  return added
}

const BRIDGE_DECK = 0x55595e
const BRIDGE_STONE = 0xc7b99f
const BRIDGE_SINK = 0.5
const PIER_SPACING = 90

/**
 * One streamed chunk's slice of every bridge it overlaps: deck slab, girder,
 * parapets, piers, lane dashes and matching colliders. Slices meet flush at
 * chunk borders, so bridges stream like any other chunk content.
 */
export function buildBridgePiecesForChunk(
  parent: THREE.Object3D, colliders: BoxCollider[],
  bridges: readonly BridgeDef[], minX: number, maxX: number, minZ: number, maxZ: number,
): Road[] {
  const roadPieces: Road[] = []
  for (const b of bridges) {
    const hw = b.width / 2
    if (b.z + hw < minZ || b.z - hw > maxZ) continue
    const sx0 = Math.max(b.westX, minX), sx1 = Math.min(b.eastX, maxX)
    const len = sx1 - sx0
    if (len < 0.5) continue
    const cx = (sx0 + sx1) / 2
    const group = new THREE.Group()
    group.name = `${b.id}-bridge`
    group.matrixAutoUpdate = false
    parent.add(group)

    const deckMat = plainMat(BRIDGE_DECK, { rough: 0.95 })
    const deck = new THREE.Mesh(new THREE.BoxGeometry(len, BRIDGE_SINK, b.width), deckMat)
    deck.position.set(cx, b.elevation - BRIDGE_SINK / 2, b.z)
    deck.receiveShadow = true
    deck.castShadow = true
    group.add(deck)

    const girder = new THREE.Mesh(new THREE.BoxGeometry(len, 0.8, b.width * 0.82), plainMat(0x8c8578, { rough: 1 }))
    girder.position.set(cx, b.elevation - BRIDGE_SINK - 0.4, b.z)
    group.add(girder)

    const stoneMat = plainMat(BRIDGE_STONE, { rough: 0.95 })
    const railW = 0.5
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 1.2, railW), stoneMat)
      rail.position.set(cx, b.elevation + 0.6, b.z + s * (hw - railW / 2))
      rail.castShadow = true; rail.receiveShadow = true
      group.add(rail)
    }

    // Piers at globally aligned positions (each pier belongs to the chunk
    // containing its centre so adjacent chunks don't double-build it).
    for (let px = b.westX + PIER_SPACING * 0.45; px < b.eastX; px += PIER_SPACING) {
      if (px < minX || px >= maxX) continue
      const pier = new THREE.Mesh(new THREE.BoxGeometry(3.2, 10.5, b.width * 0.72), stoneMat)
      pier.position.set(px, b.elevation - BRIDGE_SINK - 5.25, b.z)
      group.add(pier)
      colliders.push({
        minX: px - 1.6, maxX: px + 1.6, minZ: b.z - b.width * 0.36, maxZ: b.z + b.width * 0.36,
        height: b.elevation - BRIDGE_SINK + 0.5, base: -5.6, kind: 'bridge', color: BRIDGE_STONE,
      })
    }

    // Lane dashes flat on the deck.
    const dashGeo = new THREE.BoxGeometry(4.5, 0.02, 0.22)
    const dashMat = plainMat(0xd8d2bc, { rough: 1 })
    const lanes = hw > 12 ? [-hw * 0.5, 0, hw * 0.5] : [-hw * 0.45, hw * 0.45]
    for (let x = b.westX + 6; x < b.eastX - 6; x += 12) {
      if (x < sx0 || x > sx1 - 4.5) continue
      for (const off of lanes) {
        const d = new THREE.Mesh(dashGeo, dashMat)
        d.position.set(x + 2.25, b.elevation + 0.012, b.z + off)
        group.add(d)
      }
    }

    // Colliders: deck slab + both parapets.
    colliders.push({
      minX: sx0, maxX: sx1, minZ: b.z - hw, maxZ: b.z + hw,
      height: b.elevation, base: b.elevation - BRIDGE_SINK, kind: 'bridge', color: BRIDGE_DECK,
    })
    for (const s of [-1, 1]) {
      const pz = s < 0 ? b.z - hw : b.z + hw - railW
      colliders.push({
        minX: sx0, maxX: sx1, minZ: pz, maxZ: pz + railW,
        height: b.elevation + 1.2, base: b.elevation - BRIDGE_SINK, kind: 'bridge', color: BRIDGE_STONE,
      })
    }
    roadPieces.push({ name: b.name, kind: 'bridge', width: b.width, points: [[sx0, b.z], [sx1, b.z]] })
  }
  return roadPieces
}
