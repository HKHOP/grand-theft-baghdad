/** All tuning in one place — change feel/perf/network without hunting code. */
/** One car model: how its GLB is normalised, which nodes move, its anchors. */
export interface CarModelDef {
  glb: string
  /** raw → game frame: normalised = scale · rotY(rotY) · raw + offset */
  norm: { rotY: number; scale: number; x: number; y: number; z: number }
  /** GLB node names of the articulated parts (null when the model has none). */
  parts: { body: string | null; door: string | null; steer: string | null; wheels: [string, string, string, string] | null }
  seat: { x: number; y: number; z: number }
  doorHinge: { x: number; z: number } | null
  doorOpen: number
  steer: { x: number; y: number; z: number }
  steerAxis: [number, number, number]
  steerRim: number
  gripL: number
  gripR: number
  starter: { x: number; y: number; z: number }
  /** GLB material names of the lamp lenses. */
  lamps: { brake: string[]; head: string[] }
}

// Dodge Charger SRT Hellcat — the reference car, measured off its GLB.
const CHARGER: CarModelDef = {
  glb: 'charger',
  norm: { rotY: 0, scale: 1, x: 0, y: 0, z: 0 },
  parts: {
    body: 'body', door: 'door_lf', steer: 'steering',
    wheels: ['wheel_lf', 'wheel_rf', 'wheel_lr', 'wheel_rr'],
  },
  seat: { x: 0.39, y: -0.02, z: -0.03 },
  doorHinge: { x: 0.85, z: 0.86 },
  doorOpen: -1.05,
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

// Police cruiser (Crown Vic). A 6.7 m skinned rig sitting 0.44 m off its own
// centreline: normalised to 5.36 m and re-centred. Its wheels are bones of
// that rig and it has no separate door or steering wheel node, so those
// animations are skipped. Anchors come from the reference cabin proportions.
const POLICE: CarModelDef = {
  glb: 'police',
  norm: { rotY: 0, scale: 0.8, x: 0.344, y: -0.02, z: -0.06 },
  parts: { body: null, door: null, steer: null, wheels: null },
  seat: { x: 0.37, y: -0.02, z: -0.05 },
  doorHinge: null,
  doorOpen: -1.05,
  steer: { x: 0.37, y: 0.9, z: 0.27 },
  steerAxis: [0, -0.388, 0.922],
  steerRim: 0.17,
  gripL: 24,
  gripR: 156,
  starter: { x: 0.17, y: 0.82, z: 0.4 },
  // real material names from police.glb (it has no separate head lens)
  lamps: { brake: ['brake'], head: [] },
}

// Kia Tasman pickup. Its length runs along −X in the raw file (front at
// x = −1.50), so it needs a quarter turn; the wheel is on the other side of
// the cabin from the Charger's.
const KIA: CarModelDef = {
  glb: 'kia',
  norm: { rotY: Math.PI / 2, scale: 1, x: 0, y: -0.05, z: -0.205 },
  parts: { body: null, door: null, steer: null, wheels: null },
  seat: { x: -0.4, y: -0.02, z: -0.03 },
  doorHinge: null,
  doorOpen: -1.05,
  steer: { x: -0.4, y: 1.23, z: 0.295 },
  steerAxis: [0, -0.388, 0.922],
  steerRim: 0.175,
  gripL: 24,
  gripR: 156,
  starter: { x: -0.2, y: 1.0, z: 0.42 },
  lamps: {
    brake: ['rearlamp_red_267109988', 'rearlamp_off_267110486'],
    head: ['headlamp_main_267110069', 'inside_headlamp_267200511'],
  },
}

export const CONFIG = {
  world: {
    // Real-scale Baghdad: 39 km × 39 km in true metres (1 unit = 1 m),
    // centred on Tahrir Square and anchored to real district coordinates.
    size: 39000, // terrain/map extent in metres (Tigris + floodplain, no island)
    bound: 18500, // characters clamp inside ±bound on both axes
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
    // MAP OVERHAUL IN PROGRESS. The generated city (road ribbons, city blocks,
    // landmarks, bridges, trees) is stripped so the world loads instantly and
    // is just bare terrain you can walk on. Flip to false once the new map
    // generator lands.
    stripMap: true,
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
  },
  network: {
    snapshotRate: 20, // Hz (host -> everyone)
    inputRate: 30, // Hz (client -> host)
    interpolation: 10, // remote-avatar smoothing factor
  },
  // --- Vehicles ---------------------------------------------------------
  // Dodge Charger SRT Hellcat — src/game/assets/car/charger.glb.
  // Car-local axes: +Z = FORWARD, +X = LEFT, +Y = up, origin on the ground
  // midway between the wheels. Every number under `anchors` was measured
  // from the mesh (bounds of the door / steering / seat / start button),
  // so re-measure with scripts/measure-car.mjs if the GLB is ever swapped.
  car: {
    // --- getting in ------------------------------------------------------
    // Prompt + interact reach, measured from the driver's door (car-local
    // x = +1.06 is the door skin). Wide enough to grab it from the kerb
    // side without having to hug the paint.
    enterRange: 2.6,
    // Where the driver stands to get in (car-local x,z) — just outside the
    // open door, on the left. The rig walks itself there. Genuinely tunable.
    standSpot: { x: 1.62, z: 0.18 },
    // Sequence beat lengths in seconds (the whole enter is ~3.5 s).
    seq: {
      doorOpen: 0.55, // handle → door swings out
      climbIn: 0.85, // step up, tuck, drop into the seat
      settle: 0.2, // weight lands on the cushion
      doorClose: 0.42, // pull the door shut
      handToKey: 0.55, // right hand leaves the rim for the starter
      keyTwist: 0.28, // press + twist → engine catches
      handToWheel: 0.42, // hand returns to the rim
      handOff: 0.28, // exit: hands back to the lap
    },
    // --- the garage --------------------------------------------------------
    // One entry per car MODEL. `norm` maps the raw GLB into the game frame
    // (+Z forward, +X left, +Y up, origin on the ground between the wheels);
    // every anchor is in that normalised frame, measured from the mesh.
    models: {
      charger: CHARGER,
      police: POLICE,
      kia: KIA,
    },
    // Shortcut for the paths that only care about the reference car.
    anchors: CHARGER,
    // --- driving feel (GTA-style arcade) ----------------------------------
    // The car has a HEADING (where the nose points) and a TRAVEL direction
    // (where it is actually going). They are only equal when the tyres are
    // holding: steer hard, brake or gun it, and the gap between them (the
    // slip angle) opens up into a slide you have to catch.
    maxSpeed: 52, // m/s forward (~187 km/h)
    maxReverse: 12,
    accel: 10.5, // m/s² off the line — tapers with speed (accelTaper)
    accelTaper: 0.75, // fraction of the launch force lost by top speed
    brake: 18, // m/s² under braking
    engineBrake: 3.2, // m/s² coasting drag (throttle off)
    drag: 0.0014, // quadratic air drag coefficient (v²)
    // --- steering: no more snapping left/right at speed -------------------
    steerMax: 0.62, // rad of front-wheel lock at a standstill
    steerFade: 0.026, // lock is divided by (1 + v × this) → 0.35 at 30 m/s
    steerRate: 6.0, // rad/s the wheels turn toward the target
    steerReturn: 9.0, // rad/s centring the wheels when input is released
    wheelBase: 3.04, // m between axles (measured)
    // --- grip / drift -----------------------------------------------------
    gripLat: 21.0, // m/s² the tyres can hold sideways (≈ 2.1 g, arcade) — this is
    //               what caps the yaw rate at speed, so the car pushes
    //               wide instead of pivoting on the spot
    slipPeak: 0.24, // rad (~14°) of slip the tyres hold at full grip
    slipRange: 0.55, // rad past that to reach gripFloor: the drift starts
    gripFloor: 0.5, // grip left at a full slide (still catchable)
    handbrakeGrip: 0.35, // rear grip while Space is held down
    handbrakeYaw: 2.0, // ...but the nose keeps rotating: that is the drift
    powerGrip: 0.72, // grip at full throttle (power slide out of a corner)
    slipDrag: 5.0, // m/s² scrubbed off while travelling sideways
    handbrake: 8.0, // m/s² of braking when Space is held (light: it is for sliding)
    // --- tipping over / being shoved back onto its wheels -------------------
    rollSpring: 120, // rad/s²·rad — how hard the suspension holds it upright
    rollDamp: 10, // 1/s
    rollGain: 0.0045, // rad of lean per m/s² of cornering force (≈5° at the limit)
    rollMax: 0.12, // rad of steady cornering lean (never enough to flip alone)
    tipAngle: 0.75, // rad (~43°) past which it is GOING over
    flipGravity: 9, // rad/s² once it is past the balance point
    flipDamp: 1.6, // 1/s
    flipAngle: 1.6, // rad — on its side/roof from here: no driving, get out
    impactRoll: 1.6, // rad/s of roll per m/s lost in a SIDEWAYS hit
    impactSide: 0.35, // ...and the hit must be at least this sideways (0–1)
    roofHeight: 1.49, // m the roof sits above the origin when it is inverted
    suspTravel: 0.14, // m a wheel may move up/down on its own (suspension)
    // Getting it back: a shove only works if it rolls over the balance
    // point, so it usually takes a few goes.
    flipBackChance: 0.45, // chance one shove puts it back on its wheels
    flipBackTime: 0.8, // s that shove takes to roll it over
    // --- vertical: ramps, crests, air time ---------------------------------
    gravity: -22, // m/s² once the wheels leave the road
    airGap: 0.05, // the ballistic arc must beat the surface by this to take off
    stepDown: 0.3, // the surface falling further than this in one step IS air
    airLook: 3.0, // metres ahead the arc is compared against the ground
    kerbClearance: 0.25, // a collider topping out below (surface + this) is
    //                      road, not a wall (bridge piers sit just under the
    //                      deck — they used to stop the car dead on the ramp)
    // Half-extents of the collision footprint (3 circles along the spine).
    bodyRadius: 0.95,
    footprint: [-1.55, 0, 1.55],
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
    camDistance: 7.2,
    camPitch: 0.24,
    camEye: 1.15,
    // Where each parked car starts (world x,z + heading). Near spawn so the
    // Hellcat is the first thing you find.
    spawns: [
      { model: 'charger', x: 16.5, z: 55, yaw: Math.PI * 0.92 },
      { model: 'police', x: 22.5, z: 58.5, yaw: Math.PI * 0.98 },
      { model: 'kia', x: 11.5, z: 59.5, yaw: Math.PI * 1.06 },
    ],
  },
  hud: {
    radarRange: 110, // metres from the player to the radar edge (real-scale blocks)
    radarHz: 24, // radar redraw rate (2D canvas)
    bannerSeconds: 3.2, // big centre announcement dwell time
    subtitleSeconds: 4.6, // bottom subtitle dwell time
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
