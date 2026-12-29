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
import { loadRoadNetwork } from './world/RoadNetwork'
import { loadPlaceIndex } from './world/PlaceIndex'
import { Character } from './character/Character'
import { Multiplayer } from './multiplayer/Multiplayer'
import { colorForId, makeRoomCode, type RemoteInput } from './multiplayer/protocol'
import { Hud, type HudPeerBlip } from './hud/Hud'
import { createSfx } from './audio/Sfx'
import { PauseMenu, type PauseFrame } from './hud/PauseMenu'
import { zoneNameAt } from './world/zones'
import type { GameHandle, GameSessionOptions, Quality } from '../shared/session'

interface Callbacks {
  onExit: () => void
  onError: (msg: string) => void
}

interface PeerState {
  char: Character
  name: string
  input: RemoteInput
}

/**
 * The whole 3D game. Loaded lazily by the menu (dynamic import), so
 * none of this — Three.js included — exists until the player chooses
 * Play / Host / Join. dispose() tears everything down (RAF, listeners,
 * GPU resources, HUD, network) so returning to the menu frees the frame.
 */
/** Fetch + parse the OSM road network before the world is built. */
export async function preloadWorld(): Promise<void> {
  await Promise.all([loadRoadNetwork(), loadPlaceIndex()])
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
    if (quality === 'high') composer.render()
    else renderer.render(scene, camera)
  }
  const world = buildWorld(scene, { shadows: quality !== 'performance', quality })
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
    hud.banner('Solo Patrol', 'Baghdad — free roam')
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
  const local = new Character(options.playerName, 0x2e7d6b, colliders, ground, water)
  local.spawn(map.spawn.x, map.spawn.z, map.spawn.yaw)
  scene.add(local.group)

  // --- Audio: city ambience bed + spatial footsteps ---------------------
  // The context can only start from a user gesture, and entering the game
  // *is* the gesture (Play / Host / Join click).
  const sfx = createSfx()
  sfx.start()
  local.onFootstep = (speed) =>
    sfx.footstep(world.surfaceAt(local.position.x, local.position.z), speed,
      local.position.x, local.position.y, local.position.z)

  const peers = new Map<string, PeerState>() // host: simulated here · client: remote puppets
  let spawnIndex = 0
  const nextSpawn = () => {
    spawnIndex++
    const a = spawnIndex * 2.4
    return { x: map.spawn.x + Math.sin(a) * 2.2, z: map.spawn.z + Math.cos(a) * 2.2 }
  }
  const addPeerChar = (id: string, name: string) => {
    const char = new Character(name || 'Player', colorForId(id), colliders, ground, water)
    const s = nextSpawn()
    char.spawn(s.x, s.z, map.spawn.yaw)
    scene.add(char.group)
    // Other players' steps are spatial too: you hear where they are.
    char.onFootstep = (speed) =>
      sfx.footstep(world.surfaceAt(char.position.x, char.position.z), speed,
        char.position.x, char.position.y, char.position.z)
    peers.set(id, {
      char, name: name || 'Player',
      input: { moveX: 0, moveZ: 0, camYaw: map.spawn.yaw, camPitch: CONFIG.camera.pitch, run: false, jump: false, jumpHeld: false },
    })
    updatePlayersHud()
    return peers.get(id)!
  }
  const removePeerChar = (id: string) => {
    const p = peers.get(id)
    if (!p) return
    p.char.dispose(scene)
    peers.delete(id)
    updatePlayersHud()
  }
  let pauseMenu: PauseMenu | null = null
  const updatePlayersHud = () => {
    hud.setPlayerCount(1 + peers.size)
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
  let pauseOpenedAt = 0

  const respawn = () => {
    local.spawn(map.spawn.x, map.spawn.z, map.spawn.yaw)
    cam.reset()
    snapCam = true
    prevX = local.position.x
    prevZ = local.position.z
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
    const peerList = [...peers.entries()].map(([id, p]) => ({
      name: p.name,
      x: p.char.position.x,
      z: p.char.position.z,
      color: colorForId(id),
    }))
    return {
      x: local.position.x,
      z: local.position.z,
      yaw: local.yaw,
      zone: zoneNameAt(local.position.x, local.position.z),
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
  })

  // --- Multiplayer ------------------------------------------------------
  let mp: Multiplayer | null = null
  let myNetId: string | null = null
  let netSeq = 0
  let netJumpQueued = false
  let firstSnapshot = true

  if (options.mode !== 'solo') {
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
        if (p) p.input = inp
      },
      onPeerLeft: (peerId) => {
        const p = peers.get(peerId)
        removePeerChar(peerId)
        if (p) hud.banner('Player Left', [{ text: p.name, accent: 'amber' }, ' left the city'])
      },
      // Client side
      onSnapshot: (snap) => {
        const seen = new Set<string>()
        for (const pl of snap.players) {
          if (pl.id === myNetId) continue // we predict ourselves locally
          seen.add(pl.id)
          let peer = peers.get(pl.id)
          if (!peer) {
            peer = addPeerChar(pl.id, pl.name)
            if (!firstSnapshot) {
              hud.banner('Player Joined', [{ text: pl.name || 'Player', accent: 'blue' }, ' dropped into Baghdad'])
            }
          }
          peer.char.name = pl.name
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
    input.poll(dt, (dx, dy) => cam.applyDrag(dx, dy))
    if (input.consumePause()) { openPause(); return }
    if (input.cameraZoom) { cam.applyZoom(input.cameraZoom); input.cameraZoom = 0 }
    const jump = input.consumeJump()
    if (jump) netJumpQueued = true
    // F2: toggle flight (still collides — gravity just stops).
    if (input.consumeFly()) {
      local.flying = !local.flying
      if (local.flying) local.velocity.y = Math.max(local.velocity.y, 0)
    }

    // Head tracks where the camera looks (clamped + smoothed in Character).
    local.setCameraLook(cam.yaw, cam.pitch)

    cam.moveToWorld(input.state.moveX, input.state.moveZ, wish)
    local.step(dt, wish, input.state.run, jump, input.state.jumpHeld, input.state.descend)

    sessionTime += dt
    kmh = Math.hypot(local.velocity.x, local.velocity.z) * 3.6
    if (kmh > topKmh) topKmh = kmh
    distance += Math.hypot(local.position.x - prevX, local.position.z - prevZ)
    prevX = local.position.x
    prevZ = local.position.z

    if (isHost) {
      // Authoritative simulation of every remote player from their inputs.
      for (const p of peers.values()) {
        cameraRelativeWish(p.input.moveX, p.input.moveZ, p.input.camYaw, wish)
        p.char.setCameraLook(p.input.camYaw, p.input.camPitch)
        p.char.step(dt, wish, p.input.run, p.input.jump, p.input.jumpHeld)
        p.input.jump = false // edge-triggered: consume once
      }
      snapTimer += dt
      if (snapTimer >= 1 / CONFIG.network.snapshotRate) {
        snapTimer = 0
        mp?.broadcast({
          t: 'snap', tick: Date.now(),
          players: [
            { id: 'host', name: options.playerName, ...local.pose() },
            ...[...peers.entries()].map(([id, p]) => ({ id, name: p.char.name, ...p.char.pose() })),
          ],
        })
      }
    } else if (isClient && mp) {
      for (const p of peers.values()) p.char.updateRemote(dt)
      inputTimer += dt
      if (inputTimer >= 1 / CONFIG.network.inputRate) {
        inputTimer = 0
        mp.sendInput({
          seq: netSeq++, moveX: input.state.moveX, moveZ: input.state.moveZ,
          camYaw: cam.yaw, camPitch: cam.pitch,
          run: input.state.run, jump: netJumpQueued, jumpHeld: input.state.jumpHeld,
        })
        netJumpQueued = false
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
    if (disposed || (paused && autoPauseOnFocusLoss)) { lastSimNow = now; simAcc = 0; return }
    let elapsed = (now - lastSimNow) / 1000
    lastSimNow = now
    if (elapsed > 1) elapsed = 1
    simAcc += elapsed
    // Up to a full second of catch-up: a hidden tab's timer is throttled to
    // ~1 Hz, and this way one wake-up still advances the whole second at
    // real speed instead of slipping into slow motion.
    let steps = 0
    while (simAcc >= SIM_STEP && steps < 60) { simAcc -= SIM_STEP; simulate(SIM_STEP); steps++ }
    if (steps >= 60) simAcc = 0
  }
  // Timer backup: rAF stops when the window is hidden or occluded, timers
  // keep running — this is what keeps a backgrounded host in sync.
  const simTimer = setInterval(pump, 6)

  function tick() {
    if (disposed) return
    raf = requestAnimationFrame(tick)
    const dt = Math.min(clock.getDelta(), 0.05)
    pump()
    // Solo pause freezes the frame too (the blurred pause backdrop shows the
    // last frame). Online the world keeps running behind the pause overlay.
    if (paused && autoPauseOnFocusLoss) return

    const peerFocus: Array<{ x: number; z: number }> = []
    for (const p of peers.values()) peerFocus.push({ x: p.char.position.x, z: p.char.position.z })
    world.update(local.position.x, local.position.z, peerFocus)
    cam.update(camera, local.position, dt, snapCam)
    snapCam = false
    // Ear = camera: footsteps are panned from wherever the view is looking.
    camera.getWorldDirection(audDir)
    sfx.setListener(
      camera.position.x, camera.position.y, camera.position.z,
      audDir.x, audDir.y, audDir.z,
      camera.up.x, camera.up.y, camera.up.z,
    )

    blipBuf.length = 0
    for (const [id, p] of peers) {
      blipBuf.push({ x: p.char.position.x, z: p.char.position.z, color: colorForId(id) })
    }
    hud.update(dt, {
      x: local.position.x, z: local.position.z,
      yaw: local.yaw, camYaw: cam.yaw,
      kmh,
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
      hud.dispose()
      mp?.destroy()
      local.onFootstep = null
      sfx.dispose()
      local.dispose(scene)
      peers.forEach((p) => p.char.dispose(scene))
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose() }
      })
      ssaoPass.dispose()
      composer.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}

function isTouchDevice() {
  return window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window
}
