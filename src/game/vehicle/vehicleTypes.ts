import type { Handling } from './handling'

/**
 * Vehicle classes. Every class is a real GTA V stock handling profile,
 * copied field-for-field from the base game's handling.meta (so the car
 * behaves like that GTA vehicle, not like a generic arcade car):
 *
 *   super     ← Adder            sports   ← Sultan
 *   muscle    ← Gauntlet          sedan    ← Schafter 2
 *   compact   ← Blista            suv      ← Baller
 *   offroad   ← Mesa              pickup   ← Sandking XL
 *   police    ← Police Cruiser    van      ← Bison
 *   truck     ← Pounder
 *
 * A model in CONFIG.car.models says which class it is; a class also carries
 * its own surface behaviour through fTractionLossMult (off-roaders lose far
 * less grip on sand/dirt), suspension travel (long for the pickup) and
 * gearing (the pickup has 6 gears, the compact 5).
 */
export type VehicleClass =
  | 'super' | 'sports' | 'muscle' | 'sedan' | 'compact'
  | 'suv' | 'offroad' | 'pickup' | 'police' | 'van' | 'truck'

export interface VehicleType {
  /** Class id. */
  id: VehicleClass
  /** Human label for the HUD / prompt. */
  label: string
  /** GTA stock profile this class reproduces. */
  stock: string
  /** Off-road capable: shown in prompts, and low traction loss on loose ground. */
  offroad: boolean
  /** Handling profile in GTA's own units. */
  handling: Handling
}

const h = (o: Handling) => o

