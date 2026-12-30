/** All tuning in one place — change feel/perf/network without hunting code. */
import type { VehicleClass } from './vehicle/vehicleTypes'

/** A car-frame box to carve a synthetic door out of the body mesh. */
export interface DoorCut {
  x0: number; x1: number
  y0: number; y1: number
  z0: number; z1: number
}

/** One door pivot: its GLB node, the hinge (in the model's raw coords) and how far it swings. */
export interface DoorDef {
  /** GLB node name, or null when the door is carved (`cut`). */
  node: string | null
  /** Carve the door triangles out of the body mesh (models that ship no
   *  separate door nodes). Box + hinge are in car-frame coords. */
  cut?: DoorCut
  hinge: { x: number; z: number }
  open: number
}

/** One seat: where the occupant's rig sits, which door it uses, driver or not. */
export interface SeatDef {
  x: number
  y: number
  z: number
  /** Index into `doors`, or null when this seat has no door to open. */
  door: number | null
  /** Driver seat: hands on the wheel, and it is the one that drives. */
  driver?: boolean
}

/** One car model: how its GLB is normalised, which nodes move, its anchors. */
export interface CarModelDef {
  glb: string
  /** Vehicle class — selects the GTA V handling profile (see vehicleTypes.ts). */
  type: VehicleClass
  /** Wheel geometry override (m) when it can't be measured from the GLB. */
  wheels?: { wheelBase: number; track: number; radius: number }
  /** raw → game frame: normalised = scale · rotY(rotY) · raw + offset */
  norm: { rotY: number; scale: number; x: number; y: number; z: number }
  /** GLB node names of the articulated parts (null when the model has none). */
  parts: { body: string | null; steer: string | null; wheels: [string, string, string, string] | null }
  /** Seats, in order. The one flagged `driver` is the driving seat. */
  seats: SeatDef[]
  /** Door pivots (up to four; seats point into this list). */
  doors: DoorDef[]
  /** Seat cushion height above the car's ground (m, pre-scale) when it is not
   *  the seat anchor's own y (the charger's anchor sits at the floor pan). */
  cushion?: number
  /** Torso recline when seated (rad) — the low-roofed coupes need more. */
  recline?: number
  steer: { x: number; y: number; z: number }
  steerAxis: [number, number, number]
  steerRim: number
  gripL: number
  gripR: number
  starter: { x: number; y: number; z: number }
  /** GLB material names of the lamp lenses. */
  lamps: { brake: string[]; head: string[] }
}

/**
 * World scale for the cars.
 *
 * The GLBs are authored at real-world size, but the character rig is baked at
 * 0.68× a real body (see CONFIG.player.bodyScale) and the map's lanes are real
 * widths — so a true-scale car next to our 1.26 m character reads as a monster
 * truck, wider than the street looks. Every length in a model def goes through
 * `scaleModel` below, so the physics (wheelbase / track / tyre radius), the
 * seat and door anchors and the steering column all stay consistent with the
 * mesh. Metre-based tuning that hangs off the car (cameras, entry reach, door
 * stand-off) is scaled with CONFIG.car itself.
 */
export const CAR_SCALE = 0.72

/** Scale every length inside a car model def by `k`. */
function scaleModel(def: CarModelDef, k: number): CarModelDef {
  const s = (v: number) => v * k
  const scaled: CarModelDef = {
    ...def,
    norm: { ...def.norm, scale: def.norm.scale * k, x: s(def.norm.x), y: s(def.norm.y), z: s(def.norm.z) },
    seats: def.seats.map((sd) => ({ ...sd, x: s(sd.x), y: s(sd.y), z: s(sd.z) })),
    doors: def.doors.map((d): DoorDef => ({
      ...d,
      hinge: { x: s(d.hinge.x), z: s(d.hinge.z) },
      ...(d.cut
        ? {
            cut: {
              x0: s(d.cut.x0), x1: s(d.cut.x1), y0: s(d.cut.y0),
              y1: s(d.cut.y1), z0: s(d.cut.z0), z1: s(d.cut.z1),
            },
          }
        : {}),
    })),
    steer: { x: s(def.steer.x), y: s(def.steer.y), z: s(def.steer.z) },
    starter: { x: s(def.starter.x), y: s(def.starter.y), z: s(def.starter.z) },
    steerRim: s(def.steerRim),
  }
  if (def.wheels) {
    scaled.wheels = {
      wheelBase: s(def.wheels.wheelBase),
      track: s(def.wheels.track),
      radius: s(def.wheels.radius),
    }
  }
  return scaled
}

/** Index of the driving seat (the one flagged `driver`, else 0). */
export function driverSeatIndex(def: CarModelDef): number {
  const i = def.seats.findIndex((s) => s.driver)
  return i >= 0 ? i : 0
}

/** Where someone stands to get into a given seat: just outside its door. */
export function seatStandSpot(def: CarModelDef, seatIdx: number): { x: number; z: number } {
  const s = def.seats[seatIdx] ?? def.seats[0]
  const side = s.x >= 0 ? 1 : -1
  // Stand-off from the seat centre to the kerb, in car-scale metres.
  return { x: s.x + side * 1.23 * CAR_SCALE, z: s.z + 0.21 * CAR_SCALE }
}
/** Driver's door stand spot. */
export function standSpotOf(def: CarModelDef): { x: number; z: number } {
  return seatStandSpot(def, driverSeatIndex(def))
}

