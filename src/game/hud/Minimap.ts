import type { Road, RoadKind, WorldMapData } from '../world/types'
import { vegetationAt } from '../world/baghdadVegetation'
import { mapHeightAt } from '../world/mapTerrain'
import { roadNetwork } from '../world/RoadNetwork'

export interface MinimapBlip {
  x: number
  z: number
  color: number
}

const COL_LAND = '#827b63'
const COL_PARK = '#5e7f4b'
const COL_AIRPORT = '#9a988c'
const COL_WATER = '#1d6280'
const COL_ROAD = '#8b919a'
const COL_ROAD_MAJOR = '#757c86'
const COL_PATH = '#b3a487'
const COL_RUNWAY = '#b3b4b0'
const COL_BUILDING_FILL = 'rgba(214, 206, 190, 0.92)'
const COL_LANDMARK_FILL = '#d9bd88'
const COL_PROP_FILL = 'rgba(150, 158, 168, 0.9)'
const COL_BUILDING_STROKE = 'rgba(28, 32, 38, 0.75)'
const COL_TREE = 'rgba(64, 110, 58, 0.9)'
const COL_PAD_FILL = 'rgba(255, 180, 77, 0.22)'
const COL_PAD_STROKE = 'rgba(255, 180, 77, 0.80)'
const COL_PLAYER = '#ffffff'
const COL_INK = 'rgba(0, 0, 0, 0.85)'

const MAJOR = new Set<RoadKind>(['highway', 'ring', 'arterial', 'bridge', 'runway'])

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.lineTo(x + w - rr, y)
  ctx.arcTo(x + w, y, x + w, y + rr, rr)
  ctx.lineTo(x + w, y + h - rr)
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr)
  ctx.lineTo(x + rr, y + h)
  ctx.arcTo(x, y + h, x, y + h - rr, rr)
  ctx.lineTo(x, y + rr)
  ctx.arcTo(x, y, x + rr, y, rr)
  ctx.closePath()
}

function colorToCss(color: number): string {
  return `#${(color & 0xffffff).toString(16).padStart(6, '0')}`
}

function roadColor(kind: RoadKind): string {
  switch (kind) {
    case 'path': return COL_PATH
    case 'runway': return COL_RUNWAY
    case 'bridge': return '#a9b0b8'
    case 'street': case 'alley': return COL_ROAD
    default: return COL_ROAD_MAJOR
  }
}

/**
 * GTA-style rotating radar drawn on a 2D canvas directly from the live
 * streamed map data (active roads + colliders + river/districts). At real
 * Baghdad scale a whole-city raster is far too coarse for a 110 m radar, so
 * the radar renders vector geometry around the player. Camera-forward is up.
 */
export class Minimap {
  private ctx: CanvasRenderingContext2D
  private blipBuf: MinimapBlip[] = []
  private blipCount = 0

  constructor(
    private canvas: HTMLCanvasElement,
    private map: WorldMapData,
    private range: number,
  ) {
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('2D canvas is not available for the minimap')
    this.ctx = ctx
  }

  /** GPS route (road polyline) + destination pin, or null to clear. */
  private route: ReadonlyArray<{ x: number; z: number }> | null = null
  private waypoint: { x: number; z: number } | null = null

  setRoute(route: ReadonlyArray<{ x: number; z: number }> | null, waypoint: { x: number; z: number } | null) {
    this.route = route
    this.waypoint = waypoint
  }

  /** Push a peer blip for the next render (reuses the internal buffer). */
  addBlip(x: number, z: number, color: number) {
    const b = this.blipBuf[this.blipCount]
    if (b) { b.x = x; b.z = z; b.color = color } else this.blipBuf.push({ x, z, color })
    this.blipCount++
  }

  render(px: number, pz: number, yaw: number, camYaw: number) {
    const cssW = this.canvas.clientWidth
    const cssH = this.canvas.clientHeight
    if (cssW < 8 || cssH < 8) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const bw = Math.round(cssW * dpr)
    const bh = Math.round(cssH * dpr)
    if (this.canvas.width !== bw || this.canvas.height !== bh) {
      this.canvas.width = bw
      this.canvas.height = bh
    }

    const ctx = this.ctx
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, cssW, cssH)

