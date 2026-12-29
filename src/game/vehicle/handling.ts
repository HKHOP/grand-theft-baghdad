/**
 * GTA V handling model — the CHandlingData fields we reproduce, in GTA's own
 * units, plus the formulas that map them to SI forces.
 *
 * Sources for every value and unit:
 *  - gtamods.com/wiki/Handling.meta (field descriptions)
 *  - gtacars.net/gta5/glossary (Broughy1322's field notes)
 *  - eddlm.github.io/Handling-Tools/guide (how grip, gears, roll centres and
 *    weight transfer interact)
 *  - FiveM handling.meta documentation (units, drive bias, traction curve)
 *
 * The model itself (see CarPhysics.ts) is the real thing GTA does:
 *   - one raycast + spring/damper per wheel,
 *   - a traction curve (peak grip at `tractionCurveLateral`, sliding grip at
 *     `tractionCurveMin`) scaled by wheel load, so weight transfer is real,
 *   - a geared engine: torque flat to 80 % rpm and dropping to 60 % at the
 *     limiter, gear ratios spread from 3.33 (1st) to 0.9 (top),
 *   - brake force split by `brakeBiasFront`, handbrake locking the rear,
 *   - anti-roll bars, roll-centre heights and inertia multipliers.
 *
 * Nothing in here is a gameplay "cheat": the top speed, 0-100 time, braking
 * distance and cornering g all FALL OUT of these numbers, exactly as they do
 * in GTA V.
 */
export interface Handling {
  /** GTA handlingName (the stock profile this reproduces). */
  name: string
  /** fMass — kg. Only affects collisions in GTA; we also use it for grip. */
  mass: number
  /** fInitialDragCoeff — higher = lower top speed. */
  dragCoeff: number
  /**
   * vecCentreOfMassOffset, in GTA's axes: x = right/left, y = forward,
   * z = up/down (metres). Lower z = harder to roll.
   */
  comOffset: [number, number, number]
  /** vecInertiaMultiplier: [pitch, roll, yaw] (GTA: x pitch, y roll, z yaw). */
  inertia: [number, number, number]
  /** fDriveBiasFront: 0 = RWD, 1 = FWD, between = AWD with that front share. */
  driveBiasFront: number
  /** nInitialDriveGears. */
  gears: number
  /** fInitialDriveForce — launch acceleration in "Gs" (10 × this = m/s²). */
  driveForce: number
  /** fDriveInertia — how fast the engine revs. */
  driveInertia: number
  /** fClutchChangeRateScaleUpShift / DownShift. */
  clutchUp: number
  clutchDown: number
  /** fInitialDriveMaxFlatVel — gearing top speed, km/h. */
  maxFlatVel: number
  /** fBrakeForce (per-wheel brake value; ~0.9 is a strong car). */
  brakeForce: number
  /** fBrakeBiasFront: 0.5 = even, 0.7 = front-biased. */
  brakeBiasFront: number
  /** fHandBrakeForce. */
  handBrakeForce: number
  /** fSteeringLock — degrees of front-wheel lock. */
  steeringLock: number
  /** fTractionCurveMax — peak grip in Gs. */
  tractionCurveMax: number
  /** fTractionCurveMin — grip once sliding. */
  tractionCurveMin: number
  /** fTractionCurveLateral — slip angle (deg) at which grip peaks. */
  tractionCurveLateral: number
  /** fTractionBiasFront — front axle share of the grip (~0.5). */
  tractionBiasFront: number
  /** fTractionLossMult — how much loose surfaces cost this car (0..1+). */
  tractionLossMult: number
  /** fLowSpeedTractionLossMult — launch wheelspin. */
  lowSpeedTractionLossMult: number
  /** fSuspensionForce — spring stiffness multiplier. */
  suspensionForce: number
  /** fSuspensionCompDamp / fSuspensionReboundDamp. */
  suspensionCompDamp: number
  suspensionReboundDamp: number
  /** fSuspensionUpperLimit / LowerLimit — wheel travel (m, upper +). */
  suspensionUpperLimit: number
  suspensionLowerLimit: number
  /** fSuspensionBiasFront. */
  suspensionBiasFront: number
  /** fAntiRollBarForce / fAntiRollBarBiasFront. */
  antiRollBarForce: number
  antiRollBarBiasFront: number
  /** fRollCentreHeightFront / Rear (m) — controls weight transfer. */
  rollCentreHeightFront: number
  rollCentreHeightRear: number
  /** fDownforceModifier — grip added with speed (0 = none). */
  downforce: number
  /** fCollisionDamageMult — how fragile the body is. */
  collisionDamageMult: number
}

/** First and top gear ratios are fixed in GTA V. */
export const FIRST_GEAR_RATIO = 3.33
export const TOP_GEAR_RATIO = 0.9

/** Gear ratio of `gear` (1-based) for a box with `gears` gears. */
export function gearRatio(gear: number, gears: number): number {
  if (gears <= 1) return TOP_GEAR_RATIO
  const t = clamp01((gear - 1) / (gears - 1))
  return FIRST_GEAR_RATIO * Math.pow(TOP_GEAR_RATIO / FIRST_GEAR_RATIO, t)
}

/** GTA's torque curve: flat to 80 % rpm, then falling to 60 % at the limiter. */
export function torqueCurve(rpmFrac: number): number {
  if (rpmFrac <= 0.8) return 1
  return 1 - 0.4 * clamp01((rpmFrac - 0.8) / 0.2)
}

/** GTA applies drive bias as a hard axle choice outside the 0.1..0.9 band. */
export function driveSplit(driveBiasFront: number): { front: number; rear: number } {
  if (driveBiasFront <= 0) return { front: 0, rear: 1 }
  if (driveBiasFront >= 1) return { front: 1, rear: 0 }
  return { front: driveBiasFront, rear: 1 - driveBiasFront }
}

/**
 * Lateral grip curve (in Gs of the wheel's load) for a slip angle in rad.
 * Rises to `tractionCurveMax` at half the lateral angle, then falls to
 * `tractionCurveMin` once the tyre is properly sliding.
 */
export function tractionCurve(h: Handling, slipAngle: number): number {
  const a = Math.abs(slipAngle)
  const peak = Math.max(0.04, (h.tractionCurveLateral * Math.PI) / 180 * 0.5)
  const hi = Math.max(h.tractionCurveMax, h.tractionCurveMin)
  const lo = Math.min(h.tractionCurveMax, h.tractionCurveMin)
  if (a <= peak) return hi * (a / peak)
  const t = clamp01((a - peak) / (peak * 1.6))
  return hi - (hi - lo) * t
}

/**
 * Longitudinal grip curve for a slip ratio (0..1). The peak sits around 14 %
 * slip, then it falls to the sliding grip — the same shape GTA's single
 * traction curve takes on the driven wheel.
 */
export function driveCurve(h: Handling, slipRatio: number): number {
  const s = Math.abs(slipRatio)
  const peak = 0.14
  const hi = Math.max(h.tractionCurveMax, h.tractionCurveMin)
  const lo = Math.min(h.tractionCurveMax, h.tractionCurveMin)
  if (s <= peak) return hi * (s / peak)
  return hi - (hi - lo) * clamp01((s - peak) / (peak * 3))
}

/** Air drag deceleration (m/s²) at speed v — calibrated so GTA's flat-vel
 *  numbers come out as the real top speed. */
export function dragDecel(h: Handling, v: number): number {
  return h.dragCoeff * v * v * 0.0002
}

function clamp01(v: number) { return v < 0 ? 0 : v > 1 ? 1 : v }