export const VEHICLE_TYPES: Record<VehicleClass, VehicleType> = {
  // ---------------------------------------------------------------- super
  super: {
    id: 'super', label: 'Super', stock: 'Adder', offroad: false,
    handling: h({
      name: 'ADDER', mass: 1800, dragCoeff: 7.8,
      comOffset: [0, 0, 0], inertia: [1.0, 1.3, 1.5],
      driveBiasFront: 0.2, gears: 6, driveForce: 0.32, driveInertia: 1.0,
      clutchUp: 1.8, clutchDown: 1.8, maxFlatVel: 160,
      brakeForce: 1.0, brakeBiasFront: 0.45, handBrakeForce: 0.7, steeringLock: 42,
      tractionCurveMax: 2.5, tractionCurveMin: 2.38, tractionCurveLateral: 22.5,
      tractionBiasFront: 0.485, tractionLossMult: 1.0, lowSpeedTractionLossMult: 1.5,
      suspensionForce: 2.4, suspensionCompDamp: 1.4, suspensionReboundDamp: 2.1,
      suspensionUpperLimit: 0.12, suspensionLowerLimit: -0.10, suspensionBiasFront: 0.5,
      antiRollBarForce: 0.9, antiRollBarBiasFront: 0.6,
      rollCentreHeightFront: 0.41, rollCentreHeightRear: 0.41,
      downforce: 0.8, collisionDamageMult: 0.7,
    }),
  },
  // --------------------------------------------------------------- sports
  sports: {
    id: 'sports', label: 'Sports', stock: 'Sultan', offroad: false,
    handling: h({
      name: 'SULTAN', mass: 1400, dragCoeff: 8.0,
      comOffset: [0, 0, 0], inertia: [1.0, 1.4, 1.6],
      driveBiasFront: 0.4, gears: 5, driveForce: 0.26, driveInertia: 1.0,
      clutchUp: 1.8, clutchDown: 1.8, maxFlatVel: 145,
      brakeForce: 0.4, brakeBiasFront: 0.65, handBrakeForce: 0.7, steeringLock: 35,
      tractionCurveMax: 2.35, tractionCurveMin: 1.95, tractionCurveLateral: 22.5,
      tractionBiasFront: 0.485, tractionLossMult: 1.0, lowSpeedTractionLossMult: 1.4,
      suspensionForce: 2.8, suspensionCompDamp: 1.2, suspensionReboundDamp: 2.1,
      suspensionUpperLimit: 0.15, suspensionLowerLimit: -0.14, suspensionBiasFront: 0.5,
      antiRollBarForce: 0.3, antiRollBarBiasFront: 0.53,
      rollCentreHeightFront: 0.24, rollCentreHeightRear: 0.25,
      downforce: 0.5, collisionDamageMult: 0.7,
    }),
  },
  // --------------------------------------------------------------- muscle
  // The Charger SRT Hellcat: a Gauntlet's RWD muscle manners with the
  // Hellcat's supercharged shove (more drive force, 6 gears, 200 km/h gearing).
  muscle: {
    id: 'muscle', label: 'Muscle', stock: 'Gauntlet', offroad: false,
    handling: h({
      name: 'GAUNTLET', mass: 1750, dragCoeff: 9.0,
      comOffset: [0, -0.05, 0], inertia: [1.0, 1.4, 1.8],
      driveBiasFront: 0.0, gears: 6, driveForce: 0.34, driveInertia: 1.0,
      clutchUp: 1.5, clutchDown: 1.5, maxFlatVel: 190,
      brakeForce: 0.9, brakeBiasFront: 0.425, handBrakeForce: 0.8, steeringLock: 40,
      tractionCurveMax: 2.45, tractionCurveMin: 2.05, tractionCurveLateral: 22.5,
      tractionBiasFront: 0.488, tractionLossMult: 1.0, lowSpeedTractionLossMult: 1.2,
      suspensionForce: 2.2, suspensionCompDamp: 1.5, suspensionReboundDamp: 2.1,
      suspensionUpperLimit: 0.09, suspensionLowerLimit: -0.11, suspensionBiasFront: 0.5,
      antiRollBarForce: 0.9, antiRollBarBiasFront: 0.45,
      rollCentreHeightFront: 0.32, rollCentreHeightRear: 0.33,
      downforce: 0.2, collisionDamageMult: 0.7,
    }),
  },
  // ---------------------------------------------------------------- sedan
  sedan: {
    id: 'sedan', label: 'Sedan', stock: 'Schafter 2', offroad: false,
    handling: h({
      name: 'SCHAFTER2', mass: 1600, dragCoeff: 7.5,
      comOffset: [0, 0.05, 0], inertia: [1.2, 1.3, 1.8],
      driveBiasFront: 0.0, gears: 5, driveForce: 0.20, driveInertia: 1.0,
      clutchUp: 1.8, clutchDown: 1.8, maxFlatVel: 145,
      brakeForce: 0.9, brakeBiasFront: 0.425, handBrakeForce: 0.6, steeringLock: 40,
      tractionCurveMax: 2.55, tractionCurveMin: 2.25, tractionCurveLateral: 22.5,
      tractionBiasFront: 0.48, tractionLossMult: 1.0, lowSpeedTractionLossMult: 1.0,
      suspensionForce: 2.8, suspensionCompDamp: 1.2, suspensionReboundDamp: 1.8,
      suspensionUpperLimit: 0.09, suspensionLowerLimit: -0.14, suspensionBiasFront: 0.56,
      antiRollBarForce: 0.8, antiRollBarBiasFront: 0.6,
      rollCentreHeightFront: 0.34, rollCentreHeightRear: 0.35,
      downforce: 0.3, collisionDamageMult: 0.7,
    }),
  },
  // -------------------------------------------------------------- compact
  compact: {
    id: 'compact', label: 'Compact', stock: 'Blista', offroad: false,
    handling: h({
      name: 'BLISTA', mass: 1200, dragCoeff: 8.0,
      comOffset: [0, 0.05, -0.25], inertia: [1.2, 1.2, 1.3],
      driveBiasFront: 1.0, gears: 5, driveForce: 0.23, driveInertia: 1.0,
      clutchUp: 1.8, clutchDown: 1.8, maxFlatVel: 135,
      brakeForce: 0.6, brakeBiasFront: 0.65, handBrakeForce: 0.4, steeringLock: 36,
      tractionCurveMax: 2.05, tractionCurveMin: 1.75, tractionCurveLateral: 21.5,
      tractionBiasFront: 0.487, tractionLossMult: 1.0, lowSpeedTractionLossMult: 0.7,
      suspensionForce: 2.2, suspensionCompDamp: 1.3, suspensionReboundDamp: 2.2,
      suspensionUpperLimit: 0.10, suspensionLowerLimit: -0.10, suspensionBiasFront: 0.52,
      antiRollBarForce: 1.0, antiRollBarBiasFront: 0.55,
      rollCentreHeightFront: 0.36, rollCentreHeightRear: 0.37,
      downforce: 0.2, collisionDamageMult: 0.7,
    }),
  },
  // ------------------------------------------------------------------ suv
  suv: {
    id: 'suv', label: 'SUV', stock: 'Baller', offroad: false,
    handling: h({
      name: 'BALLER', mass: 2400, dragCoeff: 8.0,
      comOffset: [0, 0.05, 0], inertia: [1.0, 1.6, 1.6],
      driveBiasFront: 0.6, gears: 5, driveForce: 0.21, driveInertia: 1.0,
      clutchUp: 1.8, clutchDown: 1.8, maxFlatVel: 130,
      brakeForce: 0.6, brakeBiasFront: 0.65, handBrakeForce: 0.32, steeringLock: 35,
      tractionCurveMax: 1.9, tractionCurveMin: 1.55, tractionCurveLateral: 19.0,
      tractionBiasFront: 0.5, tractionLossMult: 0.6, lowSpeedTractionLossMult: 1.5,
      suspensionForce: 1.4, suspensionCompDamp: 0.9, suspensionReboundDamp: 1.4,
      suspensionUpperLimit: 0.10, suspensionLowerLimit: -0.18, suspensionBiasFront: 0.52,
      antiRollBarForce: 0.9, antiRollBarBiasFront: 0.6,
      rollCentreHeightFront: 0.67, rollCentreHeightRear: 0.6,
      downforce: 0.2, collisionDamageMult: 1.0,
    }),
  },
  // -------------------------------------------------------------- offroad
  offroad: {
    id: 'offroad', label: 'Off-road', stock: 'Mesa', offroad: true,
    handling: h({
      name: 'MESA', mass: 2400, dragCoeff: 8.0,
      comOffset: [0, 0, 0.05], inertia: [1.3, 1.3, 1.5],
      driveBiasFront: 0.1, gears: 5, driveForce: 0.17, driveInertia: 1.0,
      clutchUp: 1.6, clutchDown: 1.6, maxFlatVel: 130,
      brakeForce: 0.3, brakeBiasFront: 0.65, handBrakeForce: 0.4, steeringLock: 36,
      tractionCurveMax: 2.0, tractionCurveMin: 1.7, tractionCurveLateral: 19.0,
      tractionBiasFront: 0.48, tractionLossMult: 0.2, lowSpeedTractionLossMult: 1.0,
      suspensionForce: 2.1, suspensionCompDamp: 1.3, suspensionReboundDamp: 2.4,
      suspensionUpperLimit: 0.15, suspensionLowerLimit: -0.10, suspensionBiasFront: 0.49,
      antiRollBarForce: 0.2, antiRollBarBiasFront: 0.6,
      rollCentreHeightFront: 0.35, rollCentreHeightRear: 0.35,
      downforce: 0.1, collisionDamageMult: 1.1,
    }),
  },
  // --------------------------------------------------------------- pickup
  pickup: {
    id: 'pickup', label: 'Pickup', stock: 'Sandking XL', offroad: true,
    handling: h({
      name: 'SANDKING', mass: 2400, dragCoeff: 8.0,
      comOffset: [0, 0.05, -0.05], inertia: [1.0, 1.0, 1.0],
      driveBiasFront: 0.35, gears: 6, driveForce: 0.20, driveInertia: 1.0,
      clutchUp: 1.6, clutchDown: 1.6, maxFlatVel: 130,
      brakeForce: 0.6, brakeBiasFront: 0.65, handBrakeForce: 0.45, steeringLock: 35,
      tractionCurveMax: 2.0, tractionCurveMin: 1.7, tractionCurveLateral: 19.0,
      tractionBiasFront: 0.5, tractionLossMult: 0.2, lowSpeedTractionLossMult: 0.85,
      suspensionForce: 1.4, suspensionCompDamp: 0.9, suspensionReboundDamp: 1.4,
      suspensionUpperLimit: 0.30, suspensionLowerLimit: -0.18, suspensionBiasFront: 0.51,
      antiRollBarForce: 0.4, antiRollBarBiasFront: 0.4,
      rollCentreHeightFront: 0.50, rollCentreHeightRear: 0.43,
      downforce: 0.1, collisionDamageMult: 1.0,
    }),
  },
  // --------------------------------------------------------------- police
  police: {
    id: 'police', label: 'Police', stock: 'Police Cruiser', offroad: false,
    handling: h({
      name: 'POLICE', mass: 1400, dragCoeff: 6.0,
      comOffset: [0, 0.2, 0], inertia: [1.0, 1.6, 1.6],
      driveBiasFront: 0.0, gears: 5, driveForce: 0.20, driveInertia: 1.0,
      clutchUp: 1.8, clutchDown: 1.8, maxFlatVel: 145,
      brakeForce: 0.9, brakeBiasFront: 0.525, handBrakeForce: 0.6, steeringLock: 40,
      tractionCurveMax: 2.55, tractionCurveMin: 2.45, tractionCurveLateral: 22.5,
      tractionBiasFront: 0.48, tractionLossMult: 1.0, lowSpeedTractionLossMult: 1.0,
      suspensionForce: 1.8, suspensionCompDamp: 0.8, suspensionReboundDamp: 1.5,
      suspensionUpperLimit: 0.09, suspensionLowerLimit: -0.14, suspensionBiasFront: 0.51,
      antiRollBarForce: 0.8, antiRollBarBiasFront: 0.6,
      rollCentreHeightFront: 0.34, rollCentreHeightRear: 0.35,
      downforce: 0.2, collisionDamageMult: 0.7,
    }),
  },
  // ------------------------------------------------------------------ van
  van: {
    id: 'van', label: 'Van', stock: 'Bison', offroad: false,
    handling: h({
      name: 'BISON', mass: 2100, dragCoeff: 8.5,
      comOffset: [0, 0, 0], inertia: [1.2, 1.2, 1.25],
      driveBiasFront: 0.2, gears: 5, driveForce: 0.20, driveInertia: 1.0,
      clutchUp: 1.6, clutchDown: 1.6, maxFlatVel: 130,
      brakeForce: 0.6, brakeBiasFront: 0.55, handBrakeForce: 0.4, steeringLock: 35,
      tractionCurveMax: 2.05, tractionCurveMin: 1.8, tractionCurveLateral: 21.0,
      tractionBiasFront: 0.494, tractionLossMult: 0.6, lowSpeedTractionLossMult: 1.8,
      suspensionForce: 3.1, suspensionCompDamp: 2.1, suspensionReboundDamp: 3.3,
      suspensionUpperLimit: 0.14, suspensionLowerLimit: -0.16, suspensionBiasFront: 0.47,
      antiRollBarForce: 0.0, antiRollBarBiasFront: 0.58,
      rollCentreHeightFront: 0.10, rollCentreHeightRear: 0.10,
      downforce: 0.1, collisionDamageMult: 1.0,
    }),
  },
  // ---------------------------------------------------------------- truck
  truck: {
    id: 'truck', label: 'Truck', stock: 'Pounder', offroad: false,
    handling: h({
      name: 'POUNDER', mass: 5500, dragCoeff: 6.0,
      comOffset: [0, 0, 0], inertia: [1.0, 1.4, 1.4],
      driveBiasFront: 0.0, gears: 4, driveForce: 0.14, driveInertia: 0.8,
      clutchUp: 1.2, clutchDown: 1.2, maxFlatVel: 120,
      brakeForce: 0.25, brakeBiasFront: 0.65, handBrakeForce: 0.15, steeringLock: 40,
      tractionCurveMax: 1.65, tractionCurveMin: 1.45, tractionCurveLateral: 17.0,
      tractionBiasFront: 0.475, tractionLossMult: 0.9, lowSpeedTractionLossMult: 0.5,
      suspensionForce: 2.2, suspensionCompDamp: 0.9, suspensionReboundDamp: 2.0,
      suspensionUpperLimit: 0.10, suspensionLowerLimit: -0.18, suspensionBiasFront: 0.64,
      antiRollBarForce: 0.2, antiRollBarBiasFront: 0.48,
      rollCentreHeightFront: 0.20, rollCentreHeightRear: 0.20,
      downforce: 0.05, collisionDamageMult: 1.0,
    }),
  },
}

export const vehicleType = (id: VehicleClass): VehicleType => VEHICLE_TYPES[id]
