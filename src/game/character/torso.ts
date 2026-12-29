import * as THREE from 'three'
import type { CharacterMaterials } from './materials'
import { M, ball, deform, gauss } from './meshHelpers'

/**
 * Clothing for pelvis + torso, inside the existing hips/spine pivots.
 * Garments are profile-deformed cylinders (chest → waist → belly)
 * with collar, placket + buttons, chest pocket, cuffs of detail:
 * belt with buckle and loops, fly seam, front/back pockets.
 * All dimensions pre-bodyScale and matched to the old mesh extents
 * so core collision radii (hips/chest spheres) still fit.
 */

/** Shared shirt-body profile: radius factor by height t (0 bottom, 1 top). */
function shirtProfile(t: number, x: number, z: number, y: number): [number, number, number] {
  let f = 0.94 + (1 - Math.abs(t - 0.62) * 2) * 0.06        // waist pinch, chest fullness
  if (t > 0.88) f *= 1 - (t - 0.88) * 0.5                    // shoulder slope in
  let Z = z * f
  // Belly presses the front out low; pecs lift it high.
  if (z > 0) Z += z * (gauss(t - 0.3, 0.16) * 0.1 + gauss(t - 0.78, 0.14) * 0.07)
  // Back sits flatter.
  if (z < 0 && t < 0.55) Z *= 1 - 0.06 * (0.55 - t)
  return [x * f, y, Z]
}

function shirtBodyGeometry() {
  const geo = new THREE.CylinderGeometry(0.2, 0.158, 0.54, 32, 12)
  return deform(geo, (x, y, z) => shirtProfile((y + 0.27) / 0.54, x, z, y))
}

/** Front surface Z of the scaled shirt at height y (spine-local), centre x=0. */
function shirtFrontZ(y: number) {
  const t = Math.max(0, Math.min(1, y / 0.54))
  const r = 0.158 + (0.2 - 0.158) * t
  const f = (0.94 + (1 - Math.abs(t - 0.62) * 2) * 0.06) * (t > 0.88 ? 1 - (t - 0.88) * 0.5 : 1)
  const belly = gauss(t - 0.3, 0.16) * 0.1 + gauss(t - 0.78, 0.14) * 0.07
  return r * f * (1 + belly) * 0.66
}

/** Pelvis garment (hips pivot local): jeans top, belt, buckle, pockets. */
export function buildPelvis(m: CharacterMaterials) {
  const g = new THREE.Group()

  // Jeans seat: slightly flattened, buttocks bulge at the back-low.
  const seatGeo = new THREE.CylinderGeometry(0.175, 0.152, 0.22, 28, 6)
  deform(seatGeo, (x, y, z) => {
    let Z = z
    if (z < 0) Z -= gauss((y + 0.05) * 6, 1) * 0.012
    return [x, y, Z]
  })
  g.add(M(seatGeo, m.pants, { y: -0.02, sx: 1.12, sy: 1, sz: 0.74 }))

  // Waistband + leather belt (top peek under the shirt hem)
  g.add(M(new THREE.CylinderGeometry(0.178, 0.176, 0.05, 28), m.pantsDark, { y: 0.07, sx: 1.12, sz: 0.74 }))
  g.add(M(new THREE.CylinderGeometry(0.182, 0.18, 0.04, 28), m.belt, { y: 0.012, sx: 1.12, sz: 0.745 }))

  // Buckle: metal frame with dark inset, centred on the belt front
  const buckleZ = 0.134
  g.add(M(new THREE.BoxGeometry(0.05, 0.032, 0.008), m.buckle, { y: 0.012, z: buckleZ }))
  g.add(M(new THREE.BoxGeometry(0.032, 0.017, 0.009), m.belt, { y: 0.012, z: buckleZ + 0.0005 }))

  // Belt loops
  for (const s of [-1, 1] as const) {
    g.add(M(new THREE.BoxGeometry(0.018, 0.052, 0.007), m.belt, {
      x: 0.108 * s, y: 0.018, z: 0.118, ry: 0.55 * s,
    }))
    g.add(M(new THREE.BoxGeometry(0.018, 0.052, 0.007), m.belt, {
      x: 0.108 * s, y: 0.018, z: -0.118, ry: Math.PI - 0.55 * s,
    }))
  }

  // Fly seam down the front centre
  g.add(M(new THREE.BoxGeometry(0.013, 0.1, 0.006), m.pantsDark, { y: -0.045, z: 0.121, rx: 0.14 }))

  // Front scoop pockets + back patch pockets
  for (const s of [-1, 1] as const) {
    const fp = new THREE.Group()
    fp.position.set(0.106 * s, -0.045, 0.097)
    fp.rotation.set(0.08, 0.52 * s, 0)
    fp.add(M(new THREE.BoxGeometry(0.072, 0.095, 0.009), m.pantsDark))
    fp.add(M(new THREE.BoxGeometry(0.074, 0.012, 0.01), m.pants, { y: 0.05, z: 0.001 }))
    g.add(fp)
    g.add(M(new THREE.BoxGeometry(0.08, 0.1, 0.009), m.pantsDark, {
      x: 0.098 * s, y: -0.055, z: -0.104, ry: Math.PI - 0.5 * s,
    }))
  }
  return g
}

