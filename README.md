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

## Run it

```bash
npm install
npm run dev      # menu at http://localhost:5173
npm run build    # type-check + production build
```

## Roadmap (next milestones)

1. **Movement polish** — land/feel pass on the baseplate (accel curves, air control).
2. **First city block** — Baghdad street with plain buildings + collision data.
3. **PBR pass** — generated textures/materials swap into `buildCharacter` / `Baseplate` only; gameplay code untouched.
4. **Vehicles** — drive mode reusing the same input/host model.
5. **TURN relay** — add free TURN credentials for strict-NAT players.
