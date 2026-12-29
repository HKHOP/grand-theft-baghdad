import * as THREE from 'three'
import type { CharacterMaterials } from './materials'
import { M, ball, capsule, deform, gauss, sstep } from './meshHelpers'

/**
 * Detailed head + neck, built inside the existing head/neck pivots.
 * All coordinates pre-bodyScale (~1.86 m reference figure, head group
 * local, feet-forward = +Z). Silhouette matches the old skull/jaw
 * balls so the head collision sphere in Character.ts still fits.
 */

/** Neck mesh for the neck pivot: tapered column, throat, traps. */
export function buildNeck(m: CharacterMaterials) {
  const g = new THREE.Group()
  const col = M(new THREE.CylinderGeometry(0.052, 0.066, 0.16, 20), m.skin, { y: 0.03 })
  g.add(col)
  // Adam's apple / throat front
  g.add(ball(m.skin, 0.03, { y: 0.055, z: 0.045, sx: 0.9, sy: 1.15, sz: 0.7 }, 14, 10))
  // Trapezius slopes running into the shoulders
  for (const s of [-1, 1] as const) {
    g.add(ball(m.skin, 0.075, { x: 0.085 * s, y: -0.045, sx: 1.25, sy: 0.62, sz: 0.95 }, 16, 12))
  }
  return g
}

/** Deformed skull: ellipsoid with jaw taper, cheekbones, brow, sockets. */
function skullGeometry() {
  const geo = new THREE.SphereGeometry(0.145, 48, 36)
  return deform(geo, (x, y, z) => {
    const nx = x / 0.145, ny = y / 0.145, nz = z / 0.145
    let X = x * 0.9, Y = y * 1.14, Z = z * 0.96
    // Jaw: stays broad through the cheek/mouth, rounding in only from
    // the lower jaw to the chin (the old full-height taper read as a
    // pointy diamond/alien face in renders).
    const low = sstep(-0.45, -0.95, ny)
    X *= 1 - 0.2 * low
    Z *= 1 - 0.1 * low
    // Chin pushes slightly forward at the very bottom front.
    const chin = gauss(ny + 0.92, 0.22) * sstep(0.2, 0.9, nz)
    Z += chin * 0.006
    // Cheekbones: gentle flare under the eyes, sides + front.
    const cheek = gauss(ny + 0.14, 0.22) * sstep(0.45, 0.9, Math.abs(nx)) * sstep(-0.2, 0.55, nz)
    const cf = 1 + cheek * 0.035
    X *= cf; Z *= 1 + (cheek * 0.03)
    // Brow ridge band across the front.
    const brow = gauss(ny - 0.3, 0.13) * sstep(0.35, 0.85, nz)
    Z += brow * 0.007
    // Eye sockets: shallow dents the eyeballs sit in.
    const sock = gauss(ny - 0.13, 0.17) * gauss(Math.abs(nx) - 0.4, 0.3) * sstep(0.4, 0.9, nz)
    const sf = 1 - sock * 0.1
    X *= sf; Z *= sf
    // Flatter back of the skull.
    if (Z < -0.1) Z = -0.1 - (Math.abs(Z) - 0.1) * 0.72
    return [X, Y, Z]
  })
}

/**
 * Hair shell generated ring-by-ring so the hairline is shaped per
 * direction: high on the forehead, down the sides past the ears'
 * tops, and lowest at the back. Rim jitter keeps it from reading as
 * a molded helmet edge.
 */
