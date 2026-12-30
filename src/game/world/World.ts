import * as THREE from 'three'
import { CONFIG } from '../config'
import type { Quality } from '../../shared/session'
import { BRIDGES } from './bridges'
import { buildSky, type Sky } from './clouds'
import { buildChunkFabric, buildTreeMeshes } from './buildings'
import { buildingNetwork } from './BuildingNetwork'
import { buildOsmBuildingsForChunk } from './osmBuildings'
import { DISTRICTS, RIVER_HALF, SPAWN, tigrisX } from './districts'
import { LANDMARKS } from './landmarks'
import { buildAllLandmarks, type LandmarkInstance } from './landmarkBuilders'
import { ALL_MAIN_ROADS } from './roads'
import { makeBridgeDeckFloor, buildRoadMeshesForChunk, roadCollidersForChunk } from './roadMesh'
import { roadNetwork, toMapRoads } from './RoadNetwork'
import { getTerrain, groundAt, type Terrain } from './terrain'
import { buildTerrainChunkGeometry, terrainMaterial } from './terrainMesh'
import { buildWater } from './water'
import { applyHeightFog, setHeightFogDensity } from './heightFog'
import type { BoxCollider, Road, WorldMapData } from './types'

export interface World {
  terrain: Terrain
  colliders: BoxCollider[]
  roads: Road[]
  map: WorldMapData
  /** Physics floor height (terrain clamped to wade depth). */
  ground: (x: number, z: number, refY?: number) => number
  /** What a foot lands on at (x,z): asphalt or desert sand. */
  surfaceAt: (x: number, z: number, y?: number) => 'road' | 'sand'
  /** Vehicle surface at (x,z): asphalt, sand, dirt, grass or water. */
  surfaceKindAt: (x: number, z: number, y?: number) => import('../vehicle/surface').SurfaceKind
  /** Y of the water surface (the Tigris floods to sea level). */
  waterLevel: number
  /** Metres of water above the river bed at (x,z); 0 on dry land. */
  waterDepthAt: (x: number, z: number) => number
  /** Per-frame: stream chunks around the local player + peers, move the sun. */
  update: (fx: number, fz: number, peers?: ReadonlyArray<{ x: number; z: number }>) => void
  /** Switch view radius + fog for a quality tier. */
  setQuality: (q: Quality) => void
}

interface Chunk {
  cx: number
  cz: number
  key: string
  group: THREE.Group
  minX: number
  maxX: number
  minZ: number
  maxZ: number
  colliders: BoxCollider[]
  roads: Road[]
}

const CHUNK = CONFIG.world.chunkSize

// Height-fog density per tier (see heightFog.ts) — denser on weaker tiers,
// whose shorter view radius would otherwise pop streamed chunks in hard.
const QUALITY_VIEW: Record<Quality, { view: number; fogDensity: number }> = {
  high: { view: CONFIG.world.viewRadius, fogDensity: 0.00135 },
  balanced: { view: 800, fogDensity: 0.0017 },
  performance: { view: 540, fogDensity: 0.0022 },
}

let buildingMat: THREE.MeshStandardMaterial | null = null
function buildingMaterial(): THREE.MeshStandardMaterial {
  if (!buildingMat) buildingMat = applyHeightFog(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, metalness: 0 }))
  return buildingMat
}