// Dodge Charger SRT Hellcat — the reference car, measured off its GLB.
const CHARGER: CarModelDef = {
  glb: 'charger',
  type: 'muscle',
  cushion: 0.50, // its seat anchor was measured at the floor pan, not the cushion
  wheels: { wheelBase: 3.04, track: 1.7, radius: 0.373 },
  norm: { rotY: 0, scale: 1, x: 0, y: 0, z: 0 },
  parts: {
    body: 'body', steer: 'steering',
    wheels: ['wheel_lf', 'wheel_rf', 'wheel_lr', 'wheel_rr'],
  },
  seats: [
    { x: 0.39, y: -0.02, z: -0.03, door: 0, driver: true },
    { x: -0.39, y: -0.02, z: -0.03, door: 1 },
    { x: 0.36, y: -0.02, z: -0.95, door: 2 },
    { x: -0.36, y: -0.02, z: -0.95, door: 3 },
  ],
  // The model only ships the driver's door; the other three are carved out of
  // the body shell (same box as door_lf, mirrored for the right side and
  // shifted back for the rear pair).
  doors: [
    { node: 'door_lf', hinge: { x: 0.85, z: 0.86 }, open: -1.05 },
    { node: null, cut: { x0: -1.06, x1: -0.62, y0: 0.26, y1: 1.39, z0: -0.42, z1: 0.88 },
      hinge: { x: -0.85, z: 0.86 }, open: 1.05 },
    { node: null, cut: { x0: 0.62, x1: 1.06, y0: 0.26, y1: 1.39, z0: -1.28, z1: -0.45 },
      hinge: { x: 0.85, z: -0.45 }, open: -1.05 },
    { node: null, cut: { x0: -1.06, x1: -0.62, y0: 0.26, y1: 1.39, z0: -1.28, z1: -0.45 },
      hinge: { x: -0.85, z: -0.45 }, open: 1.05 },
  ],
  steer: { x: 0.386, y: 0.903, z: 0.313 },
  steerAxis: [0.001, -0.388, 0.922],
  steerRim: 0.173,
  gripL: 24,
  gripR: 156,
  starter: { x: 0.175, y: 0.817, z: 0.453 },
  lamps: {
    brake: ['tailred', 'tailred.003', 'light1', 'red_80_percent_alpha'],
    head: ['Headlight_Reflector', 'light'],
  },
}

// 2022 Toyota Hilux (double cab pickup). A full rig: four wheels, all four
// doors, the steering wheel, the seats and every lamp lens. The model faces
// −Z and is right-hand drive (the steering wheel sits at raw +X), so it gets
// a half turn and the driver's door is `door_rf`.
const HILUX: CarModelDef = {
  glb: 'hilux',
  type: 'pickup',
  cushion: 0.44, // its seat anchor is already the cushion top
  // raw front is −Z: rotate 180° so +Z is forward, and re-centre the length
  norm: { rotY: Math.PI, scale: 1, x: 0, y: 0, z: 0.235 },
  parts: {
    body: null, steer: 'movsteer_10',
    wheels: ['wheel_rf003', 'wheel_rf', 'wheel_rf002', 'wheel_rf001'],
  },
  // Doors in raw coords (hinge = front-outer corner; the sign of `open`
  // follows which side of the car the door is on).
  doors: [
    { node: 'door_rf', hinge: { x: 1.038, z: -0.958 }, open: 1.05 },   // driver (game −X)
    { node: 'door_lf', hinge: { x: -1.039, z: -0.956 }, open: -1.05 }, // front passenger (game +X)
    { node: 'door_rr', hinge: { x: 0.898, z: 0.105 }, open: 1.05 },    // rear driver side
    { node: 'door_lr', hinge: { x: -0.898, z: 0.105 }, open: -1.05 },  // rear passenger side
  ],
  // Seats are in car space (after the norm turn + offset).
  seats: [
    { x: -0.375, y: 0.28, z: 0.20, door: 0, driver: true },
    { x: 0.375, y: 0.28, z: 0.20, door: 1 },
    { x: -0.36, y: 0.30, z: -0.55, door: 2 },
    { x: 0.36, y: 0.30, z: -0.55, door: 3 },
  ],
  steer: { x: -0.375, y: 1.203, z: 0.786 },
  steerAxis: [0, -0.388, 0.922],
  steerRim: 0.19,
  gripL: 24,
  gripR: 156,
  starter: { x: -0.165, y: 1.113, z: 0.926 },
  lamps: {
    brake: ['left_rear_light', 'right_rear_light'],
    head: ['right_front_light', 'hilux_headlight.0'],
  },
}

// Toyota GR Supra (2020). Four separate wheel nodes (spin + steer); the
// body is one shell, so there is no door / steering-wheel node to move.
const GR_SUPRA: CarModelDef = {
  glb: 'gr_supra',
  type: 'sports',
  cushion: 0.46, // low sports-car seat
  norm: { rotY: 0, scale: 1, x: 0, y: 0, z: -0.17 },
  parts: {
    body: null, steer: null,
    wheels: ['WheelFtL', 'WheelFtR', 'WheelBkL', 'WheelBkR'],
  },
  // Two-seater coupe: driver + passenger only.
  seats: [
    { x: 0.37, y: 0.02, z: -0.15, door: 0, driver: true },
    { x: -0.37, y: 0.02, z: -0.15, door: 1 },
  ],
  // No door nodes in the loft: both doors are carved out of the body shell
  // (a coupe has one long door per side, shared by the rear seats).
  doors: [
    { node: null, cut: { x0: 0.80, x1: 1.19, y0: 0.25, y1: 1.15, z0: -0.90, z1: 0.60 },
      hinge: { x: 0.95, z: 0.60 }, open: -1.05 },
    { node: null, cut: { x0: -1.19, x1: -0.80, y0: 0.25, y1: 1.15, z0: -0.90, z1: 0.60 },
      hinge: { x: -0.95, z: 0.60 }, open: 1.05 },
  ],
  steer: { x: 0.37, y: 0.9, z: 0.3 },
  steerAxis: [0, -0.388, 0.922],
  steerRim: 0.16,
  gripL: 24,
  gripR: 156,
  starter: { x: 0.16, y: 0.81, z: 0.44 },
  lamps: {
    brake: ['Toyota_Supra_2020_with_Interior_noTTo3Ds_glass_red.001',
      'Toyota_Supra_2020_with_Interior_noTTo3Ds_glassRedIllumTexT'],
    head: ['Toyota_Supra_2020_with_Interior_noTTo3Ds_glass_clear.002',
      'Toyota_Supra_2020_with_Interior_noTTo3Ds_reflectLed.002'],
  },
}