    const cx = cssW / 2
    const cy = cssH / 2
    const half = Math.min(cssW, cssH) / 2
    const scale = half / this.range // pixels per metre
    const sinC = Math.sin(camYaw)
    const cosC = Math.cos(camYaw)
    // Camera-forward projected on the ground points "up" on the radar.
    const rx = -cosC, rz = sinC // screen-right, in world XZ
    const fx = sinC, fz = cosC // screen-up, in world XZ
    const sx = (x: number, z: number) => cx + ((x - px) * rx + (z - pz) * rz) * scale
    const sy = (x: number, z: number) => cy - ((x - px) * fx + (z - pz) * fz) * scale
    const R = this.range
    const inRange = (x: number, z: number, pad: number) => Math.abs(x - px) <= R + pad && Math.abs(z - pz) <= R + pad

    const radius = Math.min(11, half)
    ctx.save()
    roundRectPath(ctx, 0, 0, cssW, cssH, radius)
    ctx.clip()

    // 1. Ground, sampled straight from the real terrain: river and canal
    // water where the ground falls below the Tigris surface, OSM vegetation
    // green where the map carries a park, grove or field, sand elsewhere.
    ctx.fillStyle = COL_LAND
    ctx.fillRect(0, 0, cssW, cssH)
    {
      const terrain = this.map.terrain
      if (terrain) {
        // Water shoreline by marching squares: sample the heightfield on a
        // fine node grid and clip each cell's triangles against h<=0 with
        // the zero-crossing interpolated along every edge. The old code
        // painted whole 15 m cells from their centre sample, which made
        // the bank a hard staircase. Interpolated crossings put the edge
        // where the ground actually meets the water, at any radar heading.
        const N = 64
        const cell = (2 * R + 160) / N
        const x0 = px - R - 80, z0 = pz - R - 80
        const heights = new Float32Array((N + 1) * (N + 1))
        for (let j = 0; j <= N; j++) {
          for (let i = 0; i <= N; i++) {
            heights[j * (N + 1) + i] = mapHeightAt(x0 + i * cell, z0 + j * cell)
          }
        }
        const at = (i: number, j: number): [number, number, number] =>
          [x0 + i * cell, z0 + j * cell, heights[j * (N + 1) + i]]
        // Clip a triangle (world x,z,h triples) to the wet side h<0.
        const clipWet = (pts: Array<[number, number, number]>): Array<[number, number]> => {
          const out: Array<[number, number]> = []
          for (let i = 0; i < pts.length; i++) {
            const cur = pts[i], nxt = pts[(i + 1) % pts.length]
            const curIn = cur[2] < 0, nxtIn = nxt[2] < 0
            if (curIn) out.push([cur[0], cur[1]])
            if (curIn !== nxtIn) {
              const t = cur[2] / (cur[2] - nxt[2])
              out.push([cur[0] + (nxt[0] - cur[0]) * t, cur[1] + (nxt[1] - cur[1]) * t])
            }
          }
          return out
        }
        ctx.beginPath()
        let painted = false
        for (let j = 0; j < N; j++) {
          for (let i = 0; i < N; i++) {
            const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1)
            if (a[2] >= 0 && b[2] >= 0 && c[2] >= 0 && d[2] >= 0) continue
            for (const poly of [clipWet([a, b, d]), clipWet([a, d, c])]) {
              if (poly.length < 3) continue
              ctx.moveTo(sx(poly[0][0], poly[0][1]), sy(poly[0][0], poly[0][1]))
              for (let k = 1; k < poly.length; k++) ctx.lineTo(sx(poly[k][0], poly[k][1]), sy(poly[k][0], poly[k][1]))
              ctx.closePath()
              painted = true
            }
          }
        }
        if (painted) {
          ctx.fillStyle = COL_WATER
          ctx.fill()
        }
        // OSM greenery as a soft green wash.
        ctx.beginPath()
        painted = false
        for (let j = 0; j < N; j++) {
          const zz = z0 + (j + 0.5) * cell
          for (let i = 0; i < N; i++) {
            const xx = x0 + (i + 0.5) * cell
            const veg = vegetationAt(xx, zz)
            if (!veg) continue
            const ax = sx(xx, zz), ay = sy(xx, zz)
            const bx = sx(xx + cell, zz), by = sy(xx + cell, zz)
            const cxp = sx(xx, zz + cell), cyp = sy(xx, zz + cell)
            ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cxp, cyp); ctx.lineTo(ax + (cxp - bx), ay + (cyp - by))
            ctx.closePath()
            painted = true
          }
        }
        if (painted) {
          ctx.fillStyle = COL_PARK
          ctx.fill()
        }
      }
    }

    // 2. Roads: the real OSM network around the player.
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const net = roadNetwork()
    if (net) {
      const ids = net.roadsInRect(px - R - 30, px + R + 30, pz - R - 30, pz + R + 30, 12)
      const traceNet = (ri: number) => {
        const r = net.roads[ri]
        ctx.beginPath()
        ctx.moveTo(sx(net.x(r.start), net.z(r.start)), sy(net.x(r.start), net.z(r.start)))
        for (let k = r.start + 1; k < r.start + r.count; k++) {
          ctx.lineTo(sx(net.x(k), net.z(k)), sy(net.x(k), net.z(k)))
        }
      }
      for (let pass = 0; pass < 2; pass++) {
        for (const ri of ids) {
          const r = net.roads[ri]
          const major = r.cls <= 4 || r.cls >= 8
          if ((pass === 0) === major) continue
          traceNet(ri)
          if (pass === 0) {
            ctx.strokeStyle = 'rgba(24, 30, 36, 0.55)'
            ctx.lineWidth = Math.max(1.6, r.width * scale + 1.2)
          } else {
            ctx.strokeStyle = major ? COL_ROAD_MAJOR : COL_ROAD
            ctx.lineWidth = Math.max(0.9, r.width * scale)
          }
          ctx.stroke()
        }
      }
    }

    // 5. Colliders (live around the player): trees, props, buildings, landmarks.
    ctx.lineWidth = 1
    for (const c of this.map.colliders) {
      if (c.maxX < px - R - 4 || c.minX > px + R + 4 || c.maxZ < pz - R - 4 || c.minZ > pz + R + 4) continue
      if (c.kind === 'bridge') continue
      if (c.kind === 'tree') {
        const tx = sx((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2)
        const ty = sy((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2)
        ctx.fillStyle = COL_TREE
        ctx.beginPath()
        ctx.arc(tx, ty, 2.2, 0, Math.PI * 2)
        ctx.fill()
        continue
      }
      const ax = sx(c.minX, c.minZ), ay = sy(c.minX, c.minZ)
      const bx = sx(c.maxX, c.minZ), by = sy(c.maxX, c.minZ)
      const dx = sx(c.maxX, c.maxZ), dy = sy(c.maxX, c.maxZ)
      const ex = sx(c.minX, c.maxZ), ey = sy(c.minX, c.maxZ)
      ctx.beginPath()
      ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(dx, dy); ctx.lineTo(ex, ey)
      ctx.closePath()
      ctx.fillStyle = c.kind === 'building' ? COL_BUILDING_FILL : c.kind === 'landmark' ? COL_LANDMARK_FILL : COL_PROP_FILL
      ctx.fill()
      ctx.strokeStyle = COL_BUILDING_STROKE
      ctx.stroke()
    }

    // 6. Spawn pad
    const sp = this.map.spawn
    if (inRange(sp.x, sp.z, 10)) {
      ctx.beginPath()
      ctx.arc(sx(sp.x, sp.z), sy(sp.x, sp.z), Math.max(2, 3.4 * scale), 0, Math.PI * 2)
      ctx.fillStyle = COL_PAD_FILL
      ctx.fill()
      ctx.strokeStyle = COL_PAD_STROKE
      ctx.lineWidth = 1.2
      ctx.stroke()
    }

    // 7. Peer blips — clamped to the radar edge when outside the view
    const inset = 10
    for (let i = 0; i < this.blipCount; i++) {
      const b = this.blipBuf[i]
      const rawX = sx(b.x, b.z)
      const rawY = sy(b.x, b.z)
      const off = rawX < inset || rawX > cssW - inset || rawY < inset || rawY > cssH - inset
      const bx = clamp(rawX, inset, cssW - inset)
      const by = clamp(rawY, inset, cssH - inset)
      ctx.globalAlpha = off ? 0.62 : 1
      ctx.beginPath()
      ctx.arc(bx, by, off ? 3.3 : 4.3, 0, Math.PI * 2)
      ctx.fillStyle = colorToCss(b.color)
      ctx.fill()
      ctx.lineWidth = 1.6
      ctx.strokeStyle = COL_INK
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    this.blipCount = 0

    // 7b. GPS: the route along the streets around us + the destination pin
    //     (clamped to the rim with an arrow when it is out of radar range).
    if (this.route && this.route.length > 1) {
      ctx.save()
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      ctx.beginPath()
      let started = false
      for (const p of this.route) {
        if (!inRange(p.x, p.z, 60)) { started = false; continue }
        const X = sx(p.x, p.z), Y = sy(p.x, p.z)
        if (!started) { ctx.moveTo(X, Y); started = true } else ctx.lineTo(X, Y)
      }
      ctx.lineWidth = 6.5
      ctx.strokeStyle = 'rgba(6, 16, 26, 0.62)'
      ctx.stroke()
      ctx.lineWidth = 4
      ctx.strokeStyle = '#3fd0ff'
      ctx.stroke()
      ctx.restore()
    }
    if (this.waypoint) {
      const rawX = sx(this.waypoint.x, this.waypoint.z)
      const rawY = sy(this.waypoint.x, this.waypoint.z)
      const pad = 15
      const off = rawX < pad || rawX > cssW - pad || rawY < pad || rawY > cssH - pad
      const px2 = clamp(rawX, pad, cssW - pad)
      const py2 = clamp(rawY, pad, cssH - pad)
      ctx.save()
      if (off) {
        // Out of range: an arrow on the rim pointing the way.
        const ang = Math.atan2(rawY - cy, rawX - cx)
        ctx.translate(px2, py2)
        ctx.rotate(ang)
        ctx.beginPath()
        ctx.moveTo(6.5, 0)
        ctx.lineTo(-4, -5.5)
        ctx.lineTo(-4, 5.5)
        ctx.closePath()
        ctx.fillStyle = '#ff4d5a'
        ctx.fill()
        ctx.lineWidth = 1.4
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.75)'
        ctx.stroke()
      } else {
        // In range: a teardrop pin.
        const r = 6
        ctx.translate(px2, py2)
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(-r * 0.62, -r * 1.1)
        ctx.arc(0, -r * 1.55, r * 0.85, Math.PI * 0.72, Math.PI * 0.28, true)
        ctx.closePath()
        ctx.fillStyle = '#ff4d5a'
        ctx.fill()
        ctx.lineWidth = 1.6
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)'
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(0, -r * 1.55, r * 0.3, 0, Math.PI * 2)
        ctx.fillStyle = '#ffffff'
        ctx.fill()
      }
      ctx.restore()
    }

    // 8. Player arrow (centred, points where the character faces)
    const pfx = Math.sin(yaw), pfz = Math.cos(yaw)
    const ax = pfx * rx + pfz * rz
    const ay = -(pfx * fx + pfz * fz)
    const ang = Math.atan2(ax, -ay)
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(ang)
    ctx.beginPath()
    ctx.moveTo(0, -half * 0.17)
    ctx.lineTo(-half * 0.115, half * 0.13)
    ctx.lineTo(0, half * 0.062)
    ctx.lineTo(half * 0.115, half * 0.13)
    ctx.closePath()
    ctx.lineJoin = 'round'
    ctx.lineWidth = Math.max(2, half * 0.036)
    ctx.strokeStyle = COL_INK
    ctx.stroke()
    ctx.fillStyle = COL_PLAYER
    ctx.fill()
    ctx.restore()

    // 9. North marker riding the rim
    const nx = -sinC
    const ny = cosC
    const nDist = half - 13
    const nX = cx + nx * nDist
    const nY = cy + ny * nDist
    ctx.beginPath()
    ctx.arc(nX, nY, 8, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(6, 9, 13, 0.82)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.fillStyle = '#ffffff'
    ctx.font = `800 ${Math.round(Math.max(9, Math.min(11, half * 0.115)))}px -apple-system, "Segoe UI", Roboto, Arial, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('N', nX, nY + 0.5)

    // 10. Hairline inner frame
    roundRectPath(ctx, 0.75, 0.75, cssW - 1.5, cssH - 1.5, radius)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.26)'
    ctx.lineWidth = 1.5
    ctx.stroke()

    ctx.restore()
  }
}

function roadNear(r: Road, px: number, pz: number, pad: number): boolean {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
  for (const [x, z] of r.points) {
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (z < minZ) minZ = z
    if (z > maxZ) maxZ = z
  }
  const p = pad + r.width / 2
  return !(maxX < px - p || minX > px + p || maxZ < pz - p || minZ > pz + p)
}

function clamp(v: number, lo: number, hi: number) {
  return v < lo ? lo : v > hi ? hi : v
}
