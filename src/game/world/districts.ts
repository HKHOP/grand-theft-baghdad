import type { DistrictDef, DistrictStyle, SpawnPoint } from './types'

/**
 * Real-scale Baghdad, 1:1 in metres. The origin (0, 0) is Tahrir Square
 * (33.329°N, 44.412°E); +X is east and +Z is south (north is −Z). District
 * centres are the real neighbourhoods converted from their approximate
 * latitude/longitude (111.32 km per °lat, 93.0 km per °lon at 33.3°N), so
 * Tahrir→Karrada is ~3.8 km, Tahrir→Kadhimiya ~9 km, Tahrir→Airport ~18 km.
 *
 * Baghdad is a mainland city on the Tigris floodplain — there is no ocean
 * or island ring. The Tigris winds through the whole 39 km × 39 km map;
 * land sits at ~4.7 m above the water plane (y = 0) and the river channel
 * is carved to −5 m.
 */
export const RIVER_HALF = 120 // half-width of the Tigris water channel (m); real Baghdad ≈ 240 m wide

/** Tigris centreline control points: [z, x] in metres (north → south). */
const TIGRIS_WAYPOINTS: ReadonlyArray<readonly [number, number]> = [
  [-19500, -9000],
  [-12000, -7700],
  [-9000, -6800],
  [-7000, -6050],
  [-6000, -5600],
  [-4800, -5450],
  [-3800, -4800],
  [-2800, -4050],
  [-1800, -3250],
  [-1000, -2750],
  [0, -1750],
  [1500, -1120],
  [3200, -750],
  [4600, -560],
  [5600, -600],
  [6300, -850],
  [7500, -1300],
  [8400, -1380],
  [9800, -1000],
  [10800, -650],
  [13000, 50],
  [16000, 550],
  [19500, 900],
]