// Toyota Supra Mk IV (1994). Its wheels are four separate meshes named
// Object_18..21; bumpers/lights are one shell. Front is +Z in the file.
const SUPRA_MK4: CarModelDef = {
  glb: 'supra_mk4',
  type: 'sports',
  cushion: 0.40, // low sports-car seat
  recline: 0.58, // lowest roof of the fleet — the driver tips back further
  norm: { rotY: 0, scale: 1, x: 0, y: 0, z: 0.019 },
  parts: {
    body: null, steer: null,
    wheels: ['Object_19', 'Object_21', 'Object_18', 'Object_20'],
  },
  // Two-seater coupe: driver + passenger only.
  seats: [
    { x: 0.34, y: -0.09, z: -0.15, door: 0, driver: true },
    { x: -0.34, y: -0.09, z: -0.15, door: 1 },
  ],
  doors: [
    { node: null, cut: { x0: 0.66, x1: 0.98, y0: 0.15, y1: 0.95, z0: -0.90, z1: 0.55 },
      hinge: { x: 0.80, z: 0.55 }, open: -1.05 },
    { node: null, cut: { x0: -0.98, x1: -0.66, y0: 0.15, y1: 0.95, z0: -0.90, z1: 0.55 },
      hinge: { x: -0.80, z: 0.55 }, open: 1.05 },
  ],
  steer: { x: 0.34, y: 0.62, z: 0.25 },
  steerAxis: [0, -0.388, 0.922],
  steerRim: 0.16,
  gripL: 24,
  gripR: 156,
  starter: { x: 0.13, y: 0.53, z: 0.39 },
  lamps: {
    brake: ['TOYOTA_SUPRA_BRAKE_LIGHT'],
    head: ['TOYOTA_SUPRA_HEADLIGHT_BASE_CHROME', 'TOYOTA_SUPRA_MAIN_LIGHT'],
  },
}

/**
 * Seated root offset (anchor-local y) that puts a driver's hips on the seat
 * cushion. The rig root is at the character's feet, so the hips sit
 * `seatHipHeight` above it; the cushion comes from the model (its own
 * `cushion`, else the seat anchor height), and the anchor itself may be
 * elsewhere in the car frame (the charger's sits at the floor pan).
 */
export function seatedRootOffsetY(def: CarModelDef, seatIdx: number): number {
  const sd = def.seats[seatIdx] ?? def.seats[0]
  const cushion = def.cushion !== undefined ? def.cushion * CAR_SCALE : sd.y
  const rootCarY = cushion + CONFIG.car.hipRadius - CONFIG.car.seatHipHeight
  return rootCarY - sd.y
}

