import type { Road, WorldMapData } from '../world/types'
import { districtHasLocalGrid, streetWidth } from '../world/roads'
import { buildChunkMapFeatures, type ChunkMapFeatures } from '../world/buildings'
import { mapTerrainColor } from '../world/raster'

export interface WorldMapPeer {
  x: number
  z: number
  color: number
  name?: string
}

/** Pan/zoom state of the pause map. `zoom` 1 = whole city fits the panel. */
export interface WorldMapCamera {
  cx: number
  cz: number
  zoom: number
}

export interface WorldMapView {
  x: number
  z: number
  yaw: number
  peers: WorldMapPeer[]
  /** Optional pan/zoom; defaults to the whole-city view. */
  camera?: WorldMapCamera
}

export interface WorldMapDrawResult {
  zoom: number
  scale: number
  /** True while high-detail chunks are still being generated (redraw next frame). */
  pending: boolean
}

export const MAP_MIN_ZOOM = 1
export const MAP_MAX_ZOOM = 64

const BG = '#0b1116'
const WORLD_BORDER = 'rgba(40, 32, 20, 0.65)'
const FONT = '-apple-system, "Segoe UI", Roboto, Arial, sans-serif'
const CHUNK = 256

// Vector cartography palette (light parchment/GTA-style so streets and water
// stay legible at every zoom instead of upscaling a tiny full-city bitmap).
const FALLBACK_LAND = '#cabf9e'
const FALLBACK_DISTRICT = '#cfc09e'
const GRID_CASING = 'rgba(94, 82, 63, 0.55)'
const GRID_STREET = '#f0e9d9'
const GRID_PARK = '#d9caa6'
const ROAD_CASING = 'rgba(58, 48, 36, 0.62)'
const ROAD_FILL: Record<string, string> = {
  highway: '#f5e3ac', ring: '#f5e3ac', arterial: '#f8f3e6', street: '#f0e9d9',
  alley: '#f0e9d9', bridge: '#f6efdf', runway: '#dedcd2', path: '#d9c8a4',
}
const ROAD_ORDER = ['path', 'alley', 'street', 'arterial', 'highway', 'ring', 'runway', 'bridge']
const RIVER_LAYERS: ReadonlyArray<readonly [number, string]> = [
  [1.02, '#90becd'], [0.94, '#6caac2'], [0.8, '#4f95b3'], [0.58, '#3f86a7'],
]
const BUILDING_FILLS = ['#c4b79e', '#bcae94', '#b3a388', '#a59479']
const BUILDING_INK = 'rgba(70, 56, 38, 0.5)'
const TREE_FILL = 'rgba(96, 136, 74, 0.8)'
const GRID_LINE = 'rgba(64, 52, 34, 0.09)'
const INK = 'rgba(16, 12, 6, 0.88)'
const CREAM = 'rgba(252, 247, 234, 0.94)'

/** Buildings/trees only become legible once a metre spans enough pixels. */
const BUILDING_MIN_SCALE = 0.16
/** Detail chunks generated per redraw so zooming/panning never blocks a frame. */
const FEATURE_CHUNKS_PER_FRAME = 8

const hex = (c: number) => `#${(c & 0xffffff).toString(16).padStart(6, '0')}`
const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)

/** Pixels per metre when the whole ±half world fits the canvas (zoom = 1). */
export function mapBaseScale(cssW: number, cssH: number, half: number): number {
  const pad = 14
  return Math.max(0.00001, Math.min((cssW - pad * 2) / (2 * half), (cssH - pad * 2) / (2 * half)))
}

/**
 * Clamp a camera so the map never slides off the panel: when the world is
 * larger than the viewport the centre stays within the map bounds; when it
 * is smaller on an axis the map stays centred on that axis.
 */
export function clampMapCamera(
  cam: WorldMapCamera, cssW: number, cssH: number, half: number,
): WorldMapCamera {
  const zoom = clamp(cam.zoom, MAP_MIN_ZOOM, MAP_MAX_ZOOM)
  const scale = mapBaseScale(cssW, cssH, half) * zoom
  const maxCx = Math.max(0, half - cssW / 2 / scale)
  const maxCz = Math.max(0, half - cssH / 2 / scale)
  return {
    zoom,
    cx: clamp(cam.cx, -maxCx, maxCx),
    cz: clamp(cam.cz, -maxCz, maxCz),
  }
}

// --- Cached procedural terrain layer ---------------------------------------
interface TerrainLayer {
  canvas: HTMLCanvasElement
  x0: number; z0: number; x1: number; z1: number
  scale: number
}
let terrainLayer: TerrainLayer | null = null

/**
 * Analytic terrain painted into an offscreen canvas covering a padded region
 * around the view, cached so panning only re-bakes when it leaves the margin.
 * Resolution is bounded (160 px long side): terrain colours are smooth noise
 * and district pads, while rivers/streets/buildings are drawn as crisp vectors.
 */