/** Torso garment (spine pivot local): button shirt over undershirt. */
export function buildTorso(m: CharacterMaterials) {
  const spine = new THREE.Group()

  // Shirt body + hem band
  spine.add(M(shirtBodyGeometry(), m.shirt, { y: 0.27, sx: 1.18, sz: 0.66 }))
  spine.add(M(new THREE.CylinderGeometry(0.163, 0.161, 0.042, 32, 1, true), m.shirtDark, {
    y: 0.022, sx: 1.18, sz: 0.66,
  }))
  // Shoulder cap mass where the sleeves start
  spine.add(ball(m.shirt, 0.172, { y: 0.498, sx: 1.22, sy: 0.55, sz: 0.7 }, 24, 16))

  // Back yoke seam patch across the upper back
  const yokeGeo = new THREE.CylinderGeometry(0.199, 0.196, 0.05, 16, 1, true, Math.PI - 1.0, 2.0)
  spine.add(M(yokeGeo, m.shirtDark, { y: 0.468, sx: 1.18, sz: 0.66 }))

  // Placket + buttons down the front centre
  for (const y of [0.13, 0.25, 0.37, 0.47]) {
    const z = shirtFrontZ(y) + 0.002
    const tilt = (shirtFrontZ(y + 0.03) - shirtFrontZ(y - 0.03)) / 0.06
    spine.add(M(new THREE.CylinderGeometry(0.0105, 0.0105, 0.005, 14), m.button, {
      y, z, rx: Math.PI / 2 - Math.atan(tilt) * 0.6,
    }))
  }

  // Chest pocket with flap + button (character's left chest)
  const pocket = new THREE.Group()
  pocket.position.set(0.096, 0.375, 0.116)
  pocket.rotation.set(-0.06, 0.34, 0.05)
  pocket.add(M(new THREE.BoxGeometry(0.086, 0.105, 0.009), m.shirtDark))
  pocket.add(M(new THREE.BoxGeometry(0.088, 0.032, 0.013), m.shirt, { y: 0.045, z: 0.002 }))
  pocket.add(M(new THREE.CylinderGeometry(0.008, 0.008, 0.005, 12), m.button, {
    y: 0.045, z: 0.01, rx: Math.PI / 2,
  }))
  spine.add(pocket)

  // Undershirt visible in the open V + ribbed crew collar on top
  const vGeo = new THREE.ShapeGeometry(new THREE.Shape()
    .moveTo(-0.036, 0.046).lineTo(0.036, 0.046).lineTo(0, -0.042).closePath())
  spine.add(M(vGeo, m.undershirt, { y: 0.497, z: 0.135, rx: -0.18 }))
  spine.add(M(new THREE.CylinderGeometry(0.083, 0.097, 0.055, 24), m.undershirt, {
    y: 0.532, sx: 1, sz: 0.82,
  }))
  // Open shirt collar flaps + collar band
  const collarBand = M(new THREE.TorusGeometry(0.093, 0.017, 10, 28), m.shirtDark, {
    y: 0.53, rx: Math.PI / 2, sx: 1.12, sy: 0.85,
  })
  spine.add(collarBand)
  for (const s of [-1, 1] as const) {
    spine.add(M(new THREE.BoxGeometry(0.052, 0.115, 0.008), m.shirtDark, {
      x: 0.056 * s, y: 0.478, z: 0.124, rx: -0.16, ry: 0.42 * s, rz: -0.48 * s,
    }))
  }

  return spine
}
