import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import './game.css'
import { CONFIG } from './config'
import { InputManager } from './input/InputManager'
import { TouchControls } from './input/TouchControls'
import { ThirdPersonCamera, cameraRelativeWish } from './camera/ThirdPersonCamera'
import { buildWorld } from './world/World'
import { buildEnvironment } from './world/env'
import { loadRoadNetwork } from './world/RoadNetwork'
import { loadBuildingNetwork } from './world/BuildingNetwork'
import { loadPlaceIndex } from './world/PlaceIndex'
import { Character, type NetworkPose } from './character/Character'
import { Multiplayer } from './multiplayer/Multiplayer'
import { colorForId, makeRoomCode, type RemoteInput } from './multiplayer/protocol'
import { Hud, type HudPeerBlip } from './hud/Hud'
import { DeathScreen } from './hud/DeathScreen'
import wastedUrl from './assets/wasted.mp3?url'
import { createSfx } from './audio/Sfx'
import { BIG_EXPLOSIONS, SMALL_EXPLOSIONS, ALL_EXPLOSION_URLS } from './audio/explosionSounds'
import { CarAudio } from './audio/CarAudio'
import { PauseMenu, type PauseFrame } from './hud/PauseMenu'
import { Gps } from './hud/Gps'
import { zoneNameAt } from './world/zones'
import { Cars } from './vehicle/Cars'
import { CarCamera } from './vehicle/CarCamera'
import { SkidMarks } from './vehicle/SkidMarks'
import { preloadCarModel } from './vehicle/CarModel'
import type { GameHandle, GameSessionOptions, Quality } from '../shared/session'

interface Callbacks {
  onExit: () => void
  onError: (msg: string) => void
}

interface PeerState {
  char: Character
  name: string
  input: RemoteInput
  /** Client side: the host says this player is sitting in a car. */
  seated?: boolean
  /** Host side: which car + seat this peer is sitting in (absent = on foot). */
  car?: number
  seat?: number
  /** Client side: latest host snapshot pose (for clean seat → scene hand-off). */
  netPose?: NetworkPose
  /** Host side: seconds this peer has been down (delays its respawn). */
  deadT?: number
}

/**
 * The whole 3D game. Loaded lazily by the menu (dynamic import), so
 * none of this — Three.js included — exists until the player chooses
 * Play / Host / Join. dispose() tears everything down (RAF, listeners,
 * GPU resources, HUD, network) so returning to the menu frees the frame.
 */
/**
 * Frame-stall watchdog. Anything that blocks the main thread for longer than
 * this is logged with the phase it happened in, so a "the game froze" report
 * points at the work instead of needing a profiler. Cheap: one Date.now() per
 * instrumented phase, and only the outliers print.
 */
const STALL_MS = 120
const stall = (label: string, t0: number) => {
  const ms = Date.now() - t0
  if (ms >= STALL_MS) console.warn(`[perf] ${label} blocked the main thread for ${ms} ms`)
  return ms
}

/** Fetch + parse the OSM road network before the world is built. */
export async function preloadWorld(): Promise<void> {
  await Promise.all([loadRoadNetwork(), loadBuildingNetwork(), loadPlaceIndex(), preloadCarModel()])
}

