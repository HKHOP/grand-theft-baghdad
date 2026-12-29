import * as THREE from 'three'
import type { CharacterMaterials } from './materials'
import { M, ball, limb } from './meshHelpers'
import { buildHand } from './hands'
import { buildShoe } from './shoes'

/**
 * Arms and legs assembled inside the existing pivots. Joint positions
 * are IDENTICAL to the old rig (shoulder ±0.255/0.44, elbow -0.30,
 * hand anchor -0.31; hip ±0.115/-0.06, knee -0.46, ankle -0.405,
 * foot anchor +0.05z) — only the meshes between the joints changed:
 * short sleeves with cuffs over skin upper arms, muscle masses,
 * tapered jeans with rolled cuffs and socks, detailed hands/shoes.
 */

export function buildArm(m: CharacterMaterials, side: 1 | -1, spine: THREE.Group) {
  const shoulder = new THREE.Group()
  shoulder.position.set(0.255 * side, 0.44, 0)
  spine.add(shoulder)

  // Deltoid cap (shirt) over the shoulder joint
  shoulder.add(ball(m.shirt, 0.075, { y: -0.012, sx: 1.02, sy: 1.14, sz: 1.02 }, 20, 14))
  // Short sleeve + cuff band
  const sleeve = limb(0.074, 0.068, 0.185, m.shirt)
  shoulder.add(sleeve)
  shoulder.add(M(new THREE.CylinderGeometry(0.07, 0.067, 0.03, 20), m.shirtDark, { y: -0.182 }))
  // Skin upper arm emerging under the sleeve; elbow cap at the pivot
  const upperSkin = limb(0.057, 0.047, 0.2, m.skin)
  upperSkin.position.y = -0.1
  shoulder.add(upperSkin)
  shoulder.add(ball(m.skin, 0.047, { y: -0.3 }, 16, 12))

  const fore = new THREE.Group()
  fore.position.y = -0.3
  shoulder.add(fore)
  fore.add(limb(0.047, 0.034, 0.26, m.skin))
  // Forearm muscle mass (flexor bulge, upper third)
  fore.add(ball(m.skin, 0.049, { y: -0.08, sx: 0.98, sy: 1.65, sz: 0.98 }, 18, 12))
  // Wrist taper into the hand
  fore.add(M(new THREE.CylinderGeometry(0.035, 0.03, 0.055, 16), m.skin, { y: -0.257 }))

  const hand = buildHand(m, side)
  hand.position.y = -0.27
  fore.add(hand)
  const handAnchor = new THREE.Group()
  handAnchor.position.y = -0.31
  fore.add(handAnchor)
  return { shoulder, fore, handAnchor }
}

export function buildLeg(m: CharacterMaterials, side: 1 | -1, hips: THREE.Group) {
  const hip = new THREE.Group()
  hip.position.set(0.115 * side, -0.06, 0)
  hips.add(hip)

  // Jeans thigh + quadriceps mass on the front
  hip.add(limb(0.09, 0.072, 0.44, m.pants))
  hip.add(ball(m.pants, 0.074, { y: -0.17, z: 0.02, sx: 0.95, sy: 1.85, sz: 0.95 }, 18, 12))

  const shin = new THREE.Group()
  shin.position.y = -0.46
  hip.add(shin)
  shin.add(ball(m.pants, 0.066, { y: 0, sx: 1, sy: 0.9, sz: 1 }, 16, 12)) // knee
  // Jeans shin with calf mass at the back, rolled cuff at the bottom.
  // Cuff stops above the shoe collar so the sock, collar and lace area
  // stay visible (a longer leg hung over the vamp and hid the laces).
  shin.add(limb(0.063, 0.049, 0.315, m.pants))
  shin.add(ball(m.pants, 0.057, { y: -0.12, z: -0.016, sx: 0.95, sy: 1.55, sz: 0.9 }, 18, 12))
  shin.add(M(new THREE.CylinderGeometry(0.05, 0.053, 0.038, 20), m.pantsDark, { y: -0.303 }))

  // Ankle pivot: sock above the shoe collar, shoe hangs from here
  const ankle = new THREE.Group()
  ankle.position.set(0, -0.405, 0)
  shin.add(ankle)
  ankle.add(M(new THREE.CylinderGeometry(0.023, 0.026, 0.075, 16), m.sock, { y: 0.062 }))
  ankle.add(buildShoe(m))
  const footAnchor = new THREE.Group()
  footAnchor.position.set(0, 0, 0.05)
  ankle.add(footAnchor)
  return { hip, shin, ankle, footAnchor }
}
