import { insideBaghdad } from './baghdad'
import { placeIndex } from './PlaceIndex'
import { roadNetwork } from './RoadNetwork'
import { getTerrain } from './terrain'

/**
 * Where am I? — the name shown in the HUD's location script and the pause map.
 *
 * Everything comes from OpenStreetMap: first a named place you're standing in
 * (a square, park, campus, hospital, stadium, the airport, a market), then the
 * street you're on, then the neighbourhood / quarter / district polygon, and
 * finally the city itself.
 */

/** Kinds 1..7 are the small, specific places. */
const POI_MAX_KIND = 7
const ANY_KIND = 14

let lastKey = ''
let lastName = ''

function compute(x: number, z: number): string {
  const idx = placeIndex()

  // 1. A specific named place: square, park, campus, hospital, stadium, airport.
  if (idx) {
    const poi = idx.areaAt(x, z, POI_MAX_KIND) || idx.pointAt(x, z, POI_MAX_KIND)
    if (poi) return poi
  }

  // 2. The named street you are standing on.
  const net = roadNetwork()
  if (net) {
    const road = net.roadAt(x, z)
    if (road) return road
  }

  // 3. Neighbourhood / quarter / district / landuse polygon, else a point POI.
  if (idx) {
    const area = idx.areaAt(x, z, ANY_KIND)
    if (area) return area
    const point = idx.pointAt(x, z, ANY_KIND)
    if (point) return point
  }

  // 4. The Tigris (OSM name for the river) and the city itself.
  const h = getTerrain().heightAt(x, z)
  if (h < 0.35) return 'نهر دجلة'
  return insideBaghdad(x, z) ? 'بغداد' : 'خارج بغداد'
}

export function zoneNameAt(x: number, z: number): string {
  // The HUD asks every frame; only re-resolve when the body actually moves.
  const key = Math.round(x / 4) * 100003 + Math.round(z / 4)
  const skey = String(key)
  if (skey === lastKey) return lastName
  lastKey = skey
  lastName = compute(x, z) || 'بغداد'
  return lastName
}

