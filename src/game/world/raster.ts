import { DISTRICTS, RIVER_HALF, tigrisX } from './districts'
import { LANDMARKS } from './landmarks'
import { ALL_MAIN_ROADS, districtHasLocalGrid, streetWidth } from './roads'
import { fbm2, smoothstep } from './random'
import type { Terrain } from './terrain'
import type { Road, RoadKind } from './types'

const RASTER_SIZE = 2048 // 39 km / 2048 ≈ 19 m per pixel
const SAMPLE = 768 // terrain painted at ~50 m per sample, smoothed up to 2048²

export const ROAD_COLORS_2D: Record<RoadKind, string> = {
  highway: '#5d6570', ring: '#5d6570', arterial: '#636b76', street: '#7b818a',
  alley: '#7a8089', bridge: '#a9b0b8', runway: '#b3b4b0', path: '#a89a82',
}

const ROAD_ORDER: RoadKind[] = ['path', 'alley', 'street', 'arterial', 'highway', 'ring', 'runway', 'bridge']

const STYLE_LAND: Record<string, [number, number, number]> = {
  old: [207, 189, 157],
  bazaar: [211, 186, 152],
  dense: [208, 192, 166],
  midrise: [205, 192, 171],
  modern: [201, 193, 176],
  civic: [206, 195, 173],
  villa: [198, 188, 158],
  park: [150, 181, 123],
  airport: [189, 188, 179],
}

/** Lightweight analytic colour for the full-city map (no terrain cache churn). */
export function mapTerrainColor(x: number, z: number, seed: number): [number, number, number] {
  const rx = tigrisX(z)
  const dr = Math.abs(x - rx)
  if (dr < RIVER_HALF * 0.98) {
    const t = smoothstep(RIVER_HALF * 0.98, RIVER_HALF * 0.3, dr)
    return [Math.round(132 + (52 - 132) * t), Math.round(186 + (128 - 186) * t), Math.round(204 + (164 - 204) * t)]
  }
  // Floodplain base: dusty sand / scrub patches.
  const patch = fbm2(x * 0.0007 + 2, z * 0.0007 - 4, seed + 11, 3)
  let r = 202 + (patch - 0.5) * 24
  let g = 189 + (patch - 0.5) * 20
  let b = 158 + (patch - 0.5) * 16
  // Riverbank wet sand rim.
  if (dr < RIVER_HALF + 60) {
    const t = smoothstep(RIVER_HALF + 60, RIVER_HALF * 0.98, dr)
    r += (214 - r) * t; g += (201 - g) * t; b += (167 - b) * t
  }
  // Dominant district pad colour.
  let best = 0
  let col: [number, number, number] | null = null
  for (const d of DISTRICTS) {
    const dx = x - d.x, dz = z - d.z
    if (Math.abs(dx) > d.radius || Math.abs(dz) > d.radius) continue
    const dist = Math.hypot(dx, dz)
    if (dist > d.radius) continue
    const m = smoothstep(d.radius, d.radius * 0.9, dist)
    if (m > best) {
      best = m
      col = STYLE_LAND[d.style] ?? [180, 165, 142]
    }
  }
  if (col) {
    r += (col[0] - r) * best * 0.9
    g += (col[1] - g) * best * 0.9
    b += (col[2] - b) * best * 0.9
  }
  return [Math.round(r), Math.round(g), Math.round(b)]
}

/**
 * Pre-render the whole 39 km city into a 2048² top-down image for the pause
 * map and menus. Returns null outside the browser (headless tests).
 */
