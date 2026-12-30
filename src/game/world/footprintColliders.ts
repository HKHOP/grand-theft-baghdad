/**
 * Collision boxes for a building footprint polygon.
 *
 * BoxCollider is axis-aligned only, so a rotated house used to collide as
 * ONE AABB around its whole footprint — a 16×10 m house at 45° blocked an
 * 18×18 m square, with invisible walls up to ~4 m off the visible walls
 * (the "collisions are offset by rotation" bug). Instead the polygon is
 * sliced into horizontal row runs (2–3.5 m bands), each run becoming a
 * tight AABB; vertically adjacent identical runs merge back together, so
 * axis-aligned buildings still collapse to one (or a few L-shaped) boxes
 * while rotated ones get a staircase hugging the walls to ~1 m.
 */

export interface FootprintBox { minX: number; maxX: number; minZ: number; maxZ: number }

type Pt = readonly [number, number] | { x: number; z: number }

function ptOf(p: Pt): [number, number] {
  return 'x' in p ? [p.x, p.z] : [p[0], p[1]]
}

export function footprintBoxes(input: readonly Pt[]): FootprintBox[] {
  const ring = input.map(ptOf)
  if (ring.length < 3) return []
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
  let area2 = 0
  for (let i = 0; i < ring.length; i++) {
    const [x, z] = ring[i]
    const [nx, nz] = ring[(i + 1) % ring.length]
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (z < minZ) minZ = z
    if (z > maxZ) maxZ = z
    area2 += x * nz - nx * z
  }
  const w = maxX - minX, h = maxZ - minZ
  const area = Math.abs(area2) / 2
  // Square-ish footprint (or tiny): the single AABB is already tight.
  if (area <= 0 || (w * h) / area < 1.22 || Math.max(w, h) < 5) {
    return [{ minX, maxX, minZ, maxZ }]
  }
  const cell = Math.min(3.5, Math.max(2.0, Math.max(w, h) / 7))
  const boxes: FootprintBox[] = []
  let prevRuns: FootprintBox[] = []
  for (let z0 = minZ; z0 < maxZ; z0 += cell) {
    const z1 = Math.min(maxZ, z0 + cell)
    const zc = (z0 + z1) / 2
    const xs: number[] = []
    for (let i = 0; i < ring.length; i++) {
      const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length]
      if ((az <= zc && bz > zc) || (bz <= zc && az > zc)) {
        xs.push(ax + ((zc - az) / (bz - az)) * (bx - ax))
      }
    }
    xs.sort((a, b) => a - b)
    const runs: FootprintBox[] = []
    for (let k = 0; k + 1 < xs.length; k += 2) {
      if (xs[k + 1] - xs[k] < 0.3) continue
      // Merge with an identical run directly above (axis-aligned groups).
      const above = prevRuns.find((b) => Math.abs(b.minX - xs[k]) < 0.05 && Math.abs(b.maxX - xs[k + 1]) < 0.05)
      if (above && Math.abs(above.maxZ - z0) < 0.05) {
        above.maxZ = z1
        runs.push(above)
      } else {
        const box = { minX: xs[k], maxX: xs[k + 1], minZ: z0, maxZ: z1 }
        boxes.push(box)
        runs.push(box)
      }
    }
    prevRuns = runs
  }
  return boxes.length ? boxes : [{ minX, maxX, minZ, maxZ }]
}
