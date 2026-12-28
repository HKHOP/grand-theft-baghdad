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
    fogNear: 260,
    fogFar: 1120,
    sunElevation: 0.9,
  },
  player: {
    walkSpeed: 1.95, // brisk human walk (~2.6 steps/s, ~0.74 m step)
    runSpeed: 4.8, // steady run (~3.4 steps/s, ~1.4 m step)
    jumpVelocity: 6.2, // ~0.8 m athletic jump at gravity below (was 8.6 ≈ 1.6 m float)
    gravity: -24,
    fallGravityMultiplier: 1.25, // fall faster than rise: snappy, grounded arcs
    lowJumpGravityMultiplier: 1.35, // releasing jump early cuts the rise (tap = hop)
    groundAccel: 42,
    airAccel: 11,
    turnRate: 12, // rad/s-ish smoothing factor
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
    distance: 5.6, // default boom length — GTA-ish shoulder framing
    minDistance: 3.0,
    maxDistance: 12,
    pitch: 0.18, // default downward tilt: low, near shoulder height
    pitchMin: -0.15,
    pitchMax: 1.15,
    eyeHeight: 1.6, // look target above the character's feet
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