/** Sky + sun lighting whose shadow frustum follows the player. */
function buildSkyAndSun(scene: THREE.Scene, shadows: boolean): THREE.DirectionalLight {
  scene.add(new THREE.HemisphereLight(0xd4e7ff, 0x9d8663, 1.05))
  const sun = new THREE.DirectionalLight(0xffe6bd, 2.25)
  sun.position.set(90, 160, 55)
  sun.castShadow = shadows
  if (shadows) {
    // Crisp directional shadows (renderer: PCFShadowMap + radius, Game.ts).
    // Frustum ±55 m around the player at 2048² ≈ 5.4 cm/texel — the old
    // ±90 m at 1024 on balanced was 17.6 cm/texel, the blurry mess.
    // Shadow lengths at this sun elevation are ≤0.65× object height, so
    // ±55 m covers everything legible in frame; the frustum follows the
    // player (snapped to 2 m steps in update) so there is no fixed edge.
    sun.shadow.mapSize.set(2048, 2048)
    const s = 55
    sun.shadow.camera.left = -s; sun.shadow.camera.right = s
    sun.shadow.camera.top = s; sun.shadow.camera.bottom = -s
    sun.shadow.camera.near = 50
    sun.shadow.camera.far = 360
    sun.shadow.bias = -0.0004
    // 0.03 (was 0.06): normalBias offsets the receiver sample along its
    // normal — 6 cm pushed samples clean off the character's limbs
    // (r≈3–7 cm at bodyScale), leaking shadows so he stayed lit inside
    // them. 3 cm still suppresses terrain acne at 5.4 cm texels with
    // the slightly deeper bias above.
    sun.shadow.normalBias = 0.03
    sun.shadow.radius = 2
  }
  scene.add(sun)
  scene.add(sun.target)
  return sun
}

function distToRect(px: number, pz: number, minX: number, maxX: number, minZ: number, maxZ: number): number {
  const dx = px < minX ? minX - px : px > maxX ? px - maxX : 0
  const dz = pz < minZ ? minZ - pz : pz > maxZ ? pz - maxZ : 0
  return Math.hypot(dx, dz)
}

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now())

/**
 * Real-scale Baghdad world with chunked streaming. Everything is generated
 * deterministically per 256 m chunk on demand: terrain, roads, bridges, city
 * fabric, trees, colliders. Only chunks around the active players exist as
 * meshes/colliders and are disposed as the player moves away.
 */