export function createGame(
  container: HTMLElement,
  options: GameSessionOptions,
  callbacks: Callbacks,
): GameHandle {
  // --- Renderer / scene -------------------------------------------------
  let quality: Quality = options.quality
  let sensitivity = options.sensitivity
  const pixelCapFor = (q: Quality) => (q === 'high' ? 2 : q === 'balanced' ? 1.75 : 1)
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, pixelCapFor(quality)))
  renderer.setSize(container.clientWidth, container.clientHeight)
  renderer.shadowMap.enabled = quality !== 'performance'
  // PCF (not PCFSoft): PCFSoft's fixed wide kernel read as a blurry mess
  // at our texel size; PCF + sun.shadow.radius (World.ts) gives a tight,
  // controllable penumbra (~2 texels ≈ 11 cm at 2048² / ±55 m frustum).
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  // Image-based lighting from a generated sky: metallic car paint, chrome
  // and glass (metalness 1) only show what they reflect — without this they
  // render black.
  const env = buildEnvironment(renderer)
  scene.environment = env
  scene.environmentIntensity = 0.85
  const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.25, 2400) // near 0.25 (was 0.1): depth precision at range, stops shoreline z-fighting shimmer

  // Ambient occlusion (SSAO) + soft-shadow post chain, high tier only:
  // RenderPass → SSAOPass → OutputPass. MSAA render target (samples 4)
  // because the composer path bypasses the default framebuffer's AA.
  // Balanced/performance render straight (terrain vertex AO still grounds
  // the city there). Kernel sizes are world metres: 0.7 m contact radius.
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(
    container.clientWidth, container.clientHeight, { type: THREE.HalfFloatType, samples: 4 },
  ))
  composer.addPass(new RenderPass(scene, camera))
  const ssaoPass = new SSAOPass(scene, camera, container.clientWidth, container.clientHeight)
  ssaoPass.kernelRadius = 0.7
  ssaoPass.minDistance = 0.03
  ssaoPass.maxDistance = 1.5
  composer.addPass(ssaoPass)
  composer.addPass(new OutputPass())
  const renderFrame = () => {
    const t0 = Date.now()
    if (quality === 'high') composer.render()
    else renderer.render(scene, camera)
    stall('frame render', t0)
  }
  const _tWorld = Date.now()
  const world = buildWorld(scene, { shadows: quality !== 'performance', quality })
  stall('buildWorld', _tWorld)
  const { colliders, map } = world
  const ground = world.ground

  // --- HUD (GTA-style overlay: DOM + a small 2D radar canvas) -----------
  const isHost = options.mode === 'host'
  const isClient = options.mode === 'join'
  const isTouch = isTouchDevice()
  const roomCode = options.mode === 'solo' ? '' : isHost ? makeRoomCode() : (options.code ?? '')
  const hud = new Hud(container, {
    mode: options.mode,
    isTouch,
    map,
    onPause: () => openPause(),
  })
  if (options.mode === 'solo') {
    hud.banner('Sandbox Mode', 'Baghdad — free roam')
  } else if (isHost) {
    hud.banner('Hosting a Room', [{ text: roomCode, accent: 'amber' }, ' — share this code with friends'])
  } else {
    hud.banner('Joining a Room', [{ text: roomCode, accent: 'amber' }, ' — looking for the host…'])
  }
  hud.subtitle(isTouch
    ? [
      { text: 'Left stick', accent: 'amber' }, ' move · ',
      { text: 'RUN', accent: 'amber' }, ' sprint · ',
      { text: 'JUMP', accent: 'amber' }, ' hop · drag to look around',
    ]
    : [
      { text: 'WASD', accent: 'amber' }, ' move · ',
      { text: 'Shift', accent: 'amber' }, ' run · ',
      { text: 'Space', accent: 'amber' }, ' jump · ',
      { text: 'Click', accent: 'amber' }, ' to lock the mouse · ',
      { text: 'Esc', accent: 'amber' }, ' pause',
    ], 6500)

  // --- Player + peers ---------------------------------------------------
  // Water body for swimming: the Tigris surface + the depth over its bed.
  const water = { level: world.waterLevel, depth: world.waterDepthAt }
  const _tLocal = Date.now()
  const local = new Character(options.playerName, 0x2e7d6b, colliders, ground, water)
  local.spawn(map.spawn.x, map.spawn.z, map.spawn.yaw)
  scene.add(local.group)
  stall('local character build', _tLocal)

  // --- Vehicles ---------------------------------------------------------
  // The blast's local half (sound, kills, camera shake). Runs on the host
  // when a car detonates and on a client when the host's boom message lands.
  const explosionFx = (x: number, y: number, z: number) => {
    const clip = BIG_EXPLOSIONS[(Math.random() * BIG_EXPLOSIONS.length) | 0]
    sfx.playAt(clip.url, x, y, z, {
      gain: clip.gain, offset: clip.offset, dur: clip.dur, ref: 12, max: 220, rolloff: 0.9,
    })
    const R = CONFIG.car.explosion.radius
    for (const c of [local, ...[...peers.values()].map((p) => p.char)]) {
      c.group.getWorldPosition(_blastPos)
      if (Math.hypot(_blastPos.x - x, _blastPos.z - z) <= R) {
        c.health.kill()
        c.goRagdoll((_blastPos.x - x) * 0.8, 9, (_blastPos.z - z) * 0.8)
      }
    }
    const d = Math.hypot(local.position.x - x, local.position.z - z)
    cam.addShake(CONFIG.car.explosion.shake * Math.max(0, 1 - d / 70))
    carCam.addShake(CONFIG.car.explosion.shake * Math.max(0, 1 - d / 70))
  }

  // One shared Hellcat GLB, one car per CONFIG.car.spawns entry. Loading is
  // async (and already warm from preloadWorld) so the world paints first.
  const cars = new Cars({
    // Host: dents are sent to the clients so their panels crumple too.
    onDent: (ci, dent) => {
      mp?.broadcast({ t: 'dent', car: ci, x: dent.x, y: dent.y, z: dent.z, nx: dent.nx, nz: dent.nz, r: dent.r, d: dent.d })
    },
    scene, colliders, ground, surface: world.surfaceKindAt,
    // Crashing hurts whoever is driving: their own health, by impact speed.
    onCrash: (id, impact) => {
      const victim = id === 'host' ? local : peers.get(id)?.char
      victim?.health.damageCrash(impact)
    },
    // A driver went through the windscreen: hand the rig back to the world
    // at its seat's world transform and throw it (the glass sound is played
    // by CarAudio on the same impact).
    onEject: (id, vx, vy, vz, cx, cy, cz) => {
      const c = id === 'host' ? local : peers.get(id)?.char
      if (!c) return
      c.group.getWorldPosition(_blastPos)
      if (c.group.parent !== scene) scene.add(c.group)
      c.group.position.set(_blastPos.x, _blastPos.y, _blastPos.z)
      c.clearSeatPose()
      c.scripted = false
      c.velocity.set(vx, vy, vz)
      c.goRagdoll(vx, vz, vy)
      // Small puff of glass at the windscreen.
      cars.shatterAt(cx + vx * 0.02, cy + 0.85, cz + vz * 0.02, CONFIG.car.eject.shards)
      const d = Math.hypot(local.position.x - cx, local.position.z - cz)
      cam.addShake(0.5 * Math.max(0, 1 - d / 45))
    },
    // A car caught fire: the small pop that comes before the blaze.
    onFire: (x, y, z) => {
      const clip = SMALL_EXPLOSIONS[0]
      sfx.playAt(clip.url, x, y, z, { gain: clip.gain, offset: clip.offset, dur: clip.dur, ref: 6, max: 120 })
    },
    // A car blew up: the blast kills everyone inside the radius outright and
    // shakes the camera — and the clients get the fireball too.
    onExplode: (x, y, z) => {
      explosionFx(x, y, z)
      mp?.broadcast({ t: 'boom', x, y, z })
    },
  })
  void cars.load()
  const skidMarks = new SkidMarks(scene)
  // The chase camera collides with the ground too (terrain + bridge deck the
  // car is on), so a low or upward look can never push the lens underground.
  const carCam = new CarCamera((x, z, refY) => ground(x, z, refY))
  /** World point the camera/HUD/streamer follow: the car we're in, else us. */
  const focus = new THREE.Vector3()
  const updateFocus = () => {
    const c = cars.driving ?? (isClient && selfCar !== null ? cars.list[selfCar] : null)
    if (c) focus.set(c.x, c.y, c.z)
    else focus.copy(local.position)
    return focus
  }

  // --- Audio: city ambience bed + spatial footsteps ---------------------
  // The context can only start from a user gesture, and entering the game
  // *is* the gesture (Play / Host / Join click).
  const sfx = createSfx()
  sfx.start()
  sfx.preload([wastedUrl, ...ALL_EXPLOSION_URLS]) // decoded before they are needed
  local.onFootstep = (speed) =>
    sfx.footstep(world.surfaceAt(local.position.x, local.position.z, local.position.y), speed,
      local.position.x, local.position.y, local.position.z)
  // Car audio: engines, ignition, doors, horn, glass — all panned at the car.
  const carAudio = new CarAudio(sfx)
  carAudio.attach(cars)

  const peers = new Map<string, PeerState>() // host: simulated here · client: remote puppets
  const addPeerChar = (id: string, name: string) => {
    const _tPeer = Date.now()
    const char = new Character(name || 'Player', colorForId(id), colliders, ground, water)
    // Every player starts at the same spawn (clients spawn their local body
    // there too); an offset here made the host simulate the client metres
    // away from where the client saw itself — permanent desync.
    char.spawn(map.spawn.x, map.spawn.z, map.spawn.yaw)
    scene.add(char.group)
    // Other players' steps are spatial too: you hear where they are.
    char.onFootstep = (speed) =>
      sfx.footstep(world.surfaceAt(char.position.x, char.position.z, char.position.y), speed,
        char.position.x, char.position.y, char.position.z)
    peers.set(id, {
      char, name: name || 'Player',
      input: { moveX: 0, moveZ: 0, camYaw: map.spawn.yaw, camPitch: CONFIG.camera.pitch, run: false, jump: false, jumpHeld: false },
    })
    updatePlayersHud()
    stall(`addPeerChar(${id})`, _tPeer)
    return peers.get(id)!
  }
  const removePeerChar = (id: string) => {
    const p = peers.get(id)
    if (!p) return
    p.char.dispose(scene)
    peers.delete(id)
    updatePlayersHud()
  }
  /** GPS: destination + the driving route to it (drawn on the map and radar). */
  const gps = new Gps()
  let pauseMenu: PauseMenu | null = null
  const updatePlayersHud = () => {
    pauseMenu?.refresh()
  }
  updatePlayersHud()

  // --- Input / camera ---------------------------------------------------
  // The camera's floor is the TERRAIN, never a bridge deck: with the deck in
  // it, standing under a bridge pushed the lens up through the slab.
  const cam = new ThirdPersonCamera(colliders, (x, z) => ground(x, z, -Infinity))
  const input = new InputManager(renderer.domElement, sensitivity)
  const touch = isTouch ? new TouchControls(container, input) : null

  // --- Session stats + pause / settings actions -------------------------
  let sessionTime = 0
  let distance = 0
  let topKmh = 0
  let kmh = 0
  let prevX = local.position.x
  let prevZ = local.position.z
  let snapCam = true
  let paused = false
  // Death sequence: the score is slowed, the screen goes to the death screen.
  const deathScreen = new DeathScreen(container)
  let timeScale = 1
  /** 0…1 pause slow-motion envelope (like the death screen's). */
  let pauseSlow = 0
  let pauseOpenedAt = 0
  let wasInCar = false

  const respawn = () => {
    if (cars.entry.active) cars.abortEntry(scene)
    local.spawn(map.spawn.x, map.spawn.z, map.spawn.yaw)
    cam.reset()
    snapCam = true
    prevX = local.position.x
    prevZ = local.position.z
  }

  /**
   * Start the death sequence (local death, or the host telling a client it
   * went down). The sting starts with the death; its length sets when the
   * picture fades to black (DeathScreen holds the title at least minTitleHold
   * after it appears).
   */
  const startDeath = () => {
    if (deathScreen.active) return
    const clip = sfx.playUi(wastedUrl, 0.95)
    deathScreen.start(clip)
  }

  const resetCamera = () => {
    cam.reset()
    snapCam = true
  }

  const applyQuality = (q: Quality) => {
    if (q === quality) return
    quality = q
    world.setQuality(q)
    try { localStorage.setItem('gtb-quality', q) } catch { /* storage unavailable */ }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelCapFor(q)))
    renderer.setSize(container.clientWidth, container.clientHeight)
    composer.setPixelRatio(renderer.getPixelRatio())
    composer.setSize(container.clientWidth, container.clientHeight)
    const shadows = q !== 'performance'
    renderer.shadowMap.enabled = shadows
    renderer.shadowMap.needsUpdate = true
    scene.traverse((o) => {
      if (o instanceof THREE.DirectionalLight) o.castShadow = shadows
      if (o instanceof THREE.Mesh) {
        const mats = Array.isArray(o.material) ? o.material : [o.material]
        for (const m of mats) m.needsUpdate = true
      }
    })
    // Resizing cleared the drawing buffer; keep the paused backdrop alive.
    if (paused) renderFrame()
  }

  const applySensitivity = (v: number) => {
    if (Math.abs(v - sensitivity) < 1e-6) return
    sensitivity = v
    input.sensitivity = v
    try { localStorage.setItem('gtb-sens', String(v)) } catch { /* storage unavailable */ }
  }

  const getPauseFrame = (): PauseFrame => {
    const peerList = [...peers.entries()].map(([id, p]) => {
      p.char.group.getWorldPosition(_peerPos)
      return {
        name: p.name,
        x: _peerPos.x,
        z: _peerPos.z,
        color: colorForId(id),
      }
    })
    updateFocus()
    return {
      x: focus.x,
      z: focus.z,
      yaw: cars.seated ? cars.driving!.yaw : local.yaw,
      zone: zoneNameAt(focus.x, focus.z),
      peers: peerList,
      players: [
        { name: options.playerName, me: true, color: 0x2e7d6b },
        ...peerList.map((p) => ({ name: p.name, me: false, color: p.color })),
      ],
      mode: options.mode,
      code: roomCode,
      quality,
      sensitivity,
      stats: { time: sessionTime, distance, topKmh, kmh },
    }
  }

  function openPause() {
    if (paused || disposed) return
    paused = true
    pauseOpenedAt = performance.now()
    pauseMenu?.open()
    pauseMenu?.refresh()
    container.classList.add('is-paused')
    hud.setPaused(true)
    touch?.setEnabled(false)
    input.setEnabled(false)
    input.exitLock()
    sfx.setPaused(true)
  }

  function closePause() {
    if (!paused) return
    paused = false
    sfx.setPaused(false)
    pauseMenu?.close()
    container.classList.remove('is-paused')
    hud.setPaused(false)
    touch?.setEnabled(true)
    input.setEnabled(true)
    // Resume came from a user gesture (click / key / tap): try to grab the
    // mouse again right away. Browsers may reject during the post-Esc
    // cooldown; clicking the view then locks it as usual.
    if (!isTouch) input.requestLock()
  }

  pauseMenu = new PauseMenu(container, {
    playerName: options.playerName,
    isTouch,
    map,
    getFrame: getPauseFrame,
    onResume: closePause,
    onExit: () => callbacks.onExit(),
    onRespawn: () => { respawn() },
    onResetCamera: () => { resetCamera() },
    onQuality: applyQuality,
    onSensitivity: applySensitivity,
    // GPS: a click on the pause map sets the destination; the route runs
    // along the real streets (world/roadRouter.ts).
    onWaypoint: (wx, wz) => {
      const okHit = gps.setWaypoint(wx, wz, focus.x, focus.z)
      if (!okHit) hud.subtitle([{ text: 'No road near there', accent: 'amber' }, ' — pick a street'])
    },
    onClearWaypoint: () => gps.clear(),
    gps: () => ({ waypoint: gps.waypoint, route: gps.route?.points ?? null, remaining: gps.remaining }),
  })

  // --- Multiplayer ------------------------------------------------------
  let mp: Multiplayer | null = null
  let myNetId: string | null = null
  let netSeq = 0
  let netJumpQueued = false
  let netInteractQueued = false
  let netRagdollQueued = false
  let firstSnapshot = true
  /** Client: the host says we are riding in this car / seat. */
  let selfCar: number | null = null
  let selfSeat = 0
  /** Client: host's authoritative pose + ragdoll rig for our own body. */
  let selfNetPose: NetworkPose | null = null
  /** Client: latched while the host reports us dead (one death per death). */
  let netDeadLatch = false
  let selfRag: number[] | null = null
  let selfSnap = true
  let selfWasCar = false
  let selfWasRag = false

  if (options.mode !== 'solo') {
    // Clients never own the cars: the host simulates and streams them.
    cars.remote = isClient
    mp = new Multiplayer(options.mode, roomCode, options.playerName, {
      onHostCode: () => hud.subtitle([{ text: 'Room is live', accent: 'green' }, ' — pause menu → Room to copy the code']),
      onStatus: (msg) => hud.subtitle(msg, 4000),
      onConnected: () => hud.subtitle([{ text: 'Connected', accent: 'green' }, ' — entering the city…']),
      onWelcome: (id) => {
        myNetId = id
        if (peers.has(id)) removePeerChar(id) // never keep our own echo as a peer
        hud.subtitle([{ text: 'Connected', accent: 'green' }, ' — say hi by moving around'])
      },
      onError: (msg) => callbacks.onError(msg),
      // Host side
      onPeerJoined: (peerId, name) => {
        const existing = peers.get(peerId)
        if (existing) {
          if (name && name !== existing.name) { existing.name = name; existing.char.name = name }
          return
        }
        addPeerChar(peerId, name || 'Player')
        hud.banner('Player Joined', [{ text: name || 'A player', accent: 'blue' }, ' dropped into Baghdad'])
      },
      onRemoteInput: (peerId, inp) => {
        const p = peers.get(peerId)
        if (!p) return
        p.input = inp
        // Driving input goes straight to the car this player is driving.
        if (inp.drive) cars.setRemoteDrive(peerId, inp.drive)
        // Edge-triggered interact (get in / get out of the nearest seat).
        if (inp.interact) {
          cars.remoteInteract(peerId, p.char)
          const s = cars.seatOf(peerId)
          p.car = s?.car; p.seat = s?.seat
        }
        // Edge-triggered ragdoll toggle (R) from a client on foot.
        if (inp.ragdoll && !cars.seatOf(peerId)) p.char.toggleRagdoll()
      },
      onPeerLeft: (peerId) => {
        const p = peers.get(peerId)
        removePeerChar(peerId)
        if (p) hud.banner('Player Left', [{ text: p.name, accent: 'amber' }, ' left the city'])
      },
      // Client side
      // A car blew up on the host: play the same fireball, blast and shake.
      onBoom: (x, y, z) => {
        cars.netBoom(x, y, z)
        explosionFx(x, y, z)
      },
      // A panel was dented on the host: crumple ours in the same place.
      onDent: (car, x, y, z, nx, nz, r, d) => {
        cars.netDent(car, x, y, z, nx, nz, r, d)
      },
      onSnapshot: (snap) => {
        const _tSnap = Date.now()
        // Vehicles first: the players' seated state depends on where they are.
        if (snap.cars) cars.applyNet(snap.cars)
        const seen = new Set<string>()
        for (const pl of snap.players) {
          if (pl.id === myNetId) {
            // Host says where our body really is: ride a car, mirror a
            // ragdoll/get-up, or reconcile our predicted on-foot pose.
            const nextCar = pl.car ?? null
            const nextRag = pl.rag ?? null
            if (selfWasCar && nextCar === null) selfSnap = true
            if (selfWasRag && nextRag === null) selfSnap = true
            selfWasCar = nextCar !== null
            selfWasRag = nextRag !== null
            selfCar = nextCar
            selfSeat = pl.seat ?? 0
            selfNetPose = { ...pl }
            selfRag = nextRag
            // The host says we are down: run OUR death screen (slow motion
            // included) — the host then respawns its copy of us on the same
            // beat (peerRespawnDelay). The latch stops a still-dead snapshot
            // from restarting the sequence after our own respawn.
            if (pl.dead) {
              if (!netDeadLatch) { netDeadLatch = true; startDeath() }
            } else netDeadLatch = false
            continue
          }
          seen.add(pl.id)
          let peer = peers.get(pl.id)
          if (!peer) {
            peer = addPeerChar(pl.id, pl.name)
            if (!firstSnapshot) {
              hud.banner('Player Joined', [{ text: pl.name || 'Player', accent: 'blue' }, ' dropped into Baghdad'])
            }
          }
          peer.char.name = pl.name
          peer.seated = pl.seated === true || pl.car !== undefined
          peer.car = pl.car
          peer.seat = pl.seat
          peer.netPose = pl
          peer.char.setNetworkPose(pl)
        }
        for (const id of [...peers.keys()]) {
          if (seen.has(id) || id === myNetId) continue
          const p = peers.get(id)
          removePeerChar(id)
          if (!firstSnapshot && p) {
            hud.banner('Player Left', [{ text: p.name, accent: 'amber' }, ' left the city'])
          }
        }
        firstSnapshot = false
        stall('snapshot apply (client)', _tSnap)
      },
    })
  }

  // --- Loop -------------------------------------------------------------
  // Simulation is DECOUPLED from rendering. rAF owns the drawing; the real
  // 60 Hz simulation (input, movement, host authority, snapshots) is pumped
  // both from rAF and from a plain timer, so an unfocused or occluded window
  // — where rAF is throttled or suspended — keeps simulating instead of
  // freezing while everybody else keeps moving.
  const SIM_STEP = 1 / 60
  let simAcc = 0
  let lastSimNow = performance.now()
  let raf = 0
  let disposed = false
  let snapTimer = 0
  let inputTimer = 0
  const clock = new THREE.Clock()
  const wish = new THREE.Vector3()
  const audDir = new THREE.Vector3()
  const blipBuf: HudPeerBlip[] = []
  const _peerPos = new THREE.Vector3()
  const _blastPos = new THREE.Vector3()

  const onResize = () => {
    const w = container.clientWidth, h = container.clientHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
    composer.setSize(w, h)
    // Keep the blurred pause backdrop populated when the window resizes.
    if (paused) renderFrame()
  }
  window.addEventListener('resize', onResize)

  // iOS Safari page-zoom gestures + long-press callouts must never
  // fight the game canvas/touch controls.
  const stopGesture = (e: Event) => e.preventDefault()
  for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) {
    window.addEventListener(ev, stopGesture as EventListener, { passive: false })
  }
  const stopContext = (e: Event) => e.preventDefault()
  container.addEventListener('contextmenu', stopContext)

  // Esc toggles the pause menu. While Pointer Lock is active some browsers
  // swallow Esc to release the lock — the lock-loss listener below opens
  // the pause menu in that case, so both paths are covered.
  const onKey = (e: KeyboardEvent) => {
    if (e.code !== 'Escape') return
    e.preventDefault()
    if (paused) {
      // Same keypress that released Pointer Lock: ignore the echo.
      if (performance.now() - pauseOpenedAt < 300) return
      closePause()
    } else {
      openPause()
    }
  }
  window.addEventListener('keydown', onKey)
  // Losing focus must NOT pause a multiplayer game: while the host's window
  // is in the background the host is still the authority for every player,
  // and a client that stops sending inputs goes out of sync with everyone
  // else. Only the solo game auto-pauses; online, focus loss just drops your
  // own input (window blur clears the held keys) and you fall behind.
  const autoPauseOnFocusLoss = options.mode === 'solo'
  const offLock = input.onLockChange((locked) => {
    if (!locked && !paused && !disposed && autoPauseOnFocusLoss) openPause()
  })
  const onVisibility = () => { if (document.hidden && autoPauseOnFocusLoss) openPause() }
  document.addEventListener('visibilitychange', onVisibility)

  /** One fixed simulation step: input → movement → authority → network. */
  function simulate(dt: number) {
    // Horn: held button → looping horn at the car we are driving.
    carAudio.horn(cars.isDriving ? cars.driving : null, input.state.hornHeld)
    // Camera drag drives the shoulder camera on foot and the chase camera in
    // a car — same gesture, whichever view is live (clients included).
    const inVehicleView = cars.inVehicle || (isClient && selfCar !== null)
    input.poll(dt, (dx, dy) => (inVehicleView ? carCam.applyDrag(dx, dy) : cam.applyDrag(dx, dy)))
    if (input.consumePause()) { openPause(); return }
    if (input.cameraZoom) {
      if (inVehicleView) carCam.applyZoom(input.cameraZoom)
      else cam.applyZoom(input.cameraZoom)
      input.cameraZoom = 0
    }
    const jump = input.consumeJump()
    if (jump) netJumpQueued = true
    // F2: toggle flight (still collides — gravity just stops).
    if (input.consumeFly()) {
      local.flying = !local.flying
      if (local.flying) local.velocity.y = Math.max(local.velocity.y, 0)
    }

    // R: toggle the ragdoll (test key) — first press throws the body down,
    // the next one stands it back up. Clients ask the host, which owns the
    // ragdoll and streams the skeleton to everyone.
    if (input.consumeRagdoll()) {
      const seated = cars.seated || (isClient && selfCar !== null)
      if (!seated) {
        if (isClient) {
          netRagdollQueued = true
          if (!selfRag && !local.netRagdoll && !local.ragdolling) local.toggleRagdoll()
        } else {
          local.toggleRagdoll()
        }
      }
    }

    // Interact (F / pad Y / touch ENTER): get in the nearest car, or get out.
    if (input.consumeInteract()) {
      if (isClient) {
        // Client: the host owns the seats — ask and wait for the snapshot.
        netInteractQueued = true
      } else {
        const did = cars.tryInteract(local)
        if (did === 'shove-fail') {
          hud.subtitle([{ text: 'It will not budge', accent: 'amber' }, ' — try again'])
        } else if (did === 'shove-ok') {
          hud.subtitle([{ text: 'Back on its wheels', accent: 'green' }])
        }
      }
    }
    const driveKeys = {
      moveX: input.state.moveX, moveZ: input.state.moveZ,
      handbrake: input.state.jumpHeld, run: input.state.run,
    }

    if (cars.entry.active) {
      // The choreography owns the character: no walking physics while the
      // door is opening / climbing in / seated (the rig is parented to the
      // car seat and posed by SeatPose).
      local.setCameraLook(carCam.yaw, carCam.pitch)
      cars.step(dt, local, driveKeys)
    } else if (isClient && selfCar !== null) {
      // Client riding in a host-driven car: sit in the seat and follow it.
      const car = cars.list[selfCar]
      if (car) {
        const anchor = car.seatAnchor(selfSeat)
        if (local.group.parent !== anchor) {
          anchor.add(local.group)
          local.group.position.set(0, 0, 0)
          local.group.rotation.set(0, 0, 0)
          local.clearSeatPose()
        }
        const sd = car.rig.def.seats[selfSeat]
        local.yaw = car.yaw // world facing while seated (gaze is relative to it)
        local.setCameraLook(carCam.yaw, carCam.pitch)
        local.animateSeat(dt, {
          blend: 1, tuck: 0, reach: 0, twist: 0, steer: car.steerAngle, lean: 0.06,
          driver: sd?.driver === true,
        }, car.rig.def)
      }
      cars.step(dt, local, driveKeys)
    } else {
      if (local.group.parent !== scene && isClient) {
        // We just got out (host said so): hand the rig back to the scene,
        // using the host's authoritative pose when we have it.
        const wp = new THREE.Vector3()
        local.group.getWorldPosition(wp)
        scene.add(local.group)
        local.clearSeatPose()
        if (selfNetPose) {
          local.group.position.set(selfNetPose.x, selfNetPose.y, selfNetPose.z)
          local.yaw = selfNetPose.yaw
        } else {
          local.group.position.set(wp.x, ground(wp.x, wp.z, wp.y), wp.z)
        }
        local.group.rotation.set(0, local.yaw, 0)
        local.velocity.set(0, 0, 0)
      }
      if (isClient && selfRag) {
        // Host says we are ragdolled / getting up: mirror the streamed rig.
        local.applyNetRig(selfRag)
      } else {
        if (isClient && local.netRagdoll) local.clearNetRagdoll()
        // Head tracks where the camera looks (clamped + smoothed in Character).
        local.setCameraLook(cam.yaw, cam.pitch)
        cam.moveToWorld(input.state.moveX, input.state.moveZ, wish)
        // Dead men do not walk: no input while the death screen plays.
        if (deathScreen.active) {
          wish.set(0, 0, 0)
          local.step(dt, wish, false, false, false, false)
        } else {
          local.step(dt, wish, input.state.run, jump, input.state.jumpHeld, input.state.descend)
        }
        // Keep the locally predicted body on the host's authoritative copy.
        if (isClient && selfNetPose) local.reconcileNetworkPose(selfNetPose, dt, selfSnap)
      }
      selfSnap = false
      cars.step(dt, local, driveKeys)
    }

    // Fatal damage starts the death sequence (slow motion → title → fade →
    // respawn → reveal). It runs on real time in tick().
    if (local.health.dead && !deathScreen.active) startDeath()

    // GPS: re-route as we move, clear on arrival.
    gps.update(dt, focus.x, focus.z)

    sessionTime += dt
    const rideCar = cars.driving ?? (isClient && selfCar !== null ? cars.list[selfCar] : null)
    kmh = rideCar ? Math.abs(rideCar.speed) * 3.6 : Math.hypot(local.velocity.x, local.velocity.z) * 3.6
    if (kmh > topKmh) topKmh = kmh
    updateFocus()
    distance += Math.hypot(focus.x - prevX, focus.z - prevZ)
    prevX = focus.x
    prevZ = focus.z

    if (isHost) {
      // Authoritative simulation of every remote player from their inputs.
      for (const [id, p] of peers) {
        // Which car + seat the host has them in (kept in sync with Cars).
        const s = cars.seatOf(id)
        p.car = s?.car; p.seat = s?.seat
        p.seated = !!s
        if (s) {
          // Riding: parent to the seat anchor and hold the seated pose.
          const anchor = s.carObj.seatAnchor(s.seat)
          if (p.char.group.parent !== anchor) {
            anchor.add(p.char.group)
            p.char.group.position.set(0, 0, 0)
            p.char.group.rotation.set(0, 0, 0)
            p.char.clearSeatPose()
          }
          const sd = s.carObj.rig.def.seats[s.seat]
          p.char.yaw = s.carObj.yaw
          p.char.animateSeat(dt, {
            blend: 1, tuck: 0, reach: 0, twist: 0, steer: s.carObj.steerAngle, lean: 0.06,
            driver: sd?.driver === true,
          }, s.carObj.rig.def)
          continue
        }
        cameraRelativeWish(p.input.moveX, p.input.moveZ, p.input.camYaw, wish)
        p.char.setCameraLook(p.input.camYaw, p.input.camPitch)
        // Mirror the client's F2 flight state (host owns the simulation).
        if (p.input.flying !== undefined && !p.char.ragdolling && !p.char.gettingUp) {
          if (p.char.flying !== p.input.flying) {
            p.char.flying = p.input.flying
            if (p.char.flying) p.char.velocity.y = Math.max(p.char.velocity.y, 0)
          }
        }
        p.char.step(dt, wish, p.input.run, p.input.jump, p.input.jumpHeld, p.input.descend === true)
        p.input.jump = false // edge-triggered: consume once
        // Host-owned death: hold the body down for the client's death screen,
        // then respawn its authoritative copy where the client respawns too.
        if (p.char.health.dead) {
          p.deadT = (p.deadT ?? 0) + dt
          if (p.deadT >= CONFIG.death.peerRespawnDelay) {
            p.char.spawn(map.spawn.x, map.spawn.z, map.spawn.yaw)
            p.deadT = 0
          }
        } else p.deadT = 0
      }
      // A moving car shoves remote players out of its way too.
      for (const p of peers.values()) if (!p.seated) cars.knockCharacter(p.char)
      snapTimer += dt
      if (snapTimer >= 1 / CONFIG.network.snapshotRate) {
        snapTimer = 0
        const mySeat = cars.seatOf('host')
        // While the host's own get-in / get-out choreography runs, clients
        // see the streamed rig beats (door reach, climb, key twist) instead
        // of snapping into the seat: only flag car/seat once actually seated.
        const entryBusy = cars.entry.active && cars.entry.phase !== 'ready'
        const hostSeated = !!mySeat && !entryBusy
        local.netScriptedRig = entryBusy
        mp?.broadcast({
          t: 'snap', tick: Date.now(),
          players: [
            {
              id: 'host', name: options.playerName, ...local.pose(),
              ...(hostSeated ? { car: mySeat!.car, seat: mySeat!.seat } : {}),
            },
            ...[...peers.entries()].map(([id, p]) => ({
              id, name: p.char.name, ...p.char.pose(),
              ...(p.car !== undefined ? { car: p.car, seat: p.seat } : {}),
            })),
          ],
          cars: cars.netState(),
        })
      }
    } else if (isClient && mp) {
      // A peer the host reports as seated rides in their car: parent the
      // puppet to the seat and drive it with the same seated pose we use
      // for ourselves (hands on the rim, turning with the wheel).
      for (const [peerId, p] of peers) {
        const car = p.car !== undefined ? cars.list[p.car] : null
        if (car) {
          const seat = p.seat ?? 0
          const anchor = car.seatAnchor(seat)
          if (p.char.group.parent !== anchor) {
            anchor.add(p.char.group)
            p.char.group.position.set(0, 0, 0)
            p.char.group.rotation.set(0, 0, 0)
            p.char.clearSeatPose()
          }
          const sd = car.rig.def.seats[seat]
          p.char.yaw = car.yaw
          p.char.animateSeat(dt, {
            blend: 1, tuck: 0, reach: 0, twist: 0, steer: car.steerAngle, lean: 0.06,
            driver: sd?.driver === true,
          }, car.rig.def)
        } else {
          if (p.char.group.parent !== scene) {
            scene.add(p.char.group)
            // Reparenting from a seat anchor keeps local coords (0,0,0):
            // jump to the host pose before interpolating, not from the origin.
            if (p.netPose) {
              p.char.group.position.set(p.netPose.x, p.netPose.y, p.netPose.z)
              p.char.yaw = p.netPose.yaw
              p.char.group.rotation.set(0, p.char.yaw, 0)
            }
          }
          p.char.updateRemote(dt)
        }
      }
      inputTimer += dt
      if (inputTimer >= 1 / CONFIG.network.inputRate) {
        inputTimer = 0
        mp.sendInput({
          seq: netSeq++, moveX: input.state.moveX, moveZ: input.state.moveZ,
          camYaw: cam.yaw, camPitch: cam.pitch,
          run: input.state.run, jump: netJumpQueued, jumpHeld: input.state.jumpHeld,
          drive: { throttle: -input.state.moveZ, steer: input.state.moveX, handbrake: input.state.jumpHeld },
          interact: netInteractQueued,
          ragdoll: netRagdollQueued,
          flying: local.flying,
          descend: input.state.descend,
        })
        netInteractQueued = false
        netJumpQueued = false
        netRagdollQueued = false
      }
    }
  }

  /**
   * Advance the simulation by whole fixed steps for the real time elapsed.
   * Called from rAF AND from a timer — whichever fires, the world keeps
   * ticking. Catch-up is bounded so a stalled tab can't spiral.
   */
  function pump() {
    const now = performance.now()
    // The pause menu no longer freezes the world: it runs on in slow motion
    // behind the menu (timeScale, set in tick), so there is always a live
    // picture behind it. Only a hidden solo tab stops the clock outright.
    if (disposed || (paused && autoPauseOnFocusLoss && document.hidden)) {
      lastSimNow = now
      simAcc = 0
      return
    }
    let elapsed = (now - lastSimNow) / 1000
    lastSimNow = now
    if (elapsed > 1) elapsed = 1
    // Slow motion (death screen, pause menu): advance the world by exactly the
    // scaled frame time, one small step per pump. Running the usual fixed
    // 1/60-sim-second steps here meant the world only updated ~7 times a
    // second at 0.12x — it crawled in visible jumps, which read as lag. Tiny
    // variable steps move it EVERY rendered frame, so the crawl is smooth.
    // Normal speed keeps the fixed 60 Hz steps (deterministic physics).
    if (timeScale < 0.999) {
      const slowDt = Math.min(elapsed, 0.05) * timeScale
      if (slowDt > 0) simulate(slowDt)
      simAcc = 0
      return
    }
    simAcc += elapsed
    // Up to a full second of catch-up: a hidden tab's timer is throttled to
    // ~1 Hz, and this way one wake-up still advances the whole second at
    // real speed instead of slipping into slow motion.
    let steps = 0
    const _tPump = Date.now()
    while (simAcc >= SIM_STEP && steps < 60) { simAcc -= SIM_STEP; simulate(SIM_STEP); steps++ }
    if (steps >= 60) simAcc = 0
    if (steps > 0) stall(`simulate x${steps}${elapsed > 0.25 ? ` (catch-up after a ${(elapsed * 1000).toFixed(0)} ms gap)` : ''}`, _tPump)
  }
  // Timer backup: rAF stops when the window is hidden or occluded, timers
  // keep running — this is what keeps a backgrounded host in sync.
  const simTimer = setInterval(pump, 6)

  function tick() {
    if (disposed) return
    raf = requestAnimationFrame(tick)
    const realDt = Math.min(clock.getDelta(), 0.05)
    const dt = realDt * timeScale
    pump()
    // --- death sequence (real time, so the pacing ignores the slow motion) --
    deathScreen.update(realDt)
    if (deathScreen.takeRespawnPulse()) respawn() // respawn while fully black
    // Slow motion: the death screen and the pause menu both slow the world.
    // Pause eases in/out so opening and closing the menu does not snap.
    // Solo only: online, the host owns the clock — slowing it would slow the
    // snapshots every client lives on.
    const wantPause = paused && autoPauseOnFocusLoss ? 1 : 0
    pauseSlow += (wantPause - pauseSlow) * (1 - Math.exp(-realDt * (wantPause > pauseSlow ? 14 : 8)))
    if (pauseSlow < 0.002) pauseSlow = 0
    const slowDeath = 1 + (CONFIG.death.slowmo - 1) * deathScreen.slowmo
    const slowPause = 1 + (CONFIG.pause.slowmo - 1) * pauseSlow
    timeScale = Math.min(slowDeath, slowPause)
    // Death camera: pull back onto the body and drift slowly round it.
    cam.deathPull = deathScreen.cameraPull
    if (deathScreen.cameraPull > 0.001) cam.yaw += CONFIG.death.cameraDrift * realDt

    const peerFocus: Array<{ x: number; z: number }> = []
    for (const p of peers.values()) {
      p.char.group.getWorldPosition(_peerPos)
      peerFocus.push({ x: _peerPos.x, z: _peerPos.z })
    }
    updateFocus()
    const _tWup = Date.now()
    world.update(focus.x, focus.z, peerFocus)
    stall('world.update (chunk streaming)', _tWup)

    // Camera: chase the car while aboard, the character on foot. The
    // hand-off carries the look direction across so the view never whips.
    const clientCar = isClient && selfCar !== null ? cars.list[selfCar] : null
    const car = cars.driving ?? clientCar
    const inCarView = (cars.inVehicle || clientCar !== null) && car !== null
    if (inCarView && !wasInCar) carCam.snap(car!)
    if (!inCarView && wasInCar) {
      cam.yaw = carCam.yaw
      cam.pitch = carCam.pitch
      snapCam = true
    }
    wasInCar = inCarView
    const _tCam = Date.now()
    if (inCarView) carCam.update(camera, car!, dt, colliders, cars.boxesOf(car))
    else cam.update(camera, local.position, dt, snapCam)
    stall('camera update', _tCam)
    // Client-only visual: when the on-foot boom collapses inside the avatar
    // (no room behind in a tight spot), hide OUR mesh so the lens never sits
    // inside it. Other players still see us normally; nothing is networked.
    local.group.visible = inCarView || !cam.characterHidden
    snapCam = false

    // Car audio follows the cars every render frame (smooth panning).
    carAudio.update(dt, cars)
    // Tyre marks: laid under sliding wheels, faded out after a few seconds.
    skidMarks.update(dt, cars)
    touch?.setDriving(cars.isDriving || (isClient && selfCar !== null))

    // Vehicle prompt: only when there is something to get into / out of.
    const candCar = cars.candidate ? cars.list[cars.candidate.car] : null
    const candSeat = cars.candidate ? candCar?.rig.def.seats[cars.candidate.seat] : null
    const aboard = cars.entry.driving || (isClient && selfCar !== null)
    const promptText = aboard ? 'Exit car'
      : (!cars.entry.active && candCar?.flipped) ? 'Push car upright'
      : (!cars.entry.active && candCar && candSeat)
        ? (candSeat.driver ? `Drive the ${candCar.type.label.toLowerCase()}` : 'Get in')
        : null
    hud.setPrompt(promptText ? (isTouch ? '' : 'F') : null, promptText ?? '')
    touch?.setAction(promptText
      ? (aboard ? 'EXIT' : candCar?.flipped ? 'LIFT' : 'ENTER') : null)
    // Ear = camera: footsteps are panned from wherever the view is looking.
    camera.getWorldDirection(audDir)
    sfx.setListener(
      camera.position.x, camera.position.y, camera.position.z,
      audDir.x, audDir.y, audDir.z,
      camera.up.x, camera.up.y, camera.up.z,
    )

    blipBuf.length = 0
    for (const [id, p] of peers) {
      p.char.group.getWorldPosition(_peerPos)
      blipBuf.push({ x: _peerPos.x, z: _peerPos.z, color: colorForId(id) })
    }
    hud.update(dt, {
      x: focus.x, z: focus.z,
      yaw: aboard ? carCam.yaw : local.yaw,
      camYaw: aboard ? carCam.yaw : cam.yaw,
      kmh,
      driving: cars.isDriving || (isClient && selfCar !== null),
      gear: car?.gear ?? cars.driveInfo.gear,
      rpm: car?.rpm ?? cars.driveInfo.rpm,
      hp: local.health.fraction,
      gps: { route: gps.route?.points ?? null, waypoint: gps.waypoint, remaining: gps.remaining },
      peers: blipBuf,
    })

    renderFrame()
  }
  tick()

  return {
    dispose() {
      if (disposed) return
      disposed = true
      cancelAnimationFrame(raf)
      clearInterval(simTimer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
      offLock()
      container.classList.remove('is-paused')
      for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) {
        window.removeEventListener(ev, stopGesture as EventListener)
      }
      container.removeEventListener('contextmenu', stopContext)
      pauseMenu?.dispose()
      pauseMenu = null
      input.dispose()
      touch?.dispose()
      deathScreen.dispose()
      hud.dispose()
      mp?.destroy()
      local.onFootstep = null
      carAudio.dispose()
      sfx.dispose()
      skidMarks.dispose()
      cars.dispose(scene)
      local.dispose(scene)
      peers.forEach((p) => p.char.dispose(scene))
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose() }
      })
      ssaoPass.dispose()
      composer.dispose()
      scene.environment = null
      env.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}

function isTouchDevice() {
  return window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window
}
