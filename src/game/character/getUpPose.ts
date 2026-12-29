import type { CharacterRig } from './buildCharacter'

/**
 * The get-up animation: from lying on the ground → push up on the hands →
 * sit back on the heels → one knee up → crouch → stand. Keyframes on the
 * same procedural rig joints the walk cycle uses (radians, the rig's own
 * conventions: +spine.x = lean forward, −leg.x = thigh forward,
 * +shin.x = knee bend, −arm.x = arm forward, ±arm.z = arms out to the side,
 * −fore.x = elbow bend).
 *
 * The Character samples this by normalised time while it tweens the root
 * transform from the ragdoll pose back to standing, and cross-fades from the
 * frozen ragdoll joint angles in and the idle/walk animation out.
 */
export interface GetUpPose {
  hipsX: number
  spineX: number
  neckX: number
  headX: number
  legL: number
  legR: number
  shinL: number
  shinR: number
  armLx: number
  armRx: number
  armLz: number
  armRz: number
  foreL: number
  foreR: number
  ankleL: number
  ankleR: number
}

const POSE = (o: Partial<GetUpPose>): GetUpPose => ({
  hipsX: 0, spineX: 0, neckX: 0, headX: 0,
  legL: 0, legR: 0, shinL: 0, shinR: 0,
  armLx: 0, armRx: 0, armLz: 0, armRz: 0,
  foreL: 0, foreR: 0, ankleL: 0, ankleR: 0,
  ...o,
})

/** Keyframes: t = 0 (down, pushing) … 1 (standing). */
const KEYS: Array<{ t: number; p: GetUpPose }> = [
  // hands and knees, pushing off the ground
  { t: 0.0, p: POSE({
      hipsX: 0.16, spineX: 0.52, neckX: -0.22, headX: -0.16,
      legL: -1.46, legR: -1.46, shinL: 1.74, shinR: 1.74,
      armLx: -0.95, armRx: -0.95, armLz: -0.34, armRz: 0.34,
      foreL: -0.55, foreR: -0.55, ankleL: 0.35, ankleR: 0.35 }) },
  // sitting back on the heels, hands come in
  { t: 0.36, p: POSE({
      hipsX: 0.10, spineX: 0.60, neckX: -0.16, headX: -0.10,
      legL: -1.30, legR: -1.30, shinL: 1.90, shinR: 1.90,
      armLx: -0.46, armRx: -0.46, armLz: -0.30, armRz: 0.30,
      foreL: -0.66, foreR: -0.66, ankleL: 0.30, ankleR: 0.30 }) },
  // one knee up (half kneel) — the weight shifts over the front foot
  { t: 0.66, p: POSE({
      hipsX: 0.06, spineX: 0.56, neckX: -0.20, headX: -0.10,
      legL: -1.26, legR: -0.44, shinL: 1.30, shinR: 1.86,
      armLx: -0.34, armRx: -0.56, armLz: -0.22, armRz: 0.22,
      foreL: -0.50, foreR: -0.62, ankleL: 0.14, ankleR: 0.40 }) },
  // crouch standing up
  { t: 0.87, p: POSE({
      hipsX: 0.0, spineX: 0.33, neckX: -0.10, headX: -0.05,
      legL: -0.72, legR: -0.46, shinL: 0.96, shinR: 1.06,
      armLx: -0.10, armRx: -0.16, armLz: -0.12, armRz: 0.12,
      foreL: -0.36, foreR: -0.36, ankleL: 0.05, ankleR: 0.05 }) },
  // standing (matches the idle pose the animation will take over with)
  { t: 1.0, p: POSE({
      hipsX: 0, spineX: 0.06, neckX: 0, headX: 0,
      legL: 0, legR: 0, shinL: 0.05, shinR: 0.05,
      armLx: 0.04, armRx: 0.04, armLz: -0.06, armRz: 0.06,
      foreL: -0.22, foreR: -0.22 }) },
]

const smooth = (x: number) => x * x * (3 - 2 * x)

/** Sample the get-up pose at normalised time u (0..1). */
export function sampleGetUp(u: number): GetUpPose {
  const t = u < 0 ? 0 : u > 1 ? 1 : u
  let i = 0
  while (i + 1 < KEYS.length && t > KEYS[i + 1].t) i++
  if (i + 1 >= KEYS.length) return KEYS[KEYS.length - 1].p
  const a = KEYS[i], b = KEYS[i + 1]
  const k = smooth((t - a.t) / Math.max(1e-5, b.t - a.t))
  const out = {} as GetUpPose
  for (const key of Object.keys(a.p) as Array<keyof GetUpPose>) {
    out[key] = a.p[key] + (b.p[key] - a.p[key]) * k
  }
  return out
}

/** Write a sampled pose onto the rig (Euler channels, same as the walker). */
export function applyGetUpPose(rig: CharacterRig, p: GetUpPose) {
  rig.hips.rotation.set(p.hipsX, 0, 0)
  rig.spine.rotation.set(p.spineX, 0, 0)
  rig.neck.rotation.set(p.neckX, 0, 0)
  rig.head.rotation.set(p.headX, 0, 0)
  rig.legL.rotation.set(p.legL, 0, 0)
  rig.legR.rotation.set(p.legR, 0, 0)
  rig.shinL.rotation.set(p.shinL, 0, 0)
  rig.shinR.rotation.set(p.shinR, 0, 0)
  rig.armL.rotation.set(p.armLx, 0, p.armLz)
  rig.armR.rotation.set(p.armRx, 0, p.armRz)
  rig.foreL.rotation.set(p.foreL, 0, 0)
  rig.foreR.rotation.set(p.foreR, 0, 0)
  rig.ankleL.rotation.set(p.ankleL, 0, 0)
  rig.ankleR.rotation.set(p.ankleR, 0, 0)
}