/** Catmull-Rom interpolation of the Tigris centreline at world Z. */
export function tigrisX(z: number): number {
  const wp = TIGRIS_WAYPOINTS
  const n = wp.length
  if (z <= wp[0][0]) {
    const [z0, x0] = wp[0], [z1, x1] = wp[1]
    return x0 + ((z - z0) / (z1 - z0)) * (x1 - x0)
  }
  if (z >= wp[n - 1][0]) {
    const [z0, x0] = wp[n - 2], [z1, x1] = wp[n - 1]
    return x1 + ((z - z1) / (z1 - z0)) * (x1 - x0)
  }
  let i = 0
  while (i < n - 2 && wp[i + 1][0] < z) i++
  const p0 = wp[Math.max(0, i - 1)]
  const p1 = wp[i]
  const p2 = wp[i + 1]
  const p3 = wp[Math.min(n - 1, i + 2)]
  const t = (z - p1[0]) / (p2[0] - p1[0])
  // Uniform Catmull-Rom on the control values (z spacing varies, but the
  // curve is smooth and close to the real river's gentle bends).
  const t2 = t * t, t3 = t2 * t
  return 0.5 * (
    2 * p1[1] +
    (-p0[1] + p2[1]) * t +
    (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
    (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3
  )
}

/** Spawn: Tahrir Square plaza, south of the Freedom Monument, facing north. */
export const SPAWN: SpawnPoint = { x: 10, z: 60, yaw: Math.PI }

/**
 * Tahrir superblock: the plaza, its ring road and the framing tower rows.
 * Other districts' local grids/buildings keep this circle clear so the
 * square stays a coherent civic space.
 */
export const TAHRIR_SQUARE = { x: 0, z: 42, clear: 222 } as const

/** Base floodplain elevation above the water plane (m). */
export const LAND_LEVEL = 4.7

export const DISTRICTS: DistrictDef[] = [
  {
    id: 'tahrir', name: 'Tahrir Square', x: 0, z: 0, radius: 320, elevation: 4.74,
    style: 'civic', block: 96, angle: 0, density: 0.55, lots: 2,
    blurb: 'The beating heart of east Baghdad — Freedom Monument and the plaza where every patrol starts.',
  },
  {
    id: 'saadoon', name: 'Al-Saadoon', x: 960, z: 640, radius: 1060, elevation: 4.74,
    style: 'midrise', block: 92, angle: 0.06, density: 0.82,
    blurb: 'Commercial quarter east of Tahrir Square — mid-rise offices, cafés and busy cross streets.',
  },
  {
    id: 'rusafa', name: 'Rusafa', x: -1488, z: -1225, radius: 1850, elevation: 4.76,
    style: 'old', block: 58, angle: 0.10, density: 0.86,
    blurb: 'Historic east-bank quarter of Abbasid palaces, book markets and narrow shaded lanes.',
  },
  {
    id: 'karkh', name: 'Al-Karkh', x: -2418, z: 1447, radius: 2350, elevation: 4.78,
    style: 'civic', block: 120, angle: 0, density: 0.6, lots: 1,
    blurb: 'West-bank government quarter — the Green Zone, palaces and broad ceremonial avenues.',
  },
  {
    id: 'karrada', name: 'Karrada', x: 1860, z: 3228, radius: 2500, elevation: 4.72,
    style: 'midrise', block: 88, angle: 0.08, density: 0.8,
    blurb: 'Dense peninsula district inside the Tigris bend — apartment blocks, bakeries and riverside cafés.',
  },
  {
    id: 'adhamiya', name: 'Adhamiya', x: -4186, z: -4787, radius: 1700, elevation: 4.68,
    style: 'old', block: 58, angle: -0.12, density: 0.82,
    blurb: 'North-east old town around the Abu Hanifa Mosque, facing Kadhimiya across the Tigris.',
  },
  {
    id: 'kadhimiya', name: 'Kadhimiya', x: -6883, z: -5677, radius: 2150, elevation: 4.7,
    style: 'old', block: 58, angle: 0.14, density: 0.86,
    blurb: 'North-west holy city quarter surrounding the golden-domed Kadhimiya Shrine.',
  },
  {
    id: 'mansour', name: 'Al-Mansour', x: -7162, z: 1336, radius: 2800, elevation: 4.82,
    style: 'modern', block: 130, angle: 0.06, density: 0.62,
    blurb: 'West Baghdad district of towers, embassies and wide boulevards around Baghdad Tower.',
  },
  {
    id: 'hurriya', name: 'Al-Hurriya', x: -9673, z: -6011, radius: 2250, elevation: 4.74,
    style: 'dense', block: 64, angle: -0.1, density: 0.8,
    blurb: 'North-western residential sprawl of tight streets and neighbourhood markets.',
  },
  {
    id: 'sadr', name: 'Sadr City', x: 5209, z: -7013, radius: 4100, elevation: 4.68,
    style: 'dense', block: 64, angle: 0.04, density: 0.86,
    blurb: 'Sprawling north-eastern grid of tight streets and bustling neighbourhood markets.',
  },
  {
    id: 'newbaghdad', name: 'New Baghdad', x: 6325, z: 1225, radius: 2500, elevation: 4.76,
    style: 'modern', block: 130, angle: 0.09, density: 0.64,
    blurb: 'Eastern commercial quarter of mid-rise offices, malls and apartment blocks.',
  },
  {
    id: 'zawra', name: 'Zawra Park', x: -4465, z: 334, radius: 900, elevation: 4.8,
    style: 'park', block: 60, angle: 0, density: 0.05,
    blurb: 'The capital’s green lung — lawns, a great fountain and the Victory Arch parade ground.',
  },
  {
    id: 'jadriya', name: 'Al-Jadriya', x: -2697, z: 6234, radius: 1900, elevation: 4.72,
    style: 'villa', block: 72, angle: 0.1, density: 0.58,
    blurb: 'Riverside university district on the west bank, home to the Baghdad University campus.',
  },
  {
    id: 'dora', name: 'Al-Dora', x: -1767, z: 10687, radius: 2800, elevation: 4.7,
    style: 'villa', block: 72, angle: -0.07, density: 0.52,
    blurb: 'Southern residential and industrial district along the Tigris refinery road.',
  },
  {
    id: 'airport', name: 'Baghdad Airport', x: -16370, z: 7458, radius: 2900, elevation: 5.4,
    style: 'airport', block: 60, angle: 0, density: 0.05,
    blurb: 'Western gateway — 4 km runway, terminal hall and control tower on the desert plateau.',
  },
  {
    id: 'yarmouk', name: 'Al-Yarmouk', x: -5302, z: 3228, radius: 2100, elevation: 4.8,
    style: 'modern', block: 120, angle: 0.05, density: 0.6,
    blurb: 'West-baghdad residential and commercial quarter beside the airport expressway.',
  },
  {
    id: 'bayaa', name: 'Al-Bayaa', x: -1581, z: 5121, radius: 1750, elevation: 4.72,
    style: 'dense', block: 64, angle: 0.12, density: 0.78,
    blurb: 'Busy south-western neighbourhood of crowded markets and apartment rooftops.',
  },
  {
    id: 'saidiya', name: 'Al-Saidiya', x: -186, z: 8238, radius: 1800, elevation: 4.72,
    style: 'dense', block: 64, angle: -0.08, density: 0.74,
    blurb: 'Southern district on the east bank where the Tigris bends toward Dora.',
  },
  {
    id: 'zafaraniya', name: 'Al-Zafaraniya', x: 4930, z: 6791, radius: 2650, elevation: 4.72,
    style: 'dense', block: 64, angle: 0.06, density: 0.78,
    blurb: 'South-eastern working-class sprawl of long avenues and packed housing blocks.',
  },
  {
    id: 'shula', name: 'Al-Shula', x: -7627, z: -3451, radius: 1650, elevation: 4.76,
    style: 'dense', block: 62, angle: -0.1, density: 0.8,
    blurb: 'North-west residential district between Kadhimiya and Hurriya.',
  },
  {
    id: 'shaab', name: 'Al-Sha’ab', x: 744, z: -2338, radius: 1750, elevation: 4.74,
    style: 'dense', block: 64, angle: 0.11, density: 0.8,
    blurb: 'North-east district of stadiums, colleges and family neighbourhoods.',
  },
  {
    id: 'andalus', name: 'Al-Andalus', x: -6697, z: 2115, radius: 1600, elevation: 4.82,
    style: 'villa', block: 72, angle: 0.04, density: 0.58,
    blurb: 'Leafy west-baghdad villa quarter between Al-Mansour and Al-Yarmouk.',
  },
]

export function districtById(id: string): DistrictDef | undefined {
  return DISTRICTS.find((d) => d.id === id)
}

/** Lots per block side for a district (defaults by style). */
export function districtLots(d: DistrictDef): number {
  if (d.lots) return d.lots
  switch (d.style) {
    case 'old': case 'dense': case 'bazaar': return 3
    case 'midrise': case 'modern': case 'villa': return 2
    case 'civic': return 1
    default: return 1
  }
}

/** True when this district generates a local street grid / building lots. */
export function districtHasGrid(style: DistrictStyle): boolean {
  return style !== 'park' && style !== 'airport'
}
