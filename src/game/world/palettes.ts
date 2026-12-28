import type { DistrictStyle } from './types'
import { clamp } from './random'

/** Outer building colours per district style — warm Baghdad dust, brick and glass. */
export const BUILDING_PALETTES: Record<DistrictStyle, number[]> = {
  old: [0xc59a6a, 0xb88455, 0xd2b488, 0xa8774f, 0xdcc29a, 0xbf8f63, 0xc9a77d],
  dense: [0xc3b199, 0xb39f88, 0xcdb78f, 0xa99277, 0xbfa47e, 0xd1bfa4, 0x9d8a72],
  modern: [0xcfc5b2, 0xdcd5c7, 0xb8ac96, 0x9fb4c2, 0xc7b18e, 0xa9b9c4, 0xbfb6a6],
  midrise: [0xcdbfa6, 0xbca98c, 0xd6c9b3, 0xb3a184, 0xc4b193, 0xa99378],
  villa: [0xe1d1b2, 0xd7b38b, 0xe9dec7, 0xcda27a, 0xdcc6a2, 0xc7ad88],
  civic: [0xd8ccb5, 0xcabca1, 0xded4c0, 0xb9ac93, 0xc6b89d],
  park: [0xcdbfa4],
  airport: [0xd2d6d8, 0xbcc3c7],
  bazaar: [0xc98f4a, 0xb5522f, 0xd9b58c, 0xa8774f, 0x2e7d6b, 0xe0b35a],
}

/** Terrain vertex colours. */
export const GROUND_COLORS = {
  seabed: 0x6a7a6b,
  wetSand: 0xb8a57e,
  sand: 0xc9b388,
  scrub: 0xa39b6b,
  dryGrass: 0x9c9a63,
  hill: 0x9b8a66,
  rock: 0x8f7f68,
  park: 0x6f8f55,
}

/** Multiply-style hex colour jitter (amount ≈ ±fraction). */
export function colorVariation(hex: number, amount: number): number {
  const r = (hex >> 16) & 255, g = (hex >> 8) & 255, b = hex & 255
  const f = 1 + amount
  const rr = clamp(Math.round(r * f), 0, 255), gg = clamp(Math.round(g * f), 0, 255), bb = clamp(Math.round(b * f), 0, 255)
  return (rr << 16) | (gg << 8) | bb
}

/** Linear blend of two hex colours. */
export function mixHex(a: number, b: number, t: number): number {
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255
  const r = Math.round(ar + (br - ar) * t), g = Math.round(ag + (bg - ag) * t), bl = Math.round(ab + (bb - ab) * t)
  return (r << 16) | (g << 8) | bl
}