export function buildWorldRaster(terrain: Terrain): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null
  const half = terrain.half
  const canvas = document.createElement('canvas')
  canvas.width = RASTER_SIZE
  canvas.height = RASTER_SIZE
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const px = (x: number) => ((x + half) / (2 * half)) * RASTER_SIZE
  const ppm = RASTER_SIZE / (2 * half)

  // 1. Terrain + water at SAMPLE², smoothed up to RASTER_SIZE².
  const small = document.createElement('canvas')
  small.width = SAMPLE; small.height = SAMPLE
  const sctx = small.getContext('2d')
  if (!sctx) return null
  const img = sctx.createImageData(SAMPLE, SAMPLE)
  const data = img.data
  for (let j = 0; j < SAMPLE; j++) {
    const z = -half + ((j + 0.5) / SAMPLE) * 2 * half
    for (let i = 0; i < SAMPLE; i++) {
      const x = -half + ((i + 0.5) / SAMPLE) * 2 * half
      const [r, g, b] = mapTerrainColor(x, z, terrain.seed)
      const k = (j * SAMPLE + i) * 4
      data[k] = r; data[k + 1] = g; data[k + 2] = b; data[k + 3] = 255
    }
  }
  sctx.putImageData(img, 0, 0)
  ctx.imageSmoothingEnabled = true
  ctx.drawImage(small, 0, 0, RASTER_SIZE, RASTER_SIZE)

  // 2. District local street grids (gives each neighbourhood its texture).
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  for (const d of DISTRICTS) {
    if (d.id === 'tahrir' || d.style === 'airport' || !districtHasLocalGrid(d)) continue
    const R = d.radius * 0.93
    const step = d.style === 'park' ? d.block * 1.7 : d.block
    const wPx = Math.max(0.45, streetWidth(d.style) * ppm * 1.1)
    ctx.save()
    ctx.beginPath()
    ctx.arc(px(d.x), px(d.z), R * ppm, 0, Math.PI * 2)
    ctx.clip()
    ctx.translate(px(d.x), px(d.z))
    ctx.rotate(d.angle)
    ctx.strokeStyle = d.style === 'park' ? 'rgba(190,180,150,0.55)' : 'rgba(110,108,102,0.55)'
    ctx.lineWidth = wPx
    const n = Math.ceil(R / step)
    ctx.beginPath()
    for (let k = -n; k <= n; k++) {
      const off = k * step * ppm
      ctx.moveTo(-R * ppm, off); ctx.lineTo(R * ppm, off)
      ctx.moveTo(off, -R * ppm); ctx.lineTo(off, R * ppm)
    }
    ctx.stroke()
    ctx.restore()
  }

  // 3. Explicit roads: casing then fill, minor classes first.
  const sorted = [...ALL_MAIN_ROADS].sort((a, b) => ROAD_ORDER.indexOf(a.kind) - ROAD_ORDER.indexOf(b.kind))
  const tracePath = (r: Road) => {
    ctx.beginPath()
    ctx.moveTo(px(r.points[0][0]), px(r.points[0][1]))
    for (let i = 1; i < r.points.length; i++) ctx.lineTo(px(r.points[i][0]), px(r.points[i][1]))
  }
  ctx.strokeStyle = 'rgba(30, 34, 40, 0.8)'
  for (const r of sorted) {
    tracePath(r)
    ctx.lineWidth = Math.max(1.5, r.width * ppm + 1.6)
    ctx.stroke()
  }
  for (const r of sorted) {
    tracePath(r)
    ctx.strokeStyle = ROAD_COLORS_2D[r.kind]
    ctx.lineWidth = Math.max(0.8, r.width * ppm)
    ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(238, 232, 210, 0.35)'
  for (const r of sorted) {
    if (r.kind !== 'arterial' && r.kind !== 'highway' && r.kind !== 'ring' && r.kind !== 'runway') continue
    tracePath(r)
    ctx.lineWidth = Math.max(0.5, 0.6 * ppm)
    ctx.stroke()
  }

  // 4. Landmark footprints as warm gold blocks so key sites read at a glance.
  for (const l of LANDMARKS) {
    const r = Math.max(2.2, l.reserve * 0.22 * ppm)
    ctx.fillStyle = '#d9bd88'
    ctx.strokeStyle = 'rgba(40, 36, 30, 0.85)'
    ctx.lineWidth = 0.8
    ctx.fillRect(px(l.x) - r, px(l.z) - r, r * 2, r * 2)
    ctx.strokeRect(px(l.x) - r, px(l.z) - r, r * 2, r * 2)
  }

  return canvas
}
