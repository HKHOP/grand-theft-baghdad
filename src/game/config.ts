/** All tuning in one place — change feel/perf/network without hunting code. */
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
