import { getTerrain, placeNameAt } from './terrain'

/**
 * Location script name at a world position (HUD bottom-right + pause map).
 * Derived from the generated terrain, the Tigris channel and the district
 * table — pure data, no Three.js import.
 */
export function zoneNameAt(x: number, z: number): string {
  return placeNameAt(getTerrain(), x, z)
}

export { placeNameAt }