function getTerrainLayer(
  map: WorldMapData, scale: number, vx0: number, vz0: number, vx1: number, vz1: number,
): TerrainLayer | null {
  if (!map.terrain || typeof document === 'undefined') return null
  const half = map.half
  const tol = 1e-9
  if (
    terrainLayer && Math.abs(terrainLayer.scale - scale) < tol &&
    vx0 >= terrainLayer.x0 - 0.5 && vx1 <= terrainLayer.x1 + 0.5 &&
    vz0 >= terrainLayer.z0 - 0.5 && vz1 <= terrainLayer.z1 + 0.5
  ) return terrainLayer

  const x0 = clamp(vx0 - (vx1 - vx0) * 0.35, -half, half)
  const x1 = clamp(vx1 + (vx1 - vx0) * 0.35, -half, half)
  const z0 = clamp(vz0 - (vz1 - vz0) * 0.35, -half, half)
  const z1 = clamp(vz1 + (vz1 - vz0) * 0.35, -half, half)
  const w = Math.max(1, x1 - x0), h = Math.max(1, z1 - z0)
  const maxDim = 160
  const bw = Math.max(8, Math.round(w >= h ? maxDim : (maxDim * w) / h))
  const bh = Math.max(8, Math.round(h >= w ? maxDim : (maxDim * h) / w))
  const canvas = document.createElement('canvas')
  canvas.width = bw
  canvas.height = bh
  const c = canvas.getContext('2d')
  if (!c) return null
  const img = c.createImageData(bw, bh)
  const data = img.data
  const seed = map.terrain.seed
  for (let j = 0; j < bh; j++) {
    const z = z0 + ((j + 0.5) / bh) * h
    for (let i = 0; i < bw; i++) {
      const x = x0 + ((i + 0.5) / bw) * w
      const [r, g, b] = mapTerrainColor(x, z, seed)
      const k = (j * bw + i) * 4
      data[k] = r; data[k + 1] = g; data[k + 2] = b; data[k + 3] = 255
    }
  }
  c.putImageData(img, 0, 0)
  terrainLayer = { canvas, x0, z0, x1, z1, scale }
  return terrainLayer
}

// --- Cached per-chunk building/tree footprints ------------------------------
const featureCache = new Map<string, ChunkMapFeatures>()
const featureInFlight = new Set<string>()

function getCachedFeatures(seed: number, cx: number, cz: number): ChunkMapFeatures | null {
  return featureCache.get(`${seed}:${cx},${cz}`) ?? null
}

function ensureFeatures(map: WorldMapData, cx: number, cz: number): { features: ChunkMapFeatures | null; generated: boolean } {
  const terrain = map.terrain
  if (!terrain) return { features: null, generated: false }
  const seed = terrain.seed
  const key = `${seed}:${cx},${cz}`
  const hit = featureCache.get(key)
  if (hit) return { features: hit, generated: false }
  if (featureInFlight.has(key)) return { features: null, generated: false }
  featureInFlight.add(key)
  const features = buildChunkMapFeatures(terrain, cx, cz, seed)
  featureInFlight.delete(key)
  if (featureCache.size > 4000) featureCache.clear()
  featureCache.set(key, features)
  return { features, generated: true }
}

// --- Small drawing helpers ---------------------------------------------------
type BBox = [number, number, number, number]
const roadBBoxes = new WeakMap<Road, BBox>()

function bboxOf(road: Road): BBox {
  let b = roadBBoxes.get(road)
  if (!b) {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity
    for (const [x, z] of road.points) {
      if (x < x0) x0 = x; if (x > x1) x1 = x
      if (z < z0) z0 = z; if (z > z1) z1 = z
    }
    b = [x0, x1, z0, z1]
    roadBBoxes.set(road, b)
  }
  return b
}

function gridStepFor(scale: number): number {
  const steps = [250, 500, 1000, 2000, 5000, 10000, 20000]
  for (const s of steps) if (s * scale >= 70) return s
  return 20000
}

function scaleBarFor(scale: number): { label: string; px: number } {
  const opts: Array<[number, string]> = [
    [20000, '20 km'], [10000, '10 km'], [5000, '5 km'], [2000, '2 km'], [1000, '1 km'],
    [500, '500 m'], [200, '200 m'], [100, '100 m'], [50, '50 m'], [20, '20 m'],
  ]
  for (const [m, label] of opts) {
    const px = m * scale
    if (px <= 190) return { label, px }
  }
  return { label: '20 m', px: 20 * scale }
}

interface LabelBox { x0: number; y0: number; x1: number; y1: number }

