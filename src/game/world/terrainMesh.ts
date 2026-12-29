import * as THREE from 'three'
import { DISTRICTS } from './districts'
import { GROUND_COLORS, mixHex } from './palettes'
import { fbm2, smoothstep } from './random'
import { vegetationAt, type VegKind } from './baghdadVegetation'
import type { Terrain } from './terrain'
import { applyHeightFog } from './heightFog'

/** 8 compass neighbours 2 grid cells (16 m) out, for terrain vertex AO. */
const AO_RING: ReadonlyArray<readonly [number, number]> = [
  [2, 0], [-2, 0], [0, 2], [0, -2], [2, 2], [-2, -2], [2, -2], [-2, 2],
]
const URBAN = 0xb9aa8f
const AIRPORT = 0xb4b0a2
const RIVER_BED = 0x5f6d5a

/** Colour for a terrain vertex (river bed, floodplain scrub, urban pads, parks). */
export function terrainColor(terrain: Terrain, x: number, z: number, h: number, seed: number): number {
  const noise = fbm2(x * 0.0025 + 5, z * 0.0025 - 3, seed + 91, 3) - 0.5
  let c: number
  if (h < 0.35) {
    // Muddy river bed rising to wet sand at the bank line.
    c = mixHex(RIVER_BED, GROUND_COLORS.wetSand, smoothstep(-4.6, 0.35, h))
  } else {
    const patch = fbm2(x * 0.0009 - 2, z * 0.0009 + 7, seed + 43, 3)
    c = mixHex(GROUND_COLORS.sand, GROUND_COLORS.scrub, smoothstep(0.35, 0.9, h))
    c = mixHex(c, GROUND_COLORS.dryGrass, smoothstep(0.46, 0.7, patch) * 0.55)
    c = mixHex(c, GROUND_COLORS.wetSand, smoothstep(1.6, 0.35, h) * 0.8)
  }
  // District ground: urban dust, park green, airport concrete.
  let pad = 0
  let style: string = ''
  for (const d of DISTRICTS) {
    const dx = x - d.x, dz = z - d.z
    if (Math.abs(dx) > d.radius + 140 || Math.abs(dz) > d.radius + 140) continue
    const m = smoothstep(d.radius + 140, d.radius - 120, Math.hypot(dx, dz))
    if (m > pad) { pad = m; style = d.style }
  }
  if (pad > 0) {
    let urban: number = style === 'park' ? GROUND_COLORS.park : style === 'airport' ? AIRPORT : URBAN
    if (h < 0.6) urban = mixHex(GROUND_COLORS.wetSand, urban, smoothstep(-1.5, 0.6, h))
    // Parks get soft mottled greens; cities sit on dusty paving.
    if (style === 'park') {
      urban = mixHex(urban, 0x86a55e, (fbm2(x * 0.012, z * 0.012, seed + 7, 2) - 0.5) * 0.5 + 0.5)
      c = mixHex(c, urban, pad * 0.92)
    } else {
      c = mixHex(c, urban, pad * (style === 'airport' ? 0.9 : 0.62))
    }
  }
  // Real vegetation: green grass wherever OpenStreetMap maps a grass, park,
  // garden, farmland, orchard, scrub or wetland polygon. Verge/lawn kinds get
  // sunlit spring green, groves a deeper green, scrub/forest the darkest.
  if (h >= 0.35) {
    const veg = vegetationAt(x, z)
    if (veg) {
      const tone = veg === (1 as VegKind) ? 0x76973f
        : veg === (2 as VegKind) ? 0x577a33
        : 0x415f2d
      // Mottle so a big park isn't one flat slab of colour.
      const m = fbm2(x * 0.014 + 2, z * 0.014 - 6, seed + 23, 2)
      c = mixHex(c, tone, 0.86)
      c = mixHex(c, 0x8fae55, smoothstep(0.52, 0.78, m) * 0.35)
      c = mixHex(c, 0x3b5528, smoothstep(0.46, 0.24, m) * 0.35)
    }
  }

  // Subtle brightness variation so large flats don't band.
  const v = 1 + noise * 0.1
  const r = Math.min(255, Math.max(0, Math.round(((c >> 16) & 255) * v)))
  const g = Math.min(255, Math.max(0, Math.round(((c >> 8) & 255) * v)))
  const b = Math.min(255, Math.max(0, Math.round((c & 255) * v)))
  return (r << 16) | (g << 8) | b
}

/** Shared material for all streamed terrain chunks (vertex colours). */
let terrainMat: THREE.MeshStandardMaterial | null = null
export function terrainMaterial(): THREE.MeshStandardMaterial {
  if (!terrainMat) {
    terrainMat = applyHeightFog(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }))
  }
  return terrainMat
}

/**
 * One streamed terrain chunk: a 256 m square built from the global 8 m node
 * grid (33×33 vertices). Uses the exact same diagonal split as
 * Terrain.meshHeightAt so roads and feet never float or sink.
 */
export function buildTerrainChunkGeometry(terrain: Terrain, cx: number, cz: number, chunkSize: number): THREE.BufferGeometry {
  const step = terrain.step
  const cellsPerSide = Math.round(chunkSize / step)
  const n = cellsPerSide + 1
  const i0 = cx * cellsPerSide
  const j0 = cz * cellsPerSide
  const pos = new Float32Array(n * n * 3)
  const col = new Float32Array(n * n * 3)
  const nrm = new Float32Array(n * n * 3)
  const idx: number[] = []
  const c = new THREE.Color()
  for (let j = 0; j < n; j++) {
    const iz = j0 + j
    const z = iz * step
    for (let i = 0; i < n; i++) {
      const ix = i0 + i
      const x = ix * step
      const h = terrain.nodeHeight(ix, iz)
      const k = (j * n + i) * 3
      pos[k] = x; pos[k + 1] = h; pos[k + 2] = z
      c.set(terrainColor(terrain, x, z, h, terrain.seed))
      // Baked vertex AO (all quality tiers): concave ground (pits, channel
      // banks, lee of rises) darkens, convex ground stays lit. Ring of
      // neighbours 16 m out on the global node grid — seamless across
      // chunk borders, heights already cached. Subtle by design; SSAO
      // (high tier) handles the fine contact detail.
      let ring = 0
      for (const [dx, dz] of AO_RING) ring += terrain.nodeHeight(ix + dx, iz + dz)
      const ao = Math.min(1.05, Math.max(0.84, 1 - ((ring / 8) - h) * 0.045))
      c.multiplyScalar(ao)
      col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b
      // Analytic grid normals (shared across chunk borders → no seams).
      const hl = terrain.nodeHeight(ix - 1, iz), hr = terrain.nodeHeight(ix + 1, iz)
      const hu = terrain.nodeHeight(ix, iz - 1), hd = terrain.nodeHeight(ix, iz + 1)
      let nx = hl - hr, ny = 2 * step, nz = hu - hd
      const inv = 1 / Math.hypot(nx, ny, nz)
      nx *= inv; ny *= inv; nz *= inv
      nrm[k] = nx; nrm[k + 1] = ny; nrm[k + 2] = nz
    }
  }
  for (let j = 0; j < n - 1; j++) {
    for (let i = 0; i < n - 1; i++) {
      const a = j * n + i, b = (j + 1) * n + i
      const d = j * n + i + 1, e = (j + 1) * n + i + 1
      idx.push(a, b, d, b, e, d)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
  geo.setIndex(idx)
  geo.computeBoundingSphere()
  return geo
}