function hairGeometry() {
  const RINGS = 24, SEGS = 64
  const rx = 0.138, ry = 0.178, rz = 0.153
  const cy = 0.166, cz = -0.008
  // Broad, flat-topped front/back weighting (sin^p, not a narrow gaussian):
  // a narrow front peak made the hairline dip to a sharp widow's peak.
  const frontness = (phi: number) => Math.pow(Math.max(0, Math.sin(phi)), 1.2)
  const backness = (phi: number) => Math.pow(Math.max(0, -Math.sin(phi)), 1.4)
  const maxTheta = (phi: number) => {
    // phi = atan2(z, x): front = +PI/2, right(+x) = 0, back = -PI/2
    const front = frontness(phi), back = backness(phi)
    const jitter = Math.sin(phi * 7.3) * 0.018 + Math.sin(phi * 13.7 + 1.7) * 0.012
    // Front hairline at θ≈1.12 (2–3 cm above the brows), sides at ≈1.44
    // (above the ears, no bob), back down the nape at ≈1.82.
    return 1.44 - front * 0.32 + back * 0.38 + jitter
  }
  const positions: number[] = [], uvs: number[] = [], idx: number[] = []
  for (let j = 0; j <= RINGS; j++) {
    for (let i = 0; i <= SEGS; i++) {
      const phi = (i / SEGS) * Math.PI * 2
      const th = (j / RINGS) * maxTheta(phi)
      const dx = Math.cos(phi) * Math.sin(th), dy = Math.cos(th), dz = Math.sin(phi) * Math.sin(th)
      // A little swept-forward volume on top/front (short quiff) so the
      // crop reads as styled hair rather than a painted skullcap.
      const quiff = frontness(phi) * gauss(th - 0.55, 0.38)
      positions.push(
        dx * rx * (1 + quiff * 0.05),
        cy + dy * ry + quiff * 0.012,
        cz + dz * rz + quiff * 0.012,
      )
      uvs.push(i / SEGS * 3, j / RINGS)
    }
  }
  for (let j = 0; j < RINGS; j++) {
    for (let i = 0; i < SEGS; i++) {
      const a = j * (SEGS + 1) + i, b = a + 1, c = a + SEGS + 1, d = c + 1
      // CCW seen from outside: outward-facing normals (the old winding
      // was inside-out and FrontSide culled the outer hair surface).
      idx.push(a, b, c, b, d, c)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}

export function buildHead(m: CharacterMaterials) {
  const head = new THREE.Group()

  head.add(M(skullGeometry(), m.skin, { y: 0.16 }))

  // --- Hair: shaped shell with quiff volume (no spiky tufts — they
  // poked through as horns in the render; the shaped rim already reads
  // as a short crop, and sideburn bars looked like blocks before ears) ---
  head.add(M(hairGeometry(), m.hair))

  // --- Ears: outer shell + inner shadow cup ---
  for (const s of [-1, 1] as const) {
    head.add(ball(m.skin, 0.037, { x: 0.124 * s, y: 0.162, z: 0.002, sx: 0.48, sy: 1.06, sz: 0.78 }, 16, 12))
    head.add(ball(m.skinShadow, 0.023, { x: 0.139 * s, y: 0.165, z: 0.004, sx: 0.3, sy: 0.85, sz: 0.6, noCast: true }, 12, 10))
  }

  // --- Eyes: eyeball, iris, pupil, highlight, lids, lash line ---
  for (const s of [-1, 1] as const) {
    const ex = 0.052 * s, ey = 0.182, ez = 0.114
    head.add(ball(m.eyeWhite, 0.021, { x: ex, y: ey, z: ez, sx: 1.0, sy: 0.84, sz: 0.68, noCast: true }, 20, 14))
    head.add(M(new THREE.CircleGeometry(0.0105, 20), m.iris, { x: ex, y: ey, z: ez + 0.0152, noCast: true }))
    head.add(M(new THREE.CircleGeometry(0.0052, 16), m.pupil, { x: ex, y: ey, z: ez + 0.0162, noCast: true }))
    head.add(ball(m.eyeWhite, 0.0028, { x: ex + 0.004, y: ey + 0.005, z: ez + 0.0168, noCast: true }, 8, 6))
    // Upper/lower lids wrap the eyeball top and bottom
    head.add(ball(m.skin, 0.0235, { x: ex, y: ey + 0.011, z: ez - 0.002, sx: 1.2, sy: 0.64, sz: 0.72, noCast: true }, 18, 12))
    head.add(ball(m.skinShadow, 0.02, { x: ex, y: ey - 0.012, z: ez - 0.003, sx: 1.16, sy: 0.42, sz: 0.6, noCast: true }, 16, 10))
    // Lash line crescent along the upper lid edge
    const lash = M(new THREE.TorusGeometry(0.023, 0.0016, 6, 24, Math.PI), m.mouthDark, {
      x: ex, y: ey + 0.004, z: ez + 0.0135, sx: 1.15, sy: 0.8, noCast: true,
    })
    head.add(lash)
    // Brow: slim capsule, outer end wrapping back around the temple
    // (ry = +0.5*s — the old negative angle swung the outer end forward
    // off the forehead and read as floating bars).
    head.add(capsule(m.hair, 0.0055, 0.03, {
      x: 0.05 * s, y: 0.21, z: 0.129, ry: 0.5 * s, rz: Math.PI / 2 - 0.1 * s, noCast: true,
    }))
  }

  // --- Nose: one continuous ridge from brow to tip (a short bridge left
  // a visible gap and read as two floating pills), tip, nostril wings ---
  head.add(capsule(m.skin, 0.0105, 0.075, { y: 0.14, z: 0.131, rx: -0.56 }))
  head.add(ball(m.skin, 0.0145, { y: 0.106, z: 0.139, sx: 1.05, sy: 0.9, sz: 0.95 }, 16, 12))
  head.add(ball(m.skin, 0.0175, { y: 0.095, z: 0.126, sx: 1.35, sy: 0.56, sz: 0.72 }, 16, 12))
  for (const s of [-1, 1] as const) {
    head.add(ball(m.mouthDark, 0.0042, { x: 0.0105 * s, y: 0.0875, z: 0.134, sx: 1, sy: 0.55, sz: 0.45, noCast: true }, 10, 8))
  }

  // --- Mouth: closed lips + line on the (broadened) jaw surface.
  // z values derived from the deformed skull front z at each lip height,
  // ~3 mm proud — the previous z sat inside the new jaw and vanished. ---
  head.add(ball(m.lip, 0.013, { y: 0.056, z: 0.103, sx: 2.2, sy: 0.44, sz: 0.58, noCast: true }, 18, 12))
  head.add(ball(m.lip, 0.013, { y: 0.041, z: 0.084, sx: 1.9, sy: 0.55, sz: 0.62, noCast: true }, 18, 12))
  for (const s of [-1, 1] as const) {
    head.add(capsule(m.lip, 0.005, 0.012, {
      x: 0.026 * s, y: 0.05, z: 0.089, rz: Math.PI / 2 + 0.2 * s, noCast: true,
    }))
  }
  const mouthLine = M(new THREE.TorusGeometry(0.026, 0.0015, 6, 24, Math.PI), m.mouthDark, {
    y: 0.0485, z: 0.099, rz: Math.PI + 0.12, sx: 1.12, sy: 0.4, noCast: true,
  })
  head.add(mouthLine)

  return head
}