/**
 * Full-city tactical map for the pause menu MAP tab (2D canvas, no Three.js).
 * North is −Z (up). Resolution-independent: terrain is baked analytically for
 * the visible window, while street grids, river bands, the main road network,
 * landmarks, and (once zoomed in) real building footprints/trees from the
 * world generator are drawn as crisp vectors. Pan/zoom gesture handling lives
 * in PauseMenu.
 */
export function drawWorldMap(canvas: HTMLCanvasElement, map: WorldMapData, view: WorldMapView): WorldMapDrawResult | undefined {
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  const cssW = canvas.clientWidth
  const cssH = canvas.clientHeight
  if (cssW < 8 || cssH < 8) return undefined
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const bw = Math.round(cssW * dpr)
  const bh = Math.round(cssH * dpr)
  if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.globalAlpha = 1
  ctx.setLineDash([])
  ctx.imageSmoothingEnabled = true
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.clearRect(0, 0, cssW, cssH)
  ctx.fillStyle = BG
  ctx.fillRect(0, 0, cssW, cssH)

  const half = map.half
  const cam = clampMapCamera(
    { cx: view.camera?.cx ?? 0, cz: view.camera?.cz ?? 0, zoom: view.camera?.zoom ?? 1 },
    cssW, cssH, half,
  )
  const zoom = cam.zoom
  const scale = mapBaseScale(cssW, cssH, half) * zoom
  const ccx = cssW / 2, ccy = cssH / 2
  const sx = (x: number) => ccx + (x - cam.cx) * scale
  const sy = (z: number) => ccy + (z - cam.cz) * scale
  const vx0 = cam.cx - ccx / scale, vx1 = cam.cx + ccx / scale
  const vz0 = cam.cz - ccy / scale, vz1 = cam.cz + ccy / scale
  const onScreen = (x: number, z: number, pad: number) => {
    const px = sx(x), py = sy(z)
    return px >= -pad && px <= cssW + pad && py >= -pad && py <= cssH + pad
  }
  const rectVisible = (x0: number, x1: number, z0: number, z1: number, pad: number) =>
    !(x1 < vx0 - pad || x0 > vx1 + pad || z1 < vz0 - pad || z0 > vz1 + pad)

  // ===== Clipped map content ==============================================
  ctx.save()
  ctx.beginPath()
  ctx.rect(sx(-half), sy(-half), 2 * half * scale, 2 * half * scale)
  ctx.clip()

  // 1. Terrain --------------------------------------------------------------
  const terrain = map.terrain
  const layer = terrain ? getTerrainLayer(map, scale, vx0, vz0, vx1, vz1) : null
  if (terrain && layer) {
    ctx.imageSmoothingEnabled = true
    ctx.drawImage(layer.canvas, sx(layer.x0), sy(layer.z0), (layer.x1 - layer.x0) * scale, (layer.z1 - layer.z0) * scale)
  } else {
    // Headless / no-terrain fallback: flat land + district discs.
    ctx.fillStyle = FALLBACK_LAND
    ctx.fillRect(sx(-half), sy(-half), 2 * half * scale, 2 * half * scale)
    for (const d of map.districts) {
      if (!rectVisible(d.x - d.radius, d.x + d.radius, d.z - d.radius, d.z + d.radius, 0)) continue
      ctx.fillStyle = d.style === 'park' ? '#96b57b' : d.style === 'airport' ? '#bdbcb2' : FALLBACK_DISTRICT
      ctx.beginPath()
      ctx.arc(sx(d.x), sy(d.z), d.radius * scale, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // 2. District local street grids (vector, clipped to each district disc) --
  for (const d of map.districts) {
    if (!districtHasLocalGrid(d) || d.style === 'airport') continue
    const R = d.radius * 0.93
    if (!rectVisible(d.x - R, d.x + R, d.z - R, d.z + R, 0)) continue
    const step = d.style === 'park' ? d.block * 1.7 : d.block
    const wpx = streetWidth(d.style) * scale
    const cos = Math.cos(d.angle), sin = Math.sin(d.angle)
    // Viewport corners in district-local (u,v) frame.
    let uMin = Infinity, uMax = -Infinity, vMin = Infinity, vMax = -Infinity
    for (const [qx, qz] of [[vx0, vz0], [vx1, vz0], [vx1, vz1], [vx0, vz1]] as const) {
      const dx = qx - d.x, dz = qz - d.z
      const u = dx * cos + dz * sin, v = -dx * sin + dz * cos
      if (u < uMin) uMin = u; if (u > uMax) uMax = u
      if (v < vMin) vMin = v; if (v > vMax) vMax = v
    }
    ctx.save()
    ctx.beginPath()
    ctx.arc(sx(d.x), sy(d.z), R * scale, 0, Math.PI * 2)
    ctx.clip()
    ctx.beginPath()
    ctx.rect(Math.max(0, sx(vx0)), Math.max(0, sy(vz0)), Math.min(cssW, sx(vx1)) - Math.max(0, sx(vx0)), Math.min(cssH, sy(vz1)) - Math.max(0, sy(vz0)))
    ctx.clip()
    const traceGrid = () => {
      ctx.beginPath()
      for (const axis of [0, 1] as const) {
        const lo = axis === 0 ? vMin : uMin
        const hi = axis === 0 ? vMax : uMax
        const k0 = Math.ceil(lo / step), k1 = Math.floor(hi / step)
        for (let k = k0; k <= k1; k++) {
          const off = k * step
          let x0: number, z0: number, x1: number, z1: number
          if (axis === 0) {
            // Line parallel to local u at v = off.
            x0 = d.x + uMin * cos - off * sin; z0 = d.z + uMin * sin + off * cos
            x1 = d.x + uMax * cos - off * sin; z1 = d.z + uMax * sin + off * cos
          } else {
            // Line parallel to local v at u = off.
            x0 = d.x + off * cos - vMin * sin; z0 = d.z + off * sin + vMin * cos
            x1 = d.x + off * cos - vMax * sin; z1 = d.z + off * sin + vMax * cos
          }
          ctx.moveTo(sx(x0), sy(z0))
          ctx.lineTo(sx(x1), sy(z1))
        }
      }
    }
    const fillW = Math.max(0.55, wpx)
    if (wpx >= 1.2) {
      traceGrid()
      ctx.strokeStyle = GRID_CASING
      ctx.lineWidth = fillW + Math.max(1.1, wpx * 0.16)
      ctx.stroke()
    }
    traceGrid()
    ctx.strokeStyle = d.style === 'park' ? GRID_PARK : GRID_STREET
    ctx.globalAlpha = wpx < 1 ? 0.62 : 1
    ctx.lineWidth = fillW
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.restore()
  }

  // 3. Real buildings + trees around the visible window (when zoomed in) ----
  let pending = false
  if (terrain && scale >= BUILDING_MIN_SCALE) {
    const cx0 = Math.max(Math.floor(-half / CHUNK), Math.floor(vx0 / CHUNK))
    const cx1 = Math.min(Math.floor(half / CHUNK), Math.floor(vx1 / CHUNK))
    const cz0 = Math.max(Math.floor(-half / CHUNK), Math.floor(vz0 / CHUNK))
    const cz1 = Math.min(Math.floor(half / CHUNK), Math.floor(vz1 / CHUNK))
    const order: Array<[number, number, number]> = []
    for (let cz = cz0; cz <= cz1; cz++) {
      for (let cx = cx0; cx <= cx1; cx++) {
        const dx = (cx + 0.5) * CHUNK - cam.cx, dz = (cz + 0.5) * CHUNK - cam.cz
        order.push([cx, cz, dx * dx + dz * dz])
      }
    }
    order.sort((a, b) => a[2] - b[2])
    let budget = FEATURE_CHUNKS_PER_FRAME
    const visibleChunks: Array<[number, number]> = []
    for (const [cx, cz] of order) {
      let f = getCachedFeatures(terrain.seed, cx, cz)
      if (!f) {
        if (budget > 0) {
          const res = ensureFeatures(map, cx, cz)
          f = res.features
          if (res.generated) budget--
        } else {
          pending = true
        }
      }
      if (f) visibleChunks.push([cx, cz])
    }
    // Collect visible tree/building geometry into batches.
    const treePoints: number[] = []
    const quadBuckets: number[][] = [[], [], [], []]
    for (const [cx, cz] of visibleChunks) {
      const f = getCachedFeatures(terrain.seed, cx, cz)
      if (!f) continue
      const minX = cx * CHUNK - 12, maxX = cx * CHUNK + CHUNK + 12
      const minZ = cz * CHUNK - 12, maxZ = cz * CHUNK + CHUNK + 12
      if (!rectVisible(minX, maxX, minZ, maxZ, 30)) continue
      for (const fp of f.footprints) {
        const px = sx(fp.x), py = sy(fp.z)
        const cos = Math.cos(fp.rot), sin = Math.sin(fp.rot)
        const hw = (fp.w * 0.5) * scale, hd = (fp.d * 0.5) * scale
        if (hw < 0.35 || hd < 0.35) continue
        const ax = hw * cos, ay = hw * sin
        const bx = -hd * sin, by = hd * cos
        const reach = Math.abs(ax) + Math.abs(bx) + 6
        if (px < -reach || px > cssW + reach || py < -Math.abs(ay) - Math.abs(by) - 6 || py > cssH + Math.abs(ay) + Math.abs(by) + 6) continue
        const bucket = fp.height < 12 ? 0 : fp.height < 22 ? 1 : fp.height < 40 ? 2 : 3
        const q = quadBuckets[bucket]
        q.push(
          px + ax + bx, py + ay + by,
          px - ax + bx, py - ay + by,
          px - ax - bx, py - ay - by,
          px + ax - bx, py + ay - by,
        )
      }
      const treeR = Math.max(1, 3.0 * scale)
      for (const t of f.trees) {
        const px = sx(t.x), py = sy(t.z)
        if (px < -6 || px > cssW + 6 || py < -6 || py > cssH + 6) continue
        treePoints.push(px, py, treeR * (0.82 + t.scale * 0.25))
      }
    }
    // Trees first (under buildings' outlines).
    if (treePoints.length) {
      ctx.beginPath()
      for (let i = 0; i < treePoints.length; i += 3) {
        const px = treePoints[i], py = treePoints[i + 1], r = treePoints[i + 2]
        ctx.moveTo(px + r, py)
        ctx.arc(px, py, r, 0, Math.PI * 2)
      }
      ctx.fillStyle = TREE_FILL
      ctx.fill()
    }
    // Buildings grouped by height bucket for two batched fill/stroke passes.
    for (let b = 0; b < 4; b++) {
      const q = quadBuckets[b]
      if (!q.length) continue
      ctx.beginPath()
      for (let i = 0; i < q.length; i += 8) {
        ctx.moveTo(q[i], q[i + 1])
        ctx.lineTo(q[i + 2], q[i + 3])
        ctx.lineTo(q[i + 4], q[i + 5])
        ctx.lineTo(q[i + 6], q[i + 7])
        ctx.closePath()
      }
      ctx.fillStyle = BUILDING_FILLS[b]
      ctx.fill()
      ctx.strokeStyle = BUILDING_INK
      ctx.lineWidth = 0.7
      ctx.stroke()
    }
  }

  // 4. Tigris (crisp vector depth bands over the terrain) -------------------
  {
    const zA = Math.max(-half, vz0 - map.riverHalf * 3)
    const zB = Math.min(half, vz1 + map.riverHalf * 3)
    if (zB > zA) {
      const step = Math.max(3, 8 / scale)
      for (const [k, col] of RIVER_LAYERS) {
        ctx.beginPath()
        let z = zA
        let first = true
        for (;;) {
          const x = map.tigrisX(z)
          if (first) { ctx.moveTo(sx(x), sy(z)); first = false } else ctx.lineTo(sx(x), sy(z))
          if (z >= zB) break
          z = Math.min(zB, z + step)
        }
        ctx.strokeStyle = col
        ctx.lineWidth = Math.max(1, map.riverHalf * 2 * scale * k)
        ctx.stroke()
      }
    }
  }

  // 5. Main road network: casing pass, fill pass, then lane details ---------
  const sortedRoads = [...map.mainRoads].sort((a, b) => ROAD_ORDER.indexOf(a.kind) - ROAD_ORDER.indexOf(b.kind))
  const visibleRoads: Road[] = []
  for (const r of sortedRoads) {
    const [x0, x1, z0, z1] = bboxOf(r)
    if (rectVisible(x0, x1, z0, z1, r.width + 8)) visibleRoads.push(r)
  }
  const traceRoad = (r: Road) => {
    ctx.beginPath()
    ctx.moveTo(sx(r.points[0][0]), sy(r.points[0][1]))
    for (let i = 1; i < r.points.length; i++) ctx.lineTo(sx(r.points[i][0]), sy(r.points[i][1]))
  }
  for (const r of visibleRoads) {
    const wpx = Math.max(0.9, r.width * scale)
    traceRoad(r)
    ctx.strokeStyle = ROAD_CASING
    ctx.lineWidth = wpx + (wpx < 1.5 ? 1.0 : Math.max(1.6, wpx * 0.2))
    ctx.stroke()
  }
  for (const r of visibleRoads) {
    const wpx = Math.max(0.9, r.width * scale)
    traceRoad(r)
    ctx.strokeStyle = ROAD_FILL[r.kind] ?? ROAD_FILL.street
    ctx.lineWidth = wpx
    ctx.stroke()
  }
  for (const r of visibleRoads) {
    const wpx = r.width * scale
    if (r.kind === 'path') {
      if (wpx >= 3) {
        traceRoad(r)
        ctx.setLineDash([Math.max(3, 5 * scale), Math.max(3, 4 * scale)])
        ctx.strokeStyle = 'rgba(122, 100, 68, 0.55)'
        ctx.lineWidth = Math.max(0.7, Math.min(1.2, 0.5 * scale))
        ctx.stroke()
        ctx.setLineDash([])
      }
      continue
    }
    if (r.kind === 'runway') {
      if (wpx >= 8) {
        traceRoad(r)
        ctx.setLineDash([Math.max(5, 22 * scale), Math.max(5, 18 * scale)])
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)'
        ctx.lineWidth = Math.max(1, Math.min(3, 0.9 * scale))
        ctx.stroke()
        ctx.setLineDash([])
      }
      continue
    }
    if (r.kind === 'highway' || r.kind === 'ring') {
      if (wpx >= 4.5) {
        traceRoad(r)
        ctx.setLineDash([Math.max(4, 0.9 * scale * 12), Math.max(4, 0.9 * scale * 9)])
        ctx.strokeStyle = 'rgba(148, 110, 52, 0.55)'
        ctx.lineWidth = Math.max(0.9, Math.min(2.4, 0.45 * scale))
        ctx.stroke()
        ctx.setLineDash([])
      }
      continue
    }
    if (r.kind === 'arterial' && wpx >= 6) {
      traceRoad(r)
      ctx.setLineDash([Math.max(3, 3 * scale), Math.max(3, 4 * scale)])
      ctx.strokeStyle = 'rgba(128, 106, 72, 0.42)'
      ctx.lineWidth = Math.max(0.7, Math.min(1.6, 0.35 * scale))
      ctx.stroke()
      ctx.setLineDash([])
    }
  }

  // 6. Landmark grounds ------------------------------------------------------
  for (const lm of map.landmarks) {
    const reserve = lm.reserve
    if (!reserve) continue
    const r = reserve * 0.42 * scale
    if (r < 2.5) continue
    const lx = sx(lm.x), ly = sy(lm.z)
    if (lx < -r || lx > cssW + r || ly < -r || ly > cssH + r) continue
    ctx.beginPath()
    ctx.arc(lx, ly, r, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(232, 198, 132, 0.34)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(122, 88, 38, 0.55)'
    ctx.lineWidth = 1.1
    ctx.stroke()
  }

  // 7. Spawn pad -------------------------------------------------------------
  {
    const sp = map.spawn
    if (onScreen(sp.x, sp.z, 40)) {
      ctx.beginPath()
      ctx.arc(sx(sp.x), sy(sp.z), Math.max(4, 18 * scale), 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255, 180, 77, 0.3)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(214, 132, 30, 0.95)'
      ctx.lineWidth = 1.6
      ctx.stroke()
    }
  }

  // Reference grid (subtle, adaptive to zoom)
  {
    const step = gridStepFor(scale)
    ctx.strokeStyle = GRID_LINE
    ctx.lineWidth = 1
    const g0 = Math.ceil(-half / step) * step
    const gy0 = Math.max(0, sy(-half)), gy1 = Math.min(cssH, sy(half))
    const gx0 = Math.max(0, sx(-half)), gx1 = Math.min(cssW, sx(half))
    ctx.beginPath()
    for (let g = g0; g <= half; g += step) {
      const gx = sx(g), gz = sy(g)
      if (gx >= gx0 && gx <= gx1) { ctx.moveTo(gx, gy0); ctx.lineTo(gx, gy1) }
      if (gz >= gy0 && gz <= gy1) { ctx.moveTo(gx0, gz); ctx.lineTo(gx1, gz) }
    }
    ctx.stroke()
  }
  ctx.restore()

  // Map border
  ctx.strokeStyle = WORLD_BORDER
  ctx.lineWidth = 1.2
  ctx.strokeRect(sx(-half) - 0.5, sy(-half) - 0.5, 2 * half * scale + 1, 2 * half * scale + 1)

  // ===== Labels & markers (screen space, decluttered) ======================
  const boxes: LabelBox[] = []
  const addBox = (x0: number, y0: number, x1: number, y1: number) => boxes.push({ x0, y0, x1, y1 })
  const collides = (x0: number, y0: number, x1: number, y1: number) => {
    if (x0 < 4 || y0 < 4 || x1 > cssW - 4 || y1 > cssH - 4) return true
    for (const b of boxes) if (x0 < b.x1 && x1 > b.x0 && y0 < b.y1 && y1 > b.y0) return true
    return false
  }
  const drawHalod = (text: string, x: number, y: number, align: CanvasTextAlign, fill: string, halo: string, haloW: number) => {
    ctx.textAlign = align
    ctx.textBaseline = 'middle'
    ctx.lineJoin = 'round'
    ctx.lineWidth = haloW
    ctx.strokeStyle = halo
    ctx.strokeText(text, x, y)
    ctx.fillStyle = fill
    ctx.fillText(text, x, y)
  }

  // Player marker box is reserved first.
  const rawPx = sx(view.x), rawPy = sy(view.z)
  const inset = 18
  const ppx = clamp(rawPx, inset, cssW - inset)
  const ppy = clamp(rawPy, inset, cssH - inset)
  addBox(ppx - 9, ppy - 10, ppx + 9, ppy + 8)
  // Peer markers + names.
  const peerLabels: Array<{ x: number; y: number; name: string }> = []
  for (const p of view.peers) {
    if (!onScreen(p.x, p.z, 30)) continue
    const px = sx(p.x), py = sy(p.z)
    ctx.beginPath()
    ctx.arc(px, py, 4.6, 0, Math.PI * 2)
    ctx.fillStyle = hex(p.color)
    ctx.fill()
    ctx.lineWidth = 1.6
    ctx.strokeStyle = INK
    ctx.stroke()
    addBox(px - 6, py - 6, px + 6, py + 6)
    if (p.name) {
      ctx.font = `700 10.5px ${FONT}`
      const w = ctx.measureText(p.name).width
      let tx = px, ty = py - 11, align: CanvasTextAlign = 'center'
      let bx0 = px - w / 2 - 4, bx1 = px + w / 2 + 4, by0 = ty - 7, by1 = ty + 7
      if (bx0 < 4) { tx = px + 9; align = 'left'; bx0 = tx - 3; bx1 = tx + w + 3; ty = py; by0 = ty - 7; by1 = ty + 7 }
      else if (bx1 > cssW - 4) { tx = px - 9; align = 'right'; bx0 = tx - w - 3; bx1 = tx + 3; ty = py; by0 = ty - 7; by1 = ty + 7 }
      if (collides(bx0, by0, bx1, by1)) {
        tx = px; align = 'center'; ty = py + 12; bx0 = px - w / 2 - 4; bx1 = px + w / 2 + 4; by0 = ty - 7; by1 = ty + 7
      }
      if (!collides(bx0, by0, bx1, by1)) {
        addBox(bx0, by0, bx1, by1)
        peerLabels.push({ x: tx, y: ty, name: p.name })
        ctx.font = `700 10.5px ${FONT}`
        drawHalod(p.name, tx, ty, align, '#ffffff', 'rgba(8, 10, 8, 0.9)', 3)
      }
    }
  }

  // Landmark pins + labels (labels once zoomed past ~2×).
  const showLandmarkLabels = zoom >= 2.2
  ctx.font = `700 9.5px ${FONT}`
  for (const lm of map.landmarks) {
    if (!onScreen(lm.x, lm.z, 24)) continue
    const lx = sx(lm.x), ly = sy(lm.z)
    if (lx < 8 || lx > cssW - 8 || ly < 8 || ly > cssH - 8) continue
    const pinR = zoom >= 6 ? 4.2 : zoom >= 2.2 ? 3.4 : 2.6
    ctx.beginPath()
    ctx.arc(lx, ly, pinR, 0, Math.PI * 2)
    ctx.fillStyle = '#f2c463'
    ctx.fill()
    ctx.lineWidth = 1.2
    ctx.strokeStyle = 'rgba(48, 34, 12, 0.92)'
    ctx.stroke()
    if (!showLandmarkLabels) continue
    const text = lm.label ?? lm.name
    ctx.font = `700 9.5px ${FONT}`
    const tw = ctx.measureText(text).width
    const padX = 5, halfH = 7
    const candidates: Array<{ x: number; y: number; align: 'left' | 'center' }> = [
      { x: lx + pinR + 4, y: ly, align: 'left' },
      { x: lx - pinR - 4, y: ly, align: 'center' }, // right-aligned: x is right edge
      { x: lx, y: ly - pinR - 9, align: 'center' },
      { x: lx, y: ly + pinR + 10, align: 'center' },
    ]
    let placed = false
    for (let i = 0; i < candidates.length && !placed; i++) {
      const c = candidates[i]
      let x0: number, x1: number, drawX: number, align: CanvasTextAlign = 'center'
      if (i === 0) { drawX = c.x; x0 = c.x - 2; x1 = c.x + tw + 2; align = 'left' }
      else if (i === 1) { drawX = lx - pinR - 4; x0 = drawX - tw - 2; x1 = drawX + 2; align = 'right' }
      else { drawX = lx; x0 = lx - tw / 2 - padX; x1 = lx + tw / 2 + padX; align = 'center' }
      const y0 = c.y - halfH, y1 = c.y + halfH
      if (collides(x0, y0, x1, y1)) continue
      addBox(x0, y0, x1, y1)
      ctx.font = `700 9.5px ${FONT}`
      drawHalod(text, drawX, c.y, align, 'rgba(54, 38, 14, 0.96)', 'rgba(250, 244, 228, 0.92)', 3)
      placed = true
    }
  }

  // District labels (hidden at very close zoom where landmark/road labels take over).
  if (zoom <= 10) {
    const dFont = Math.round(Math.max(9, Math.min(12.5, cssW * 0.017)))
    ctx.font = `800 ${dFont}px ${FONT}`
    for (const d of map.districts) {
      if (!onScreen(d.x, d.z, 70)) continue
      const lx = sx(d.x), ly = sy(d.z)
      const text = d.name.toUpperCase()
      const tw = ctx.measureText(text).width
      const x0 = lx - tw / 2 - 6, x1 = lx + tw / 2 + 6
      const y0 = ly - dFont / 2 - 4, y1 = ly + dFont / 2 + 4
      if (lx < 24 || lx > cssW - 24 || ly < 14 || ly > cssH - 14) continue
      if (collides(x0, y0, x1, y1)) continue
      addBox(x0, y0, x1, y1)
      ctx.font = `800 ${dFont}px ${FONT}`
      drawHalod(text, lx, ly, 'center', 'rgba(255, 252, 242, 0.96)', 'rgba(34, 26, 14, 0.88)', 3.2)
    }
  }

  // Main-road name labels (high zoom, decluttered, capped).
  if (scale >= 0.06) {
    const candidates: Array<{ text: string; x: number; z: number; d2: number }> = []
    for (const r of map.mainRoads) {
      if (r.kind === 'path' || r.kind === 'alley' || r.kind === 'street') continue
      if (!r.name) continue
      const [x0, x1, z0, z1] = bboxOf(r)
      if (!rectVisible(x0, x1, z0, z1, 0)) continue
      let best: { x: number; z: number; d2: number } | null = null
      for (const [x, z] of r.points) {
        const px = sx(x), py = sy(z)
        if (px < 50 || px > cssW - 50 || py < 40 || py > cssH - 40) continue
        const d2 = (px - ccx) ** 2 + (py - ccy) ** 2
        if (!best || d2 < best.d2) best = { x, z, d2 }
      }
      if (best) candidates.push({ text: r.name.toUpperCase(), x: best.x, z: best.z, d2: best.d2 })
    }
    candidates.sort((a, b) => a.d2 - b.d2)
    let shown = 0
    ctx.font = `700 9px ${FONT}`
    for (const c of candidates) {
      if (shown >= 10) break
      const lx = sx(c.x), ly = sy(c.z)
      const tw = ctx.measureText(c.text).width
      const x0 = lx - tw / 2 - 5, x1 = lx + tw / 2 + 5
      const y0 = ly - 7, y1 = ly + 7
      if (lx > ccx - 90 && lx < ccx + 90 && ly > ccy - 70 && ly < ccy + 70) continue // keep spawn/player clean
      if (collides(x0, y0, x1, y1)) continue
      addBox(x0, y0, x1, y1)
      ctx.font = `700 9px ${FONT}`
      drawHalod(c.text, lx, ly, 'center', 'rgba(84, 64, 34, 0.95)', 'rgba(250, 244, 228, 0.9)', 2.6)
      shown++
    }
  }

  // Player arrow — points where the character faces (north-up world).
  // When panned away, clamp it to the panel edge so you can find your way back.
  {
    const offscreen = ppx !== rawPx || ppy !== rawPy
    const fwx = Math.sin(view.yaw), fwz = Math.cos(view.yaw) // +Z = south = screen down
    ctx.save()
    ctx.translate(ppx, ppy)
    ctx.globalAlpha = offscreen ? 0.82 : 1
    ctx.rotate(Math.atan2(fwx, -fwz))
    ctx.beginPath()
    ctx.moveTo(0, -11)
    ctx.lineTo(-7.5, 8)
    ctx.lineTo(0, 3.8)
    ctx.lineTo(7.5, 8)
    ctx.closePath()
    ctx.lineJoin = 'round'
    ctx.lineWidth = 2.6
    ctx.strokeStyle = 'rgba(10, 10, 10, 0.92)'
    ctx.stroke()
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.restore()
    ctx.globalAlpha = 1
  }

  // ===== HUD overlays ======================================================
  // North badge
  ctx.beginPath()
  ctx.arc(cssW - 24, 24, 12, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(8, 11, 9, 0.86)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
  ctx.lineWidth = 1
  ctx.stroke()
  ctx.fillStyle = '#ffffff'
  ctx.font = `800 11px ${FONT}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('N', cssW - 24, 24.5)

  // Scale bar (bottom-left), adaptive from 20 km down to 20 m.
  const bar = scaleBarFor(scale)
  const bx = 18, by = cssH - 18
  ctx.lineJoin = 'miter'
  ctx.strokeStyle = CREAM
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(bx, by - 5); ctx.lineTo(bx, by); ctx.lineTo(bx + bar.px, by); ctx.lineTo(bx + bar.px, by - 5)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(30, 24, 14, 0.92)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(bx, by - 5); ctx.lineTo(bx, by); ctx.lineTo(bx + bar.px, by); ctx.lineTo(bx + bar.px, by - 5)
  ctx.stroke()
  ctx.font = `800 10.5px ${FONT}`
  drawHalod(bar.label, bx + bar.px + 8, by - 3, 'left', 'rgba(30, 24, 14, 0.95)', CREAM, 3)

  // Frame
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'
  ctx.lineWidth = 1
  ctx.strokeRect(0.5, 0.5, cssW - 1, cssH - 1)

  return { zoom, scale, pending }
}