export function buildWorld(scene: THREE.Scene, opts: { shadows: boolean; quality?: Quality }): World {
  const seed = CONFIG.world.seed
  const terrain = getTerrain()
  scene.background = new THREE.Color(0x9fc6e2)
  // No scene.fog: volumetric height fog lives in the materials themselves
  // (heightFog.ts), density per quality tier.
  setHeightFogDensity(QUALITY_VIEW[opts.quality ?? 'high'].fogDensity)

  buildWater(scene)
  const sun = buildSkyAndSun(scene, opts.shadows)
  // Sky dome + volumetric clouds: the background is painted by the dome now,
  // so the flat clear colour stays only as a fallback behind it.
  const sky: Sky = buildSky(scene, sun.position.clone().sub(sun.target.position), opts.quality ?? 'high')

  // Map overhaul switch: with stripMap the world is bare terrain (no roads,
  // blocks, landmarks or bridges) so it loads instantly while the new map
  // generator is being written.
  const strip = CONFIG.world.stripMap

  // Landmarks are built once (a few hundred lightweight boxes) and their
  // groups toggle visibility with streaming; their colliders activate only
  // when a player is close.
  const landmarkWorld = strip ? { instances: [] as LandmarkInstance[], colliders: [] as BoxCollider[] } : buildAllLandmarks(scene, terrain)
  const landmarkColliders = landmarkWorld.colliders
  const landmarkInstances: LandmarkInstance[] = landmarkWorld.instances
  for (const l of landmarkInstances) l.group.visible = false

  const root = new THREE.Group()
  root.name = 'streamed-world'
  scene.add(root)

  const colliders: BoxCollider[] = []
  const roads: Road[] = []
  const chunks = new Map<string, Chunk>()
  const chunkLimit = Math.ceil(terrain.half / CHUNK) + 1

  let viewRadius = QUALITY_VIEW[opts.quality ?? 'high'].view
  let activeColliderRadius = CONFIG.world.colliderRadius
  let lastFx = NaN, lastFz = NaN
  let dirtyColliders = true
  let dirtyRoads = true
  let lastRoadX = NaN, lastRoadZ = NaN

  const buildChunk = (cx: number, cz: number): Chunk => {
    const key = `${cx},${cz}`
    const minX = cx * CHUNK, maxX = minX + CHUNK
    const minZ = cz * CHUNK, maxZ = minZ + CHUNK
    const group = new THREE.Group()
    group.name = `chunk-${cx}-${cz}`
    group.matrixAutoUpdate = false
    root.add(group)

    const chunkCols: BoxCollider[] = []
    const chunkRoads: Road[] = []

    // Terrain
    const tGeo = buildTerrainChunkGeometry(terrain, cx, cz, CHUNK)
    const tMesh = new THREE.Mesh(tGeo, terrainMaterial())
    tMesh.name = 'terrain'
    tMesh.castShadow = true
    tMesh.receiveShadow = true
    tMesh.matrixAutoUpdate = false
    group.add(tMesh)

    // Real OSM roads: streamed per chunk from the loaded network.
    const net = roadNetwork()
    if (net) {
      buildRoadMeshesForChunk(group, terrain, net, cx, cz)
      chunkCols.push(...roadCollidersForChunk(terrain, net, cx, cz))
    }

    // Real OSM buildings (42k mapped footprints, streamed per chunk). These
    // supersede the procedural district fabric wherever the set loaded —
    // procedural blocks would double up against the real footprints. They
    // are independent of `stripMap`, which only gates the procedural city.
    const bnet = buildingNetwork()
    if (bnet) {
      const osm = buildOsmBuildingsForChunk(terrain, bnet, cx, cz)
      if (osm) {
        chunkCols.push(...osm.colliders)
        if (!osm.builder.isEmpty) {
          const bMesh = new THREE.Mesh(osm.builder.build(), buildingMaterial())
          bMesh.name = 'osm-buildings'
          bMesh.castShadow = true
          bMesh.receiveShadow = true
          bMesh.matrixAutoUpdate = false
          group.add(bMesh)
        }
      }
    }

    if (!strip && !bnet) {
      // City fabric: buildings, tahrir ring, colliders, trees.
      const fabric = buildChunkFabric(terrain, cx, cz, seed)
      chunkCols.push(...fabric.colliders)
      if (!fabric.buildings.isEmpty) {
        const bMesh = new THREE.Mesh(fabric.buildings.build(), buildingMaterial())
        bMesh.name = 'city-buildings'
        bMesh.castShadow = true
        bMesh.receiveShadow = true
        bMesh.matrixAutoUpdate = false
        group.add(bMesh)
      }
      for (const tm of buildTreeMeshes(fabric.trees)) group.add(tm)
    }

    const chunk: Chunk = { cx, cz, key, group, minX, maxX, minZ, maxZ, colliders: chunkCols, roads: chunkRoads }
    chunks.set(key, chunk)
    return chunk
  }

  const disposeChunk = (chunk: Chunk) => {
    root.remove(chunk.group)
    chunk.group.traverse((o) => {
      if (o instanceof THREE.InstancedMesh) o.dispose()
      else if (o instanceof THREE.Mesh) o.geometry.dispose()
    })
    chunks.delete(chunk.key)
    dirtyColliders = true
    dirtyRoads = true
  }

  const focuses: Array<{ x: number; z: number }> = []

  const rebuildColliders = () => {
    colliders.length = 0
    const R = activeColliderRadius
    for (const chunk of chunks.values()) {
      let near = false
      for (const f of focuses) {
        if (distToRect(f.x, f.z, chunk.minX, chunk.maxX, chunk.minZ, chunk.maxZ) <= R + 2) { near = true; break }
      }
      if (!near) continue
      for (const c of chunk.colliders) {
        let keep = false
        for (const f of focuses) {
          if (c.maxX >= f.x - R && c.minX <= f.x + R && c.maxZ >= f.z - R && c.minZ <= f.z + R) { keep = true; break }
        }
        if (keep) colliders.push(c)
      }
    }
    for (const c of landmarkColliders) {
      let keep = false
      for (const f of focuses) {
        if (c.maxX >= f.x - R && c.minX <= f.x + R && c.maxZ >= f.z - R && c.minZ <= f.z + R) { keep = true; break }
      }
      if (keep) colliders.push(c)
    }
  }

  const rebuildRoads = () => {
    roads.length = 0
    const R = 420
    for (const chunk of chunks.values()) {
      let near = false
      for (const f of focuses) {
        if (distToRect(f.x, f.z, chunk.minX, chunk.maxX, chunk.minZ, chunk.maxZ) <= R) { near = true; break }
      }
      if (near) roads.push(...chunk.roads)
    }
  }

  const updateStreaming = (fx: number, fz: number, peers: ReadonlyArray<{ x: number; z: number }>) => {
    focuses.length = 0
    focuses.push({ x: fx, z: fz })
    for (const p of peers) focuses.push({ x: p.x, z: p.z })
    if (!Number.isFinite(lastFx) || Math.hypot(fx - lastFx, fz - lastFz) > 6) {
      lastFx = fx; lastFz = fz
      dirtyColliders = true
    }

    // Unload chunks outside the view radius (with hysteresis so border
    // chunks don't thrash as the player walks along a boundary).
    const dropR = viewRadius + CHUNK * 1.5
    for (const chunk of [...chunks.values()]) {
      let keep = false
      for (const f of focuses) {
        if (distToRect(f.x, f.z, chunk.minX, chunk.maxX, chunk.minZ, chunk.maxZ) <= dropR) { keep = true; break }
      }
      if (!keep) disposeChunk(chunk)
    }

    // Collect missing chunks inside the view radius, nearest first.
    const missing: Array<{ cx: number; cz: number; d: number }> = []
    const seen = new Set<string>()
    for (const f of focuses) {
      const c0x = Math.floor((f.x - viewRadius) / CHUNK), c1x = Math.floor((f.x + viewRadius) / CHUNK)
      const c0z = Math.floor((f.z - viewRadius) / CHUNK), c1z = Math.floor((f.z + viewRadius) / CHUNK)
      for (let cz = c0z; cz <= c1z; cz++) {
        for (let cx = c0x; cx <= c1x; cx++) {
          if (Math.abs(cx) > chunkLimit || Math.abs(cz) > chunkLimit) continue
          const key = `${cx},${cz}`
          if (chunks.has(key) || seen.has(key)) continue
          const d = distToRect(f.x, f.z, cx * CHUNK, cx * CHUNK + CHUNK, cz * CHUNK, cz * CHUNK + CHUNK)
          if (d > viewRadius) continue
          seen.add(key)
          missing.push({ cx, cz, d })
        }
      }
    }
    if (missing.length) {
      missing.sort((a, b) => a.d - b.d)
      const t0 = now()
      let built = 0
      for (const m of missing) {
        buildChunk(m.cx, m.cz)
        built++
        dirtyColliders = true
        dirtyRoads = true
        // Budget per frame: at least one chunk, a second only when quick.
        if (built >= 2 || now() - t0 > 6) break
      }
    }

    // Landmarks: show when any focus is close enough to see them through fog.
    for (const l of landmarkInstances) {
      let vis = false
      for (const f of focuses) {
        if (Math.hypot(f.x - l.def.x, f.z - l.def.z) <= viewRadius + l.def.reserve + 260) { vis = true; break }
      }
      l.group.visible = vis
    }

    if (dirtyColliders) { rebuildColliders(); dirtyColliders = false }
    if (dirtyRoads || !Number.isFinite(lastRoadX) || Math.hypot(fx - lastRoadX, fz - lastRoadZ) > 40) {
      lastRoadX = fx; lastRoadZ = fz
      rebuildRoads()
      dirtyRoads = false
    }
  }

  // Pre-build the spawn neighbourhood synchronously so the first frame is full.
  const scx = Math.floor(SPAWN.x / CHUNK), scz = Math.floor(SPAWN.z / CHUNK)
  for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) buildChunk(scx + dx, scz + dz)

  /**
   * Road ribbons are drawn above the terrain (per kind, see roadSurfaceLift),
   * so the physics floor has to include them — otherwise feet sink through the
   * asphalt. Only the chunk a point falls in can cover it (road pieces are
   * clipped per chunk), so this is one map lookup plus a few segment tests.
   * Where roads overlap the highest ribbon is the one you stand on. Bridge
   * decks are excluded: they carry their own box colliders.
   */
  const roadLiftAt = (x: number, z: number): number => {
    const net = roadNetwork()
    return net ? net.liftAt(x, z) : 0
  }

  // Bridge decks are absolute surfaces (they can be far above the ground, or
  // over the Tigris), so they carry their own floor sampler. Decks can stack
  // — parallel carriageways, ramps over a deck — and the sampler returns the
  // highest deck at or below the body, so standing on a lower span is not
  // swallowed by the one overhead (and walking under a bridge passes, because
  // a deck above the body is a ceiling, not a floor).
  const netForDecks = roadNetwork()
  const bridgeDeckAt = netForDecks ? makeBridgeDeckFloor(terrain, netForDecks) : () => -Infinity

  const ground = (x: number, z: number, refY = Infinity) => {
    const base = groundAt(terrain, x, z) + roadLiftAt(x, z)
    const deck = bridgeDeckAt(x, z, refY)
    return deck > base ? deck : base
  }
  // Standing on a bridge deck counts as road (the deck is NOT part of the
  // ribbon lift, and over the river the ground below it reads as water/sand).
  const onDeck = (x: number, z: number, y?: number) => y !== undefined && bridgeDeckAt(x, z, y) > groundAt(terrain, x, z) + 0.4
  const surfaceAt = (x: number, z: number, y?: number): 'road' | 'sand' =>
    (roadLiftAt(x, z) > 0 || onDeck(x, z, y) ? 'road' : 'sand')
  /**
   * The surface a tyre is rolling on. Roads built from the OSM network are
   * asphalt (their class sets no separate material), open terrain is sand,
   * and standing water is water. A car's own tractionLossMult decides how
   * much each one costs it (see vehicle/surface.ts).
   */
  const surfaceKindAt = (x: number, z: number, y?: number): import('../vehicle/surface').SurfaceKind => {
    if (onDeck(x, z, y)) return 'asphalt' // a bridge deck is a road, not the river under it
    if (terrain.meshHeightAt(x, z) < CONFIG.world.seaLevel - 0.35) return 'water'
    return roadLiftAt(x, z) > 0 ? 'asphalt' : 'sand'
  }
  const waterLevel = CONFIG.world.seaLevel
  const waterDepthAt = (x: number, z: number): number =>
    Math.max(0, waterLevel - terrain.meshHeightAt(x, z))
  setHeightFogDensity(QUALITY_VIEW[opts.quality ?? 'high'].fogDensity)

  // HUD maps draw the real network's major roads (and nothing procedural).
  const netRoads = roadNetwork()
  const mapRoads = netRoads ? toMapRoads(netRoads) : []

  const map: WorldMapData = {
    colliders,
    roads: mapRoads as unknown as Road[],
    mainRoads: mapRoads as unknown as Road[],
    districts: DISTRICTS,
    landmarks: strip ? [] : LANDMARKS.map((l) => ({ name: l.name, x: l.x, z: l.z, district: l.district, label: l.label, reserve: l.reserve })),
    spawn: SPAWN,
    half: terrain.half,
    raster: null,
    rasterHalf: terrain.half,
    tigrisX,
    riverHalf: RIVER_HALF,
    terrain,
  }

  updateStreaming(SPAWN.x, SPAWN.z, [])

  return {
    terrain,
    colliders,
    roads,
    map,
    ground,
    surfaceAt,
    surfaceKindAt,
    waterLevel,
    waterDepthAt,
    update(fx: number, fz: number, peers: ReadonlyArray<{ x: number; z: number }> = []) {
      sky.update(fx, fz, now() / 1000)
      // Snap the sun shadow target to 2 m steps so texels don't shimmer.
      const tx = Math.round(fx / 2) * 2
      const tz = Math.round(fz / 2) * 2
      sun.target.position.set(tx, 0, tz)
      sun.position.set(tx + 90, 160, tz + 55)
      sun.target.updateMatrixWorld()
      updateStreaming(fx, fz, peers)
    },
    setQuality(q: Quality) {
      const cfg = QUALITY_VIEW[q]
      viewRadius = cfg.view
      setHeightFogDensity(cfg.fogDensity)
      sky.setQuality(q)
      dirtyColliders = true
      lastFx = NaN
    },
  }
}
