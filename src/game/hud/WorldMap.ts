import type { Road, WorldMapData } from '../world/types'
import { vegetationAt } from '../world/baghdadVegetation'
import { mapHeightAt } from '../world/mapTerrain'
import { ROAD_STYLES, roadNetwork } from '../world/RoadNetwork'
import { buildingNetwork } from '../world/BuildingNetwork'
import { TIGRIS_POINTS } from '../world/tigrisPoints'
import { placeIndex } from '../world/PlaceIndex'
import type { Terrain } from '../world/terrain'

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
  /** GPS: the driving route (road polyline) and its destination pin. */
  route?: ReadonlyArray<{ x: number; z: number }> | null
  waypoint?: { x: number; z: number } | null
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

/** Residential lanes only join the map once a metre spans this many pixels. */
const MINOR_ROAD_SCALE = 0.055

/** OSM highway class → the palette key used for the map fill. */
function roadKindOf(cls: number): keyof typeof ROAD_FILL {
  if (cls <= 1) return 'highway'
  if (cls <= 3) return 'arterial'
  return 'street'
}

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

  const x0 = clamp(vx0 - (vx1 - vx0) * 0.7, -half, half)
  const x1 = clamp(vx1 + (vx1 - vx0) * 0.7, -half, half)
  const z0 = clamp(vz0 - (vz1 - vz0) * 0.7, -half, half)
  const z1 = clamp(vz1 + (vz1 - vz0) * 0.7, -half, half)
  const w = Math.max(1, x1 - x0), h = Math.max(1, z1 - z0)
  const maxDim = 200
  const bw = Math.max(8, Math.round(w >= h ? maxDim : (maxDim * w) / h))
  const bh = Math.max(8, Math.round(h >= w ? maxDim : (maxDim * h) / w))
  const canvas = document.createElement('canvas')
  canvas.width = bw
  canvas.height = bh
  const c = canvas.getContext('2d')
  if (!c) return null
  const img = c.createImageData(bw, bh)
  const data = img.data
  for (let j = 0; j < bh; j++) {
    const z = z0 + ((j + 0.5) / bh) * h
    for (let i = 0; i < bw; i++) {
      const x = x0 + ((i + 0.5) / bw) * w
      const [r, g, b] = mapColorAt(map.terrain, x, z)
      const k = (j * bw + i) * 4
      data[k] = r; data[k + 1] = g; data[k + 2] = b; data[k + 3] = 255
    }
  }
  c.putImageData(img, 0, 0)
  terrainLayer = { canvas, x0, z0, x1, z1, scale }
  return terrainLayer
}

// --- Map colours from the real world data ----------------------------------
const WATER_SHALLOW = [154, 200, 214]
const WATER_DEEP = [56, 128, 160]
const LAND_SAND = [202, 191, 158]
const LAND_HIGH = [186, 176, 146]
const VEG_GREEN: ReadonlyArray<readonly [number, number, number]> = [
  [0, 0, 0],
  [150, 174, 108], // grass / park / garden
  [122, 150, 88], // farmland / orchard
  [98, 128, 74], // wood / scrub / wetland
]

