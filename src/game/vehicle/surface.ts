/**
 * Surface types and what they do to a tyre.
 *
 * GTA V keeps these in `materials.dat`, per material: TYRE_GRIP (grip
 * multiplier), TYRE_DRAG (rolling drag) and TOP_SPEED_MULT. The numbers here
 * follow the stock file's shape: tarmac is 1.0, loose terrain drops grip and
 * raises drag, grass is the worst of the common ones, and shallow water
 * bogs a car down.
 *
 * A vehicle's own `tractionLossMult` (from its handling) scales how much of
 * that loss it actually suffers — low for off-roaders, high for sports cars.
 */
export type SurfaceKind = 'asphalt' | 'concrete' | 'dirt' | 'sand' | 'grass' | 'water'

export interface SurfaceDef {
  /** TYRE_GRIP — tyre grip multiplier (1 = full road grip). */
  grip: number
  /** TYRE_DRAG — extra rolling drag coefficient (× speed, m/s²). */
  drag: number
  /** TOP_SPEED_MULT — caps how fast the driving wheels can drive. */
  topSpeed: number
  /** Suspension chatter (0..1) — visual/vertical noise off-road. */
  roughness: number
  /** Tyre smoke / dust intensity (0..1) — used by the skid/smoke effect. */
  dust: number
}

export const SURFACES: Record<SurfaceKind, SurfaceDef> = {
  asphalt:  { grip: 1.00, drag: 0.000, topSpeed: 1.00, roughness: 0.00, dust: 0.15 },
  concrete: { grip: 0.98, drag: 0.000, topSpeed: 1.00, roughness: 0.02, dust: 0.25 },
  dirt:     { grip: 0.80, drag: 0.030, topSpeed: 0.92, roughness: 0.35, dust: 0.85 },
  sand:     { grip: 0.68, drag: 0.075, topSpeed: 0.86, roughness: 0.55, dust: 1.00 },
  grass:    { grip: 0.60, drag: 0.055, topSpeed: 0.85, roughness: 0.45, dust: 0.40 },
  water:    { grip: 0.45, drag: 0.520, topSpeed: 0.35, roughness: 0.10, dust: 0.00 },
}

/**
 * Grip multiplier a wheel sees on `kind`, given the vehicle's handling.
 * GTA's rule: loss = (1 − surface grip) × fTractionLossMult.
 */
export function gripOn(kind: SurfaceKind, tractionLossMult: number): number {
  const s = SURFACES[kind]
  return 1 - (1 - s.grip) * Math.max(0, tractionLossMult)
}

/**
 * Everything a surface does to a vehicle, scaled by its fTractionLossMult:
 * an off-roader (low multiplier) shrugs off sand and dirt, a supercar does
 * not. Returns the multipliers to apply to grip, rolling drag and top speed.
 */
export function surfaceEffect(kind: SurfaceKind, tractionLossMult: number) {
  const s = SURFACES[kind]
  const k = Math.max(0, tractionLossMult)
  return {
    grip: 1 - (1 - s.grip) * k,
    drag: s.drag * k,
    topSpeed: 1 - (1 - s.topSpeed) * k,
    roughness: s.roughness,
    dust: s.dust,
  }
}

/** Sampler the world hands to the vehicle physics. */
export type SurfaceFn = (x: number, z: number, y?: number) => SurfaceKind
