import * as THREE from 'three'
import type { CharacterMaterials } from './materials'
import { M, ball, capsule } from './meshHelpers'

/**
 * A proper shoe, built at the ankle pivot (local origin, toe +Z) —
 * replacing the old brick box. Layered construction:
 *   outsole (extruded footprint, rubber) → cream midsole stripe →
 *   parametric leather upper (cross-sections heel→toe, toe spring)
 *   → toe cap + seam, heel counter, tongue, 4 lace bars, collar.
 * Footprint (-0.09…+0.182) and sole depth (bottom ≈ -0.035, the old
 * box's underside) match the previous shoe, so foot planting and the
 * foot collision anchors are unaffected.
 */

const HEEL_Z = -0.092, TOE_Z = 0.18

function profileAt(pts: Array<[number, number]>, t: number) {
  for (let i = 1; i < pts.length; i++) {
    if (t <= pts[i][0]) {
      const [t0, v0] = pts[i - 1], [t1, v1] = pts[i]
      const f = (t - t0) / Math.max(1e-6, t1 - t0)
      const s = f * f * (3 - 2 * f)
      return v0 + (v1 - v0) * s
    }
  }
  return pts[pts.length - 1][1]
}

// Half-width along the shoe length: narrow heel, waist, full ball, toe taper.
const WIDTH: Array<[number, number]> = [
  [0, 0.032], [0.08, 0.052], [0.25, 0.047], [0.55, 0.056], [0.78, 0.058], [0.92, 0.05], [1, 0.014],
]
// Top line height above the sole edge: high heel + ankle quarters wrapping
// the sock, slight saddle, vamp, low toe. (A low dip at the ankle let the
// sock poke through the flank as a white patch instead of emerging from
// the collar opening.)
const HEIGHT: Array<[number, number]> = [
  [0, 0.078], [0.15, 0.07], [0.35, 0.06], [0.55, 0.057], [0.75, 0.048], [0.9, 0.032], [1, 0.012],
]

/** Leather upper as a swept half-ellipse section loft, heel-capped. */
function upperGeometry() {
  const STEPS = 26, ARC = 18
  const positions: number[] = [], uvs: number[] = [], idx: number[] = []
  for (let j = 0; j <= STEPS; j++) {
    const t = j / STEPS
    const z = HEEL_Z + (TOE_Z - HEEL_Z) * t
    const hw = profileAt(WIDTH, t)
    const top = profileAt(HEIGHT, t)
    // Sole edge line: toe springs up at the front.
    const soleY = -0.01 + (t > 0.84 ? (t - 0.84) / 0.16 * 0.014 : 0)
    for (let i = 0; i <= ARC; i++) {
      const a = (i / ARC) * Math.PI
      const x = Math.cos(a) * hw
      const y = soleY + Math.pow(Math.sin(a), 0.85) * top
      positions.push(x, y, z)
      uvs.push(i / ARC * 2, t * 3)
    }
  }
  const W = ARC + 1
  for (let j = 0; j < STEPS; j++) {
    for (let i = 0; i < ARC; i++) {
      const a = j * W + i, b = a + 1, c = a + W, d = c + 1
      idx.push(a, b, c, b, d, c)
    }
  }
  // Heel cap: fan the first section to a centre point set into the heel.
  const centre = positions.length / 3
  positions.push(0, 0.018, HEEL_Z - 0.01)
  uvs.push(0.5, 0)
  for (let i = 0; i < ARC; i++) idx.push(centre, i + 1, i)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}

/** Footprint outline (x = width, y = shoe-local Z) for the sole extrusions. */
function soleGeometry(depth: number, bevel: number, shrink = 1) {
  const s = shrink
  const shape = new THREE.Shape()
  shape.moveTo(0, -0.095 * s)
  shape.quadraticCurveTo(0.054 * s, -0.088 * s, 0.052 * s, -0.055 * s) // heel right
  shape.quadraticCurveTo(0.045 * s, 0.0, 0.056 * s, 0.07 * s)          // arch → ball
  shape.quadraticCurveTo(0.06 * s, 0.13 * s, 0.042 * s, 0.165 * s)     // toe right
  shape.quadraticCurveTo(0.02 * s, 0.184 * s, 0, 0.184 * s)            // toe front
  shape.quadraticCurveTo(-0.02 * s, 0.184 * s, -0.042 * s, 0.165 * s)
  shape.quadraticCurveTo(-0.06 * s, 0.13 * s, -0.056 * s, 0.07 * s)
  shape.quadraticCurveTo(-0.045 * s, 0.0, -0.052 * s, -0.055 * s)
  shape.quadraticCurveTo(-0.054 * s, -0.088 * s, 0, -0.095 * s)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, steps: 1,
  })
  return geo
}

export function buildShoe(m: CharacterMaterials) {
  const shoe = new THREE.Group()

  // Outsole + midsole stripe (extrude depth runs downward after rotX);
  // outsole bottom lands at y=0 world (sole at -0.031 pre-scale = ankle height).
  shoe.add(M(soleGeometry(0.014, 0.005), m.sole, { y: -0.016, rx: Math.PI / 2 }))
  shoe.add(M(soleGeometry(0.01, 0.004, 0.96), m.midsole, { y: -0.007, rx: Math.PI / 2 }))

  // Leather upper, heel counter and toe cap
  shoe.add(M(upperGeometry(), m.shoeUpper))
  shoe.add(ball(m.shoeDark, 0.047, { y: 0.02, z: -0.076, sx: 1.08, sy: 0.82, sz: 0.55 }, 20, 14))
  shoe.add(ball(m.shoeDark, 0.05, { y: 0.01, z: 0.13, sx: 1.06, sy: 0.52, sz: 1.3 }, 20, 14))
  // Toe-cap seam ring
  shoe.add(M(new THREE.TorusGeometry(0.049, 0.0022, 6, 28), m.stitch, {
    y: 0.016, z: 0.102, sx: 1.12, sy: 0.45, noCast: true,
  }))

  // Padded ankle collar framing the opening + heel pull tab. Wide enough
  // (x inner ≈ 2.3 cm pre-scale) that the sock emerges through the ring
  // instead of overlapping it and flashing white at the sides.
  shoe.add(M(new THREE.TorusGeometry(0.042, 0.011, 10, 24), m.shoeDark, {
    y: 0.06, z: -0.016, rx: Math.PI / 2, sx: 0.95, sy: 1.0,
  }))
  shoe.add(M(new THREE.BoxGeometry(0.02, 0.032, 0.006), m.lace, {
    y: 0.066, z: -0.09, rx: 0.35,
  }))

  // Tongue under the laces: narrow strip along the vamp from collar to toe.
  // Kept low (top ≈ 0.043) so the lace bars sit on top of it, not buried.
  shoe.add(capsule(m.shoeDark, 0.024, 0.06, {
    y: 0.03, z: 0.022, rx: -1.15, sx: 0.7, sz: 0.5,
  }))

  // Four lace bars on top of the tongue/vamp, following the upper's top
  // line (y = -0.01 + HEIGHT profile at each z) + ~4 mm.
  for (const lz of [-0.005, 0.016, 0.037, 0.058]) {
    const t = (lz - HEEL_Z) / (TOE_Z - HEEL_Z)
    const ly = -0.01 + profileAt(HEIGHT, t) + 0.0045
    shoe.add(capsule(m.lace, 0.0042, 0.04, { y: ly, z: lz, rz: Math.PI / 2 }))
  }
  return shoe
}