export const CONFIG = {
  world: {
    // Real-scale Baghdad: 39 km × 39 km in true metres (1 unit = 1 m),
    // centred on Tahrir Square and anchored to real district coordinates.
    size: 39000, // terrain/map extent in metres (Tigris + floodplain, no island)
    bound: 18500, // characters clamp inside ±bound on both axes
    // Hard vertical ceiling (m). Above the tallest tower (~170 m) so normal
    // play never touches it, but far below the cloud base (1500 m), sky dome
    // radius (1800 m) and camera far plane (2400 m) so F2 flight can never
    // climb into empty/glitchy sky or blow up the world coordinates.
    ceiling: 500,
    seaLevel: 0, // water plane height; the Tigris channel is carved below this
    terrainStep: 8, // global heightfield grid spacing (m) — physics + chunk meshes
    seed: 1968, // deterministic map seed (year the city's known skyline took shape)
    wadeDepth: 1.05, // how deep characters can wade below water level
    chunkSize: 256, // streamed chunk edge (m) — terrain, roads, buildings, trees
    viewRadius: 1160, // high-quality streaming radius (m); fog hides the cutoff
    colliderRadius: 110, // physics colliders kept active around each player (m)
    // (Linear fog removed: visibility is the volumetric height fog in
    // world/heightFog.ts, density per quality tier in World.QUALITY_VIEW.)
    sunElevation: 0.9,
    // MAP OVERHAUL IN PROGRESS. The PROCEDURAL city (district blocks,
    // landmarks, trees) is stripped so the world loads instantly. Real OSM
    // data is not stripped: roads (roads.bin), buildings (buildings.bin)
    // and the Tigris centreline (tigrisPoints.ts) always load, and where
    // the OSM building set loaded it supersedes the procedural fabric.
    // Flip to false once the new map generator lands.
    stripMap: true,
  },
  // Sun shadows. The shadow camera (an orthographic box) follows the player;
  // `extent` is its half-width in metres — how far from the player shadows
  // still exist. `mapSize` is the shadow-map resolution, and the two fight
  // each other: texel size = 2·extent/mapSize, and beyond ~7 cm/texel the
  // edges turn to mush. Push the extent out by doubling the map too.
  shadows: {
    // Light direction offset from the shadow focus point (world metres).
    // 57° elevation: shadow lengths stay ≤ 0.65× object height.
    sunOffset: [90, 160, 55] as [number, number, number],
    tier: {
      // mapSize / extent(m) / texel: 4096 & ±120 → 5.9 cm over 2× the old ±55.
      high: { mapSize: 4096, extent: 120 },
      // 2048 & ±72 → 7.0 cm, still 30% farther than the old ±55 at 2048.
      balanced: { mapSize: 2048, extent: 72 },
      // Shadows are off in performance (Game.ts); kept for a later toggle.
      performance: { mapSize: 1024, extent: 48 },
    },
    near: 20, // light-space near plane (m): clears the tallest tower roof
    far: 420, // light-space far plane (m): past the focus + the terrain below
    bias: -0.0004,
    normalBias: 0.03, // see the note in World.ts (limb-thin receivers)
    radius: 2.5, // PCF kernel radius (softness of the penumbra, in texels)
  },
  // Sky + volumetric clouds. Iraq is desert: a hard blue zenith, a dusty pale
  // horizon, and mostly EMPTY sky — long clear stretches, a few small flat-
  // based cumulus puffs, thin high cirrus streaks, and summer dust haze.
  sky: {
    zenith: 0x2f6cb8, // deep midday blue overhead
    horizon: 0xd2e1e9, // matches world fog so distant terrain blends into sky
    haze: 0xd9c9a4, // warm dust band hugging the horizon
    sunDisc: 0xfff4d8,
    cloudLit: 0xfffbf2, // sun-facing cloud tops (warm white)
    cloudShadow: 0x9fb2c6, // shaded cloud base (cold blue-grey)
    coverage: 0.22, // 0 = cloudless, 1 = overcast (Iraq stays low)
    cirrus: 0.14, // thin high streaks (winter/spring skies)
    altitude: 1500, // flat cumulus base (m above sea level)
    thickness: 1000, // base-to-top depth (m)
    wind: [0.0055, 0.003], // noise-space drift per second (slow, high-altitude)
    extinction: 0.0038, // light absorption per metre at full density
    lightAbsorb: 2.5, // self-shadow strength (× the sun-tap optical depth)
    lightStep: 300, // metres toward the sun for the shadow tap
    hazeStrength: 0.5, // how much dust the horizon band carries
  },
  // Health: two impact-speed ramps (see character/health.ts). Both run from 0
  // damage at their `safe` speed to the full bar at their `lethal` speed.
  health: {
    max: 100,
    // Fall: the walk controller falls at 30 m/s² (gravity × fall multiplier)
    // and the ragdoll at 18 m/s², so speed = √(2·g·h) — 10.5 m/s ≈ a 3 m drop
    // (where the brace ragdoll already starts), 32 m/s ≈ a 28 m drop.
    fallSafeSpeed: 10.5,
    fallLethalSpeed: 32,
    // Car: 4 m/s (14 km/h) is a shove, 22 m/s (80 km/h) is fatal.
    carSafeSpeed: 4,
    carLethalSpeed: 22,
    // Crashing the car you are DRIVING: the impact speed along the wall's
    // normal. 5 m/s (18 km/h) is a bump, 22 m/s (80 km/h) is fatal.
    crashSafeSpeed: 5,
    crashLethalSpeed: 22,
    invulnTime: 0.8, // s of immunity after a hit (no double-dipping)
  },
  player: {
    // Body scale vs the 1.86 m reference rig. Game roads run ~0.65× the
    // width of their real Baghdad counterparts (residential 7 m vs ~11 m,
    // primary 14 m vs ~21 m measured in roads.bin), so a true-scale figure
    // loomed over the carriageway. 0.68 puts the avatar at ~1.26 m, in
    // proportion with the roads it walks on. Buildings/parapets stay
    // true-scale (accepted trade-off). Applied in buildCharacter (geometry
    // bake) + Character/bodyCollision anatomical constants.
    bodyScale: 0.68,
    walkSpeed: 1.33, // brisk walk, × bodyScale (was 1.95 at 1× — unscaled speed on a 0.68× body reads as racing; stride/cadence scale with it)
    runSpeed: 3.26, // steady run, × bodyScale (was 4.8 at 1×)
    jumpVelocity: 6.2, // ~0.8 m athletic jump at gravity below (was 8.6 ≈ 1.6 m float)
    gravity: -24,
    fallGravityMultiplier: 1.25, // fall faster than rise: snappy, grounded arcs
    lowJumpGravityMultiplier: 1.35, // releasing jump early cuts the rise (tap = hop)
    groundAccel: 42,
    airAccel: 11,
    turnRate: 12, // rad/s-ish smoothing factor
    // F2 flight (debug/free-cam style, still collides with the world)
    flySpeed: 16.7, // 60 km/h cruise
    flySprint: 33.3, // 120 km/h with Shift held
    flyClimb: 9, // vertical speed up/down (m/s)
    // Swimming (the Tigris). You only ever swim UP — there is no dive key.
    swimSpeed: 1.09, // breaststroke cruise (m/s), × bodyScale (was 1.6)
    swimSprint: 2.18, // front crawl with Shift (m/s), × bodyScale (was 3.2)
    swimClimb: 1.15, // rise rate while holding jump (m/s)
    swimEnterDepth: 0.78, // water deeper than this → most of the body is under (× bodyScale)
    swimExitDepth: 0.53, // shallower than this → back on your feet (× bodyScale)
    swimFloatDepth: 0.82, // how far the feet hang below the surface at rest (× bodyScale)
    swimSurfaceDepth: 0.49, // feet depth when holding jump (body rides high, × bodyScale)
  },
  look: {
    // Head/neck camera tracking (GTA-style): the head follows where the
    // camera looks, split across torso twist + neck + head, clamped to a
    // human range so it can never spin round to face behind the body.
    maxYaw: 1.5, // rad (~86°) max gaze turn away from body facing (total)
    maxPitchUp: 0.45, // rad (~26°) max look up
    maxPitchDown: 0.6, // rad (~34°) max look down
    torsoShare: 0.22, // fraction of the gaze yaw taken by torso twist
    torsoMax: 0.3, // rad (~17°) max spine twist toward the look target
    neckShare: 0.36, // share of remaining yaw at the neck (rest at the head)
    neckPitchShare: 0.35, // share of pitch at the neck (rest at the head)
    yawRate: 8, // 1/s smoothing rate when tracking the camera
    pitchRate: 9,
  },
  camera: {
    // Boom lengths scaled × bodyScale from the original 5.6 / 3.0 / 12 m
    // (those framed a 1.86 m figure; on the 0.68× body they sat too far
    // out). Default opens at the closest zoom (minDistance), per request.
    distance: 2.0, // default boom length = closest zoom
    minDistance: 2.0,
    maxDistance: 8.2,
    pitch: 0.18, // default downward tilt: low, near shoulder height
    pitchMin: -0.9, // ~52° up — enough to watch the Baghdad sky and its clouds
    pitchMax: 1.15,
    eyeHeight: 1.09, // look target above the character's feet (1.6 × bodyScale)
    shoulder: 0.22, // character offset: fraction of half-frame width (0 = centred, 0.22 ≈ 39% from left)
    collisionPad: 0.25, // keep the boom this far off walls/blocks
    minBoom: 0.15, // hard near-plane clearance when a wall is right behind the head
    // Death camera (hud/DeathScreen): while the world slows, the boom pulls
    // back by this fraction and the pitch tilts by this many radians so the
    // lens looks down at the body, GTA style.
    deathPull: 0.55,
    deathTilt: 0.34,
    // Hide the local avatar's mesh when the collision-shortened boom puts
    // the lens inside its body (no room to fit behind in a tight spot).
    // Hysteresis between hide/show stops flicker at the boundary.
    characterHideRadius: 0.42, // m: horizontal distance from the body axis
    characterShowRadius: 0.58, // m: release distance once hidden
    characterHideHeight: 1.45, // m above the feet: above the head isn't "inside"
    // Collision easing (1/s). Pull-in is instant (the lens must never sit
    // inside a wall); these only smooth the RELEASE back out and the shoulder
    // shift, which is what makes a wall clip feel sticky or jumpy.
    boomRelease: 3.0, // m/s: boom extends back out at most this fast after a pull-in
    // Boom pull-in is velocity-limited (not instant), and the goal is
    // median-filtered over boomFilterFrames: at speed, roadside boxes graze
    // the boom ray for a frame or two at a time, and instant pull-in to
    // every graze made the camera pump back and forth. A safety clamp still
    // snaps the boom out whenever the lens would actually be inside geometry
    // (by then penetration is centimetres, so the correction is invisible).
    boomPullInSpeed: 7, // m/s: fastest the boom shortens when a wall cuts the ray
    boomFilterFrames: 3, // median window (frames) on the boom goal
    shoulderIn: 26,
    shoulderOut: 9,
    // Render-pose easing (1/s): hides the fixed-step sim staircase on >60 Hz
    // displays. Higher = tighter to the character, lower = smoother.
    followRate: 30,
    lookRate: 32,
  },
  network: {
    snapshotRate: 20, // Hz (host -> everyone)
    inputRate: 30, // Hz (client -> host)
    interpolation: 16, // remote-avatar smoothing factor (with velocity dead-reckoning)
  },
  // --- Vehicles ---------------------------------------------------------
  // Dodge Charger SRT Hellcat — src/game/assets/car/charger.glb.
  // Car-local axes: +Z = FORWARD, +X = LEFT, +Y = up, origin on the ground
  // midway between the wheels. Every number under `anchors` was measured
  // from the mesh (bounds of the door / steering / seat / start button),
  // so re-measure with scripts/measure-car.mjs if the GLB is ever swapped.
  car: {
    // --- crash health (vehicle/carHealth.ts) ------------------------------
    // A crash is judged by its speed (km/h along the contact normal). Every
    // hit dents the body; the bands below decide what else breaks.
    health: {
      mediumKmh: 30, // over this: a bigger dent + some structural damage
      heavyKmh: 60, // over this: big deform, engine trouble, smoke, fire risk
      severeKmh: 100, // over this: huge deform, dead engine, fire/explosion risk
      // Structural damage added per hit (0..1 accumulated).
      lightDamage: 0.03,
      mediumDamage: 0.09,
      heavyDamage: 0.24,
      severeDamage: 0.5,
      // Accumulated damage thresholds.
      smokeAt: 0.28, // starts smoking (light smoke)
      misfireAt: 0.5, // misfiring: rough idle, more smoke
      engineFailAt: 0.62, // the engine may give up on its own
      fireAt: 0.72, // catches fire
      explodeAt: 0.92, // this much damage blows it on the next hit
      // Per-hit chances (0..1).
      heavyEngineFail: 0.35,
      heavyFire: 0.12,
      heavyExplode: 0.04,
      severeEngineFail: 1, // >100 km/h always kills the engine
      severeFire: 0.5,
      severeExplode: 0.22,
      fuseSeconds: 6, // a burning car blows after this long
      // How much of the engine's power survives each stage — only trimmed a
      // little: a hurt car should feel hurt, not undrivable.
      smokePower: 0.92,
      misfirePower: 0.8,
      failedPower: 0.55,
    },
    // --- crash ejection (Cars) ---------------------------------------------
    // Above `minKmh` there is `chance` of being thrown out through the
    // windscreen: the glass goes and the driver flies out fast.
    eject: {
      minKmh: 60,
      chance: 0.65, // a high chance — a fair share of 60+ km/h hits eject
      // Kept modest on purpose: the impact velocity is already halved into the
      // launch, so a big push here sent the driver off like a rocket (14.9 m/s
      // at a 76 km/h crash before; 8.8 m/s now).
      push: 1.8, // m/s thrown forward on top of the car's own velocity
      pushPerSpeed: 0.12, // extra m/s per m/s of impact speed
      up: 4.5, // m/s upward — the arc does the work, not the forward speed
      shards: 34, // glass pieces in the burst
    },
    // Soothing a blown-up car: the paint burns off to soot.
    scorch: 0.16, // multiplier on the body colour (1 = untouched)
    // --- explosion (CarFx + Cars) -----------------------------------------
    explosion: {
      radius: 11, // m: everyone inside this dies (GTA: no half measures)
      carRadius: 18, // m: cars inside take damage
      chainRadius: 14, // m: cars this close are lit by the blast (chain reaction)
      chainFuse: 1.6, // s: longest fuse for a car caught in a blast (closer = faster)
      carDamage: 0.7, // structural damage dealt to those cars
      push: 16, // m/s shove on anything nearby
      shake: 1.1, // camera shake strength at the centre
      flashSeconds: 0.22, // light flash decay
      fireballSeconds: 1.15, // how long the fireball lives
      smokeSeconds: 9, // the smoke column lingers
    },
    // --- crash deformation (vehicle/deform.ts) ---------------------------
    // A hit dents the panel around the contact point and hurts the driver.
    deform: {
      minImpact: 3.5, // m/s along the normal before a panel dents at all
      radius: 0.85, // m: falloff radius of one dent around the contact
      depthPerImpact: 0.022, // m of dent per m/s of impact speed
      maxDepth: 0.38, // m: a vertex never leaves the original shape further
      // Band multipliers on the dent depth: a >100 km/h hit crumples the
      // whole nose, a 40 km/h scrape leaves a bruise.
      mediumScale: 1.15,
      heavyScale: 1.7,
      severeScale: 2.6,
      hitHeight: 0.55, // m above the car's origin where the contact is placed
    },
    // --- getting in ------------------------------------------------------
    // Prompt + interact reach, measured from the driver's door (car-local
    // x = +1.06 is the door skin). Wide enough to grab it from the kerb
    // side without having to hug the paint.
    enterRange: 2.6 * CAR_SCALE,
    // Seated pose fit. The cars are authored at CAR_SCALE while the character
    // keeps its own size, so the cabin is tighter than the rig was tuned for:
    // the body sinks into the seat (`drop`) and the torso reclines (`recline`)
    // so the hips land on the cushion and the head stays under the roof.
    seatHipHeight: 0.638, // hip joint height above the rig root when seated (m)
    hipRadius: 0.05, // pelvis radius: the hips ride this far above the cushion
    seatDrop: 0.22, // legacy uniform sink (used when a model has no cushion)
    seatRecline: 0.38, // radians the torso tips back (keeps the head in under the roof)
    seatThigh: -1.15, // hip fold (rad)
    seatKnee: 1.75, // knee fold (rad)
    // Where the driver stands to get in (car-local x,z) — just outside the
    // open door, on the left. The rig walks itself there. Genuinely tunable.
    standSpot: { x: 1.62, z: 0.18 },
    // Sequence beat lengths in seconds (the whole enter is ~3.5 s).
    seq: {
      doorReach: 0.42, // hand travels to the door handle before it moves
      doorOpen: 0.55, // handle → door swings out
      climbIn: 0.85, // step up, tuck, drop into the seat
      settle: 0.2, // weight lands on the cushion
      doorClose: 0.42, // pull the door shut
      handToKey: 0.55, // right hand leaves the rim for the starter
      keyTwist: 0.28, // press + twist → engine catches
      handToWheel: 0.42, // hand returns to the rim
      handOff: 0.28, // exit: hands back to the lap
      bailOut: 0.55, // fast exit: door flings open + body to the sill before the throw
    },
    // Get-in watchdog: the walk-up phase used to loop forever if the standing
    // spot was unreachable (or the car rolled away), soft-locking the player
    // scripted with no input. The attempt now cancels itself cleanly.
    enterTimeout: 7, // s: hard cap on the whole get-in choreography
    enterCancelDist: 4.5, // m: standing spot farther than this (pre-climb) …
    enterCancelGrace: 0.35, // s: …for this long → cancel (the car drove off)
    // GTA-style bail-out: exiting at/above this speed throws the character
    // out of the moving car into a ragdoll instead of the calm step-out.
    bailSpeed: 6, // m/s (~22 km/h)
    // The throw itself is gentle (GTA: you fall/tumble out, you are not
    // kicked): keep most of the car's velocity, add a small sideways push
    // off the sill and a tiny upward pop; the ragdoll braces for the landing.
    bailKeep: 0.92, // fraction of the car's velocity the body keeps
    bailPush: 0.9, // m/s sideways push off the sill (+ per-speed term below)
    bailPushSpeed: 0.08, // extra sideways push per m/s of car speed
    bailUp: 0.7, // m/s upward pop on the throw (the ragdoll braces for the landing)
    // Door panels are rigid bodies on their hinges (see Car.stepDoors): a
    // scripted setDoor() drives them kinematically while held (entry beats,
    // remote swings, net snapshots); released, they swing free under the
    // car's acceleration/turning/tilt and latch shut when they slam in —
    // GTA-style, including ajar doors flapping if "not closed correctly".
    doors: {
      length: 0.85, // hinge→panel centre-of-mass lever (m, car scale)
      damping: 1.1, // 1/s hinge damping in free swing
      friction: 0.15, // frac/s² hinge friction
      aero: 0.006, // frac/s² of closing bias per (m/s)² of road speed
      latchVel: 1.2, // frac/s: swing-shut slower than this latches; faster bounces off
      bounce: 0.3, // restitution off the door frame on a hard slam
      heldTime: 0.08, // s a scripted setDoor() holds the panel before it swings free
    },
    // --- the garage --------------------------------------------------------
    // One entry per car MODEL. `norm` maps the raw GLB into the game frame
    // (+Z forward, +X left, +Y up, origin on the ground between the wheels);
    // every anchor is in that normalised frame, measured from the mesh.
    models: {
      charger: scaleModel(CHARGER, CAR_SCALE),
      hilux: scaleModel(HILUX, CAR_SCALE),
      gr_supra: scaleModel(GR_SUPRA, CAR_SCALE),
      supra_mk4: scaleModel(SUPRA_MK4, CAR_SCALE),
    },
    // Shortcut for the paths that only care about the reference car.
    anchors: scaleModel(CHARGER, CAR_SCALE),
    // --- vehicle physics (GTA V handling model) ----------------------------
    // The numbers that define how a car DRIVES live on its vehicle class
    // (vehicle/vehicleTypes.ts — real GTA V stock handling profiles). What
    // is here is the shared simulation tuning: the integration rate, how
    // GTA's "G" units map to m/s², suspension/damping constants and the
    // tip/damage thresholds. Everything is tunable from here.
    physics: {
      hz: 120, // physics substeps per second (GTA's wheel model is fixed-rate)
      gravity: -12.5, // m/s² (GTA V world gravity 9.8; a touch heavier reads better)
      gToAccel: 11.5, // fInitialDriveForce → m/s² (GTA's baseline is ~10×)
      brakeGain: 11, // fBrakeForce → m/s²
      handbrakeGain: 12, // fHandBrakeForce → m/s²
      sagRatio: 0.09, // static spring sag (m) = sagRatio / fSuspensionForce
      dampRatio: 0.22, // damper strength as a fraction of critical
      arbGain: 0.5, // anti-roll bar stiffness as a fraction of spring rate
      wheelInertia: 0.075, // wheel+driveline inertia = mass × this × radius²
      maxSteerRate: 5.5, // rad/s the front wheels steer in
      steerReturnRate: 7.5, // rad/s they centre at
      airYawControl: 0.9, // rad/s² of yaw from steering while airborne (GTA air control)
      lowSpeedRef: 9, // m/s below which launch traction loss applies
      lowSpeedLoss: 0.5, // strength of fLowSpeedTractionLossMult
      brakeLockSlip: 0.62, // |slip ratio| past which the tyre slides (locked rear)
      engineBrake: 0.55, // m/s² coasting deceleration at idle
      surfDragScale: 0.4, // extra per-surface rolling drag on top of TYRE_DRAG
      yawDamp: 0.15, // 1/s yaw damping
      pitchDamp: 1.4, // 1/s body pitch damping
      rollDamp: 1.2, // 1/s body roll damping
      tipAngle: 0.85, // rad (~49°) of roll past which gravity finishes the roll-over
      flipGravity: 9, // rad/s² once past the balance point
      flipDamp: 1.6, // 1/s
      flipAngle: 1.6, // rad — on its side/roof from here: no driving, get out
      flipBackChance: 0.45, // chance one shove rolls it back onto its wheels
      flipBackTime: 0.8, // s that shove takes
      impactRoll: 1.9, // roll kick per m/s of sideways impact
      maxRollVel: 15, // rad/s cap on a collision roll kick
      restitution: 0.15, // bounce off walls
      damageGain: 1.0, // damage per m/s of impact
      kerbClearance: 0.25, // collider tops below the road + this are road, not wall
      restingEps: 0.25, // m/s below which a parked car is snapped to rest
    },
    // --- lamps ------------------------------------------------------------
    // GLB material names that make up each lamp. The model ships them with
    // NO emissive at all (they are plain red/clear textures), so the glow is
    // created in CarModel + driven by the sim here.
    lights: {
      brake: ['tailred', 'tailred.003', 'light1', 'red_80_percent_alpha'],
      head: ['Headlight_Reflector', 'light'],
      tailGlow: 0.55, // tail lamps lit while the engine runs
      brakeGlow: 3.4, // foot on the brake — full red
      headGlow: 4.5, // headlights (OFF for now: a day/night cycle drives this)
    },
    // Camera while driving (chase framing).
    steerWheelGain: 2.4, // steering-wheel (and hand) turn per radian of road-wheel angle
    // Tyre marks left on the road while a car slides (see vehicle/SkidMarks).
    skidMarks: {
      life: 5, // seconds a mark lasts before it has faded out completely
      width: 0.2, // mark width across the tyre (m)
      lift: 0.02, // height above the contact patch (m) — no z-fighting
      skidMin: 0.18, // wheel slide (0..1) below which no mark is laid
    },
    camDistance: 7.2 * CAR_SCALE,
    camPitch: 0.24,
    camEye: 1.15 * CAR_SCALE,
    // Where each parked car starts (world x,z + heading). Near spawn so the
    // Hellcat is the first thing you find.
    // Parked in a row on the road that runs past the spawn (road 517, a 7 m
    // street heading 0.995 rad): the nearest point of that road to the spawn
    // is (20.4, 44), and the cars sit 7.2 m apart in the left lane there, all
    // facing along the road.
    spawns: [
      { model: 'charger', x: 10.4, z: 39.6, yaw: 0.995 },
      { model: 'hilux', x: 16.4, z: 43.5, yaw: 0.995 },
      { model: 'gr_supra', x: 22.5, z: 47.4, yaw: 0.995 },
      { model: 'supra_mk4', x: 28.5, z: 51.3, yaw: 0.995 },
    ],
  },
  // --- ragdoll (GTA V-style active ragdoll) ------------------------------
  // A 15-particle PBD skeleton with muscle tone: it braces when falling,
  // lands with friction, then gets back up. Press R in game to test.
  ragdoll: {
    gravity: -18, // m/s² (heavier than the walk controller: a body drops fast)
    airDamp: 0.4, // 1/s linear damping in the air
    iterations: 8, // PBD constraint iterations per substep
    tone: 9, // 1/s² muscle-tone pull toward the braced posture
    toneDamp: 2.5, // 1/s damping on the tone spring
    braceHeight: 1.6, // m above the ground where the hands reach for it
    fallHeight: 2.8, // m drop that turns a fall into a brace ragdoll
    fallSpeed: 4.5, // m/s downward before the fall ragdoll fires
    neckAngle: 0.9, // rad (~52°) the head can bend off the spine
    maxRate: 22, // rad/s cap on how fast a bone may re-orient (no whip snaps)
    hinge: 22, // 1/s² how hard knees/elbows are kept on their anatomical side
    groundFriction: 7, // 1/s sliding friction once on the ground
    restitution: 0.05, // bounce off ground/walls (bodies don't bounce much)
    stillSpeed: 0.35, // m/s average speed below which the body counts as down
    stillTime: 0.4, // s lying still before getting back up
    sleepTime: 0.5, // s lying still before the body stops simulating (no drift)
    maxTime: 6, // s: forced get-up after this long
    getUpTime: 1.45, // s for the whole get-up (hands → sit → knee → crouch → stand)
    getUpBlendIn: 0.32, // s morphing out of the frozen ragdoll pose
    getUpBlendOut: 0.28, // s cross-fading into the walk animation
    knockThreshold: 2.5, // m/s impact (car hits etc.) that triggers a ragdoll
    // Cap on how fast a particle may move HORIZONTALLY. Faster than this the
    // solver can step a limb into a wall box and pop it out the far face; no
    // throw in the game needs more. Vertical fall speed is not capped.
    maxSpeed: 14,
  },
  hud: {
    radarRange: 110, // metres from the player to the radar edge (real-scale blocks)
    radarHz: 24, // radar redraw rate (2D canvas)
    bannerSeconds: 3.2, // big centre announcement dwell time
    subtitleSeconds: 4.6, // bottom subtitle dwell time
  },
  // The pause menu: the live game keeps running behind it, slowed right down
  // (and the overlay drains it to black-and-white with a yellow wash), so the
  // backdrop is a moving picture — GTA V, not a frozen frame.
  pause: {
    slowmo: 0.12, // world time scale while the menu is open
  },
  // The death sequence (hud/DeathScreen.ts). All times are REAL seconds — the
  // slow motion scales the world's clock, never this timeline.
  death: {
    slowmo: 0.12, // world time scale while the sequence plays (1/8 speed)
    // Host side: how long a dead remote player stays down before the host
    // respawns its copy (matches the client's own respawn: the picture goes
    // black at titleDelay + minTitleHold + fadeTime).
    peerRespawnDelay: 4.5,
    titleDelay: 2.2, // s of slow-motion desaturating before "Wasted" appears
    titleHold: 3.2, // s after the title before the fade when no sound plays
    minTitleHold: 1.4, // s the title stays readable before the fade, at least
    fadeTime: 0.9, // s fading to black after the title
    blackTime: 0.55, // s held fully black — the respawn happens in here
    revealTime: 1.2, // s fading back into the game
    cameraDrift: 0.16, // rad/s the camera slowly circles the body while dead
    // Picture during the sequence: black and white with a slight yellow wash.
    grayFilter: 'grayscale(1) sepia(0.3) contrast(1.04) brightness(0.94)',
  },
}

export type Quality = import('../shared/session').Quality

/**
 * ICE servers for WebRTC (PeerJS).
 * Google's public STUN resolves most home/mobile NATs. STUN alone cannot
 * relay traffic through symmetric NATs — for real relay coverage add a
 * free TURN server here (e.g. a Metered70/OpenRelay `turn:` entry with
 * its credentials). Empty TURN list = STUN-only (works for most pairs,
 * fails for some strict NATs). Never commit real TURN secrets to a repo.
 */
export const ICE_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
  // TODO: free TURN relay goes here, e.g.
  // { urls: 'turn:your-turn-host:3478', username: '…', credential: '…' },
]
