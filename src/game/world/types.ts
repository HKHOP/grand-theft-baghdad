/** Data-only world description shared by physics, HUD maps and the mesh builders. */
import type { Terrain } from './terrain'


/** Oriented rectangular footprint (rotation about Y). Local +X is the "left"
 *  axis (cos yaw, -sin yaw), local +Z the "forward" axis (sin yaw, cos yaw) —
 *  the same convention as cars. */
export interface ObbFootprint {
  cx: number; cz: number
  /** Half extent along local +X (left) and local +Z (forward). */
  hw: number; hl: number
  yaw: number
}

export interface BoxCollider {
  minX: number; maxX: number; minZ: number; maxZ: number
  /** Top surface height in metres (world Y). Characters can stand on tops. */
  height: number
  /** Underside height in metres (defaults to 0). Bridges/decks use this so you
   *  can wade underneath; buildings just bury their base below the terrain. */
  base?: number
  /** What the box represents — drives radar/map colours and grouping. */
  kind?: 'building' | 'landmark' | 'prop' | 'stair' | 'bridge' | 'wall' | 'tree'
  /** Paint colour used by the procedural mesh builder. */
  color?: number
  /** Optional rotated footprint (cars). When present minX/maxX/minZ/maxZ are
   *  its tight bounding AABB (used for broadphase/map) and all collision tests
   *  use the exact oriented box instead. */
  obb?: ObbFootprint
}

export type RoadKind = 'highway' | 'ring' | 'arterial' | 'street' | 'alley' | 'bridge' | 'runway' | 'path'

export interface Road {
  name: string
  kind: RoadKind
  /** Width of the drivable/usable band in metres. */
  width: number
  /** Polyline in world XZ. Bridges are straight segments across the river. */
  points: Array<[number, number]>
  /** Districts the road belongs to (for map styling). */
  district?: string
}

export type DistrictStyle = 'old' | 'dense' | 'midrise' | 'modern' | 'villa' | 'park' | 'civic' | 'airport' | 'bazaar'

export interface DistrictDef {
  id: string
  /** Display name used by HUD location script, radar and pause map. */
  name: string
  x: number
  z: number
  radius: number
  /** Characteristic ground elevation above sea level (metres). */
  elevation: number
  style: DistrictStyle
  /** Street grid spacing in metres (kerb-to-kerb cell size). */
  block: number
  /** Street grid rotation (radians). */
  angle: number
  /** Descriptive line for the pause map / brief. */
  blurb: string
  /** Relative density of generated buildings (0..1). */
  density: number
  /** Lots per grid cell side (optional override; defaults by style). */
  lots?: number
}

export interface SpawnPoint { x: number; z: number; yaw: number }

export interface Zone {
  name: string
  minX: number; maxX: number; minZ: number; maxZ: number
}

/** Everything the 2D HUD maps and pause menu need — no Three.js objects. */
export interface WorldMapData {
  /** Live colliders near the active players (mutated by streaming). */
  colliders: BoxCollider[]
  /** Live road pieces near the active players (mutated by streaming; radar). */
  roads: Road[]
  /** Every explicit highway/arterial/bridge/runway (full-city network). */
  mainRoads: Road[]
  districts: DistrictDef[]
  landmarks: Array<{ name: string; x: number; z: number; district: string; label?: string; reserve?: number }>
  spawn: SpawnPoint
  /** Half-extent of the terrain around the origin (metres). */
  half: number
  /** Pre-rendered top-down city/roads image (null headless). */
  raster: HTMLCanvasElement | null
  /** World-space extent covered by `raster` (centred on origin). */
  rasterHalf: number
  /** Tigris centreline sample function (for water checks/labels). */
  tigrisX: (z: number) => number
  riverHalf: number
  /** Analytic terrain (buildings/grids/terrain shading at high map zoom). */
  terrain?: Terrain
}
