import * as THREE from 'three'
import type { CharacterMaterials } from './materials'
import { M, ball, capsule } from './meshHelpers'

/**
 * A relaxed hanging hand, built at the wrist (local origin, fingers
 * pointing down -Y). Palm faces inward toward the thigh (normal ∓X),
 * thumb forward (+Z) — the natural hang. Fingers are individual
 * tapered capsules with a slight curl and fan; nails sit on the
 * backs. Total reach ≈ old hand ball (±2 cm) so hand collision
 * anchors in Character.ts/bodyCollision.ts stay valid.
 *
 * side: -1 = rig-left arm (at -X), +1 = rig-right arm (at +X).
 */
export function buildHand(m: CharacterMaterials, side: 1 | -1) {
  const hand = new THREE.Group()
  const curl = -side * 0.22 // fingertips curl toward the palm (inward)

  // Palm: flattened mass, thickest at the heel of the hand
  hand.add(ball(m.skin, 0.046, { y: -0.04, sx: 0.52, sy: 1.28, sz: 0.98 }, 20, 14))
  // Thenar (thumb mound) + knuckle row
  hand.add(ball(m.skin, 0.028, { x: side * 0.006, y: -0.048, z: 0.026, sx: 0.62, sy: 1.1, sz: 0.8 }, 14, 10))
  hand.add(ball(m.skin, 0.04, { y: -0.088, sx: 0.5, sy: 0.9, sz: 0.95 }, 16, 12))

  // Four fingers along the palm's front-back axis (index toward +Z)
  const fingers: Array<{ z: number; len: number; r: number }> = [
    { z: 0.031, len: 0.05, r: 0.0098 },  // index
    { z: 0.0105, len: 0.058, r: 0.0102 }, // middle
    { z: -0.0105, len: 0.053, r: 0.0098 }, // ring
    { z: -0.030, len: 0.043, r: 0.0084 }, // pinky
  ]
  for (const f of fingers) {
    const fan = -Math.sign(f.z) * 0.07
    const cy = -0.098 - f.len / 2 + 0.012
    hand.add(capsule(m.skin, f.r, f.len - f.r * 1.2, {
      x: -side * 0.005, y: cy, z: f.z, rx: fan, rz: curl,
    }))
    // Nail plate on the back of the fingertip (outward -palm side)
    hand.add(ball(m.nail, f.r * 0.62, {
      x: side * 0.0045, y: cy - f.len * 0.32, z: f.z * 1.12,
      sx: 0.42, sy: 0.85, sz: 0.78, noCast: true,
    }, 10, 8))
  }

  // Thumb: angled forward-down from the thenar mound
  hand.add(capsule(m.skin, 0.0115, 0.034, {
    x: -side * 0.002, y: -0.062, z: 0.04, rx: -0.62, rz: curl * 0.7,
  }))
  hand.add(ball(m.nail, 0.008, {
    x: side * 0.008, y: -0.082, z: 0.056, sx: 0.45, sy: 0.8, sz: 0.8, noCast: true,
  }, 10, 8))
  return hand
}
