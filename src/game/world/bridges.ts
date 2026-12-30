import { tigrisX } from './districts'
import { riverHalfAtZ } from './tigris'

/**
 * Real-scale road bridges across the Tigris. Each is a straight east-west
 * deck spanning the 240 m channel plus its banks, with a flattened landing
 * pad at both ends so the deck meets the ground flush.
 */
export interface BridgeDef {
  id: string
  name: string
  z: number
  westX: number
  eastX: number
  width: number
  /** Flat deck/landing elevation (m). */
  elevation: number
  /** Radius of the flattened landing pad at both ends. */
  pad: number
}

const DECK_ELEVATION = 5.3

function bridge(id: string, name: string, z: number, width: number): BridgeDef {
  const rx = tigrisX(z)
  // Span this reach's real channel width plus bank margins (see tigris.ts).
  const halfSpan = riverHalfAtZ(z) + 95
  return {
    id, name, z,
    westX: Math.round(rx - halfSpan),
    eastX: Math.round(rx + halfSpan),
    width, elevation: DECK_ELEVATION, pad: 90,
  }
}

export const BRIDGES: BridgeDef[] = [
  bridge('shuhada', 'Al-Shuhada Bridge', -1700, 24),
  bridge('aimma', "Al-A'imma Bridge", -3600, 24),
  bridge('sarafiya', 'Al-Sarafiya Bridge', -4700, 28),
  bridge('jumhuriya', 'Al-Jumhuriya Bridge', -900, 26),
  bridge('sinak', 'Al-Sinak Bridge', 0, 28),
  bridge('jadriya', 'Al-Jadriya Bridge', 6400, 26),
  bridge('dora', 'Al-Dora Bridge', 10800, 24),
]
