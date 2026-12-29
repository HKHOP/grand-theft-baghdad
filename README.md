# Grand Theft Baghdad

Web-based 3D open-world prototype set in Baghdad. **Current milestone: the
skeleton** — a separate main menu, a plain baseplate, and character
movement (walk / run / jump / camera) landed on desktop, mobile touch,
and gamepad. Multiplayer is host-authoritative WebRTC.

## Stack (chosen)

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Safety for a growing modular codebase |
| Bundler/dev | Vite | Tiny menu entry + lazy-loaded game chunk |
| 3D | Three.js (WebGL) | Best perf/size on phones, full control |
| Multiplayer signalling | PeerJS free cloud | Only introduces peers, no server to run |
| Multiplayer transport | WebRTC P2P | Google STUN (+ free TURN slot in `src/game/config.ts`) |
| Authority | Player-hosted room | Host simulates everyone; host must stay in-game |

> Note: Google STUN is *not* a relay. STUN-only fails on some strict
> (symmetric) NATs. Add a free TURN server (Metered/OpenRelay style)
> to `ICE_SERVERS` in `src/game/config.ts` for full relay coverage.

## Structure

```
index.html                  menu shell only — zero 3D code at boot
src/
  menu/                     main menu (buttons, name, settings, help)
  shared/session.ts         types shared by menu ↔ game
  game/                     ★ lazy chunk — fetched only on Play/Host/Join
    Game.ts                 orchestrator: renderer, loop, spawning, HUD, net glue
    config.ts               ALL tuning + ICE servers in one place
    input/  InputManager    keyboard+mouse ⊕ touch ⊕ gamepad → one state
            TouchControls   mobile joystick + RUN/JUMP buttons
    camera/ ThirdPersonCamera  orbit camera (drag / wheel / right stick)
    character/ buildCharacter  code-built low-poly rigged humanoid
               Character       controller: accel/gravity/jump/collision + procedural anim
    world/  Baseplate       plain test ground, roads, placeholder block colliders
    multiplayer/ protocol   wire messages, room codes, peer colours
                 Multiplayer  PeerJS host/client (star topology via host)
```

**Menu/game split:** `src/menu/main.ts` does `await import('../game/Game')`
only when you press Play/Host/Join. Build output proves it: the entry
chunk is menu-only; Three.js + PeerJS live in the lazy game chunk.
Exit (← Menu / Esc) disposes renderer, GPU resources, listeners, and
the network session, returning to the menu.

## Multiplayer model

- **Host** creates a room code (e.g. `K7P2QX`). Share it; friends pick
  *Join Game* and enter it.
- Clients send camera-relative inputs at 30 Hz to the host; the host
  simulates their avatars and broadcasts snapshots at 20 Hz; clients
  interpolate remote players and locally predict themselves.
- If the host leaves, the room ends (no migration in v1).

## Controls

| | Move | Camera | Run | Jump |
|---|---|---|---|---|
| Desktop | WASD / arrows | drag mouse · wheel zoom | Shift | Space |
| Mobile | left joystick | drag screen | hold RUN | JUMP |
| Gamepad | left stick | right stick | RT | A |

| Extra | Key | What it does |
|---|---|---|
| Ragdoll test | R | Throws the body into the GTA-style active ragdoll |
| Enter / exit vehicle | F | Get in / out of the nearest car |
| Fly (debug) | F2 | Toggle free flight |

### Vehicles & seats (multiplayer)

Every model has up to four **seats** (`CarModelDef.seats`) and up to four
**doors** (`CarModelDef.doors`). Walk up to any door and press **F**: the
closest FREE seat to where you stand is taken (driver's door → driver,
passenger door → passenger, full front → back), the seat's door swings open,
you climb in, and — driver only — the hand goes to the START button.

In a room the **host owns the cars and the seating**: a seated player is
parented to their seat anchor, shows the seated pose to everyone, and the
host applies that player's driving input to the car. Snapshots carry per-car
`seats` (player ids) and `doors` (0..1) so clients see who rides where and
animate the doors. Clients press F to ask the host for a seat; the host seats
them and every client parents the puppet to the right seat anchor.

### Ragdoll

R (or a car hitting you at speed) knocks the body into a 15-joint
position-based ragdoll. It is an **active** ragdoll, not a limp corpse:
muscle tone keeps the torso braced and the limbs gathered, falling fast it
throws its hands toward the ground and tucks its head, it slides to a stop
on the ground, then pushes itself back up and blends into the walk pose.
Tuning lives in `CONFIG.ragdoll` (`src/game/character/ragdoll.ts`); the
headless check is `node scripts/test-ragdoll.mjs`.

## Run it

```bash
npm install
npm run dev      # menu at http://localhost:5173
npm run build    # type-check + production build
```

## Vehicles — GTA V handling model

Driving uses the actual GTA V `handling.meta` model (`src/game/vehicle/`):

- **`handling.ts`** — the CHandlingData fields in GTA's own units + the
  formulas (traction curve, torque curve, gear ratios 3.33 → 0.9, drag).
- **`vehicleTypes.ts`** — real stock GTA V handling profiles per class:
  `super` (Adder), `sports` (Sultan), `muscle` (Gauntlet/Charger),
  `sedan`, `compact`, `suv`, `offroad`, `pickup` (Sandking), `police`,
  `van`, `truck`. A model picks its class in `CONFIG.car.models`.
- **`surface.ts`** — surfaces (asphalt / concrete / dirt / sand / grass /
  water) with GTA `materials.dat`-style grip, rolling drag and top-speed
  multipliers, scaled by each car's `fTractionLossMult` (off-roaders lose
  far less on sand than a sports car).
- **`CarPhysics.ts`** — 4-wheel raycast suspension (spring, damper,
  anti-roll bars), per-tyre slip-angle/slip-ratio grip with a friction
  circle (real weight transfer), geared engine with shifts, brake bias,
  handbrake lock-ups, downforce, slope gravity and air control.
- **`Cars.ts`** — car-vs-car impulses (mass-weighted, off-centre rams spin
  the car), damage, and ramming a pedestrian launches them.

Tuning lives in `CONFIG.car.physics` (integration rate, gravity, unit
mapping, suspension/damping, tip/damage thresholds); all per-car numbers
come from the class profiles. Headless checks: `node scripts/test-vehicle.mjs`
(launch, gearing, braking, cornering g, drift, surfaces, collisions,
rollover) and `node scripts/test-car.mjs` (seating, entry, GLB rig, lamps).

## Roadmap (next milestones)

1. **Movement polish** — land/feel pass on the baseplate (accel curves, air control).
2. **First city block** — Baghdad street with plain buildings + collision data.
3. **PBR pass** — generated textures/materials swap into `buildCharacter` / `Baseplate` only; gameplay code untouched.
4. **Vehicles** — drive mode reusing the same input/host model.
5. **TURN relay** — add free TURN credentials for strict-NAT players.