/** Cartographic colour from the terrain height and the OSM vegetation. */
function mapColorAt(terrain: Terrain, x: number, z: number): [number, number, number] {
  const h = mapHeightAt(x, z)
  if (h < 0) {
    // Water is wherever the ground drops below the Tigris surface.
    const d = clamp(-h / 7, 0, 1)
    return [
      Math.round(WATER_SHALLOW[0] + (WATER_DEEP[0] - WATER_SHALLOW[0]) * d),
      Math.round(WATER_SHALLOW[1] + (WATER_DEEP[1] - WATER_SHALLOW[1]) * d),
      Math.round(WATER_SHALLOW[2] + (WATER_DEEP[2] - WATER_SHALLOW[2]) * d),
    ]
  }
  const k = clamp(h / 18, 0, 1)
  let r = LAND_SAND[0] + (LAND_HIGH[0] - LAND_SAND[0]) * k
  let g = LAND_SAND[1] + (LAND_HIGH[1] - LAND_SAND[1]) * k
  let b = LAND_SAND[2] + (LAND_HIGH[2] - LAND_SAND[2]) * k
  const veg = vegetationAt(x, z)
  if (veg) {
    const v = VEG_GREEN[veg] ?? VEG_GREEN[1]
    r = r + (v[0] - r) * 0.85
    g = g + (v[1] - g) * 0.85
    b = b + (v[2] - b) * 0.85
  }
  return [Math.round(r), Math.round(g), Math.round(b)]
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

  const pending = false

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


  // 4b. The Tigris as a crisp vector band along the real OSM centreline,
  // each reach at its measured width (the terrain layer alone softens it
  // away at whole-city zoom). Bridges/roads draw over it below.
  ctx.lineCap = 'round'
  for (let pass = 0; pass < 2; pass++) {
    ctx.strokeStyle = pass === 0 ? '#90becd' : '#4f95b3'
    for (let i = 0; i + 1 < TIGRIS_POINTS.length; i++) {
      const [ax, az, ahE, ahW] = TIGRIS_POINTS[i]
      const ah = (ahE + ahW) / 2
      const [bx, bz] = TIGRIS_POINTS[i + 1]
      if (Math.max(ax, bx) < vx0 - 400 || Math.min(ax, bx) > vx1 + 400) continue
      if (Math.max(az, bz) < vz0 - 400 || Math.min(az, bz) > vz1 + 400) continue
      ctx.beginPath()
      ctx.moveTo(sx(ax), sy(az))
      ctx.lineTo(sx(bx), sy(bz))
      ctx.lineWidth = Math.max(1.1, ah * 2 * scale * (pass === 0 ? 1.16 : 1))
      ctx.stroke()
    }
  }

  // 4c. Real OSM building footprints once a metre is worth enough pixels
  // for a house to read (~zoom 2.3×+): one path per building in view.
  const bnet = buildingNetwork()
  if (bnet && scale >= 0.045) {
    const bids = bnet.buildingsInRect(vx0 - 30, vx1 + 30, vz0 - 30, vz1 + 30)
    ctx.lineJoin = 'round'
    let drawn = 0
    for (const bi of bids) {
      if (++drawn > 15000) break
      const b = bnet.buildings[bi]
      ctx.beginPath()
      for (let k = 0; k < b.count; k++) {
        const X = sx(bnet.x(b.start + k)), Y = sy(bnet.z(b.start + k))
        if (k === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y)
      }
      ctx.closePath()
      ctx.fillStyle = BUILDING_FILLS[(b.kind & 15) % BUILDING_FILLS.length]
      ctx.fill()
      if (scale >= 0.3) {
        ctx.strokeStyle = BUILDING_INK
        ctx.lineWidth = 0.8
        ctx.stroke()
      }
    }
  }

  // 5. Roads: the real OSM network (every class when zoomed in, the arterial
  // skeleton when zoomed out so a 50 000-lane city still draws in one frame).
  const net = roadNetwork()
  if (net) {
    // Class cut-off by zoom: the arterial skeleton at whole-city view, the
    // majors a bit closer, every lane once a metre is worth a pixel.
    const maxCls = scale < 0.03 ? 3 : scale < MINOR_ROAD_SCALE ? 4 : 12
    const ids = net.roadsInRect(vx0 - 40, vx1 + 40, vz0 - 40, vz1 + 40, maxCls)
    const drawCasing = scale >= 0.04
    const traceNet = (ri: number) => {
      const r = net.roads[ri]
      ctx.beginPath()
      ctx.moveTo(sx(net.x(r.start)), sy(net.z(r.start)))
      for (let k = r.start + 1; k < r.start + r.count; k++) ctx.lineTo(sx(net.x(k)), sy(net.z(k)))
    }
    // Minor lanes first so the big roads paint over them, casing then fill.
    for (let pass = 0; pass < 2; pass++) {
      if (drawCasing) {
        for (const ri of ids) {
          const r = net.roads[ri]
          const major = r.cls <= 4 || r.cls >= 8
          if ((pass === 0) === major) continue
          const wpx = Math.max(0.8, r.width * scale)
          traceNet(ri)
          ctx.strokeStyle = major ? ROAD_CASING : 'rgba(70, 60, 44, 0.30)'
          ctx.lineWidth = wpx + (major ? Math.max(1.4, wpx * 0.2) : Math.max(0.8, wpx * 0.14))
          ctx.stroke()
        }
      }
      for (const ri of ids) {
        const r = net.roads[ri]
        const major = r.cls <= 4 || r.cls >= 8
        if ((pass === 0) === major) continue
        traceNet(ri)
        ctx.strokeStyle = ROAD_FILL[roadKindOf(r.cls)] ?? ROAD_FILL.street
        ctx.lineWidth = Math.max(0.8, r.width * scale)
        ctx.stroke()
      }
      if (pass === 0) continue
      // Lane markings on the big roads once there is room for them.
      for (const ri of ids) {
        const r = net.roads[ri]
        if (r.cls > 3) continue
        const wpx = r.width * scale
        if (wpx < 4.5) continue
        traceNet(ri)
        ctx.setLineDash([Math.max(4, 0.9 * scale * 12), Math.max(4, 0.9 * scale * 9)])
        ctx.strokeStyle = 'rgba(148, 110, 52, 0.55)'
        ctx.lineWidth = Math.max(0.9, Math.min(2.4, 0.45 * scale))
        ctx.stroke()
        ctx.setLineDash([])
      }
    }
  } else {
    // No network loaded yet: fall back to whatever road list the map carries.
    for (const r of map.mainRoads) {
      const [x0, x1, z0, z1] = bboxOf(r)
      if (!rectVisible(x0, x1, z0, z1, r.width + 8)) continue
      ctx.beginPath()
      ctx.moveTo(sx(r.points[0][0]), sy(r.points[0][1]))
      for (let i = 1; i < r.points.length; i++) ctx.lineTo(sx(r.points[i][0]), sy(r.points[i][1]))
      ctx.strokeStyle = ROAD_FILL[r.kind] ?? ROAD_FILL.street
      ctx.lineWidth = Math.max(0.9, r.width * scale)
      ctx.stroke()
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

  // Place labels from OpenStreetMap: the district / neighbourhood names the
  // world actually carries (quarters beat muhalla sectors, biggest wins ties).
  if (zoom <= 14) {
    const idx = placeIndex()
    const dFont = Math.round(Math.max(9, Math.min(12.5, cssW * 0.017)))
    if (idx) {
      const cands = idx.areas
        .filter((a) => a.kind >= 8 && a.kind <= 10 && a.name)
        .map((a) => ({ a, px: sx(a.x), py: sy(a.z), rpx: Math.sqrt(a.area) * scale }))
        .filter((c) => c.px > 30 && c.px < cssW - 30 && c.py > 18 && c.py < cssH - 18)
        .sort((p, q) => (p.a.kind - q.a.kind) || (q.a.area - p.a.area))
      for (const c of cands) {
        if (boxes.length > 26) break
        if (c.rpx < 14) continue
        const text = c.a.name
        ctx.font = `800 ${dFont}px ${FONT}`
        const tw = ctx.measureText(text).width
        const x0 = c.px - tw / 2 - 6, x1 = c.px + tw / 2 + 6
        const y0 = c.py - dFont / 2 - 4, y1 = c.py + dFont / 2 + 4
        if (collides(x0, y0, x1, y1)) continue
        addBox(x0, y0, x1, y1)
        ctx.font = `800 ${dFont}px ${FONT}`
        drawHalod(text, c.px, c.py, 'center', 'rgba(255, 252, 242, 0.96)', 'rgba(34, 26, 14, 0.88)', 3.2)
      }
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

  // GPS route + destination pin (under the player arrow, over the streets).
  if (view.route && view.route.length > 1) {
    ctx.save()
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    const path = () => {
      ctx.beginPath()
      for (let i = 0; i < view.route!.length; i++) {
        const p = view.route![i]
        const X = sx(p.x), Y = sy(p.z)
        if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y)
      }
    }
    ctx.lineWidth = Math.max(5, Math.min(11, scale * 9))
    ctx.strokeStyle = 'rgba(10, 20, 30, 0.55)'
    path(); ctx.stroke()
    ctx.lineWidth = Math.max(3, Math.min(7, scale * 6))
    ctx.strokeStyle = '#3fd0ff'
    path(); ctx.stroke()
    ctx.restore()
  }
  if (view.waypoint) {
    const X = sx(view.waypoint.x), Y = sy(view.waypoint.z)
    const r = Math.max(7, Math.min(13, 5 + scale * 26))
    ctx.save()
    // Teardrop pin: a disc with a point at the bottom, GTA-style.
    ctx.beginPath()
    ctx.moveTo(X, Y)
    ctx.lineTo(X - r * 0.62, Y - r * 1.1)
    ctx.arc(X, Y - r * 1.55, r * 0.85, Math.PI * 0.72, Math.PI * 0.28, true)
    ctx.closePath()
    ctx.fillStyle = '#ff4d5a'
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)'
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(X, Y - r * 1.55, r * 0.32, 0, Math.PI * 2)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.restore()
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
