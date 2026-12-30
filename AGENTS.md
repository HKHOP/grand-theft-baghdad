# Grand Theft Baghdad — agent rules

Web-based 3D GTA-style game in Baghdad. Read this before touching code.

## Locked stack (do not swap without asking the user)

- **Three.js + TypeScript + Vite** · **PeerJS/WebRTC** multiplayer · player-hosted rooms.
- Google STUN is fine; TURN only via a free relay configured in `src/game/config.ts`.
- **No paid services, no cloud backends, no external asset packs.** No real secrets/credentials in the repo.
- **All assets are generated here** (code-built meshes, generated images the user provides or approves). Never hotlink stock assets.

## Architecture — modularity is the #1 rule

- Maximum **modularity / controllability / flexibility**: small single-responsibility files, clear seams, everything tunable from `src/game/config.ts` first. No monolith files, no dumping gameplay into the menu or renderer.
- Structure:
  - `src/menu/` — main menu ONLY. It must never import the game/Three.js into its entry chunk.
  - `src/game/` — the lazy chunk (`Game.ts` orchestrator, `input/`, `camera/`, `character/`, `world/`, `multiplayer/`). Loaded ONLY via dynamic `import()` on Play/Host/Join; fully disposed (renderer, GPU, listeners, network) on exit to menu.
  - `src/shared/session.ts` — the only types shared between menu and game.
- The menu/game split exists for performance: the menu paints instantly, 3D loads on demand. Preserve it in every change (check the build: separate menu vs `Game-*.js` chunks).
- Gameplay code must not depend on visuals: colliders/world queries are data (`BoxCollider{height}`), characters take them as input. Later PBR/texture passes swap materials/meshes only — rigs, colliders, controller, and netcode stay untouched.
- New features plug in as new modules (input device, camera mode, vehicle, prop set) behind the existing interfaces — extend `InputManager` state, protocol messages, etc., don't fork the core loop.

## Milestone order (user's plan)

1. Structure + baseplate + character movement first (done, now polishing).
2. Then city content, vehicles, PBR pass — in that spirit: **land feel/gameplay before visuals**. Plain materials until the PBR milestone.
3. User picks languages/frameworks/architecture choices when asked — present options, don't silently re-decide the stack.

## Character & movement rules (hard-won, don't regress)

- Rigidbody-feel controller: momentum velocity (fast ground steer, loose air control), gravity, jump. No teleporting: step-ups rise smoothly at speed-scaled rates; landings snap only from falls.
- **No single-pill collision.** Per-body-part sphere colliders (pelvis/chest/head = core: shoves body, kills into-wall velocity, feeds stagger; knees/feet/hands = limbs: nudge only, exempt inside tread footprints they're standing on).
- **No segment clipping either.** Joint-to-joint capsule segments (`bodyCollision.ts`) are tested against all colliders every frame after posing: core segments push the root out, limb segments bend away via a Jacobian-transpose joint solve. Top-surface contacts (standing/gripping) are exempt — only true interpenetration is corrected.
- **No pose snapping, ever.** Branch-switching poses directly caused visible leg snaps. Always blend: gait↔idle (slow settle ~0.5s on stop), ground↔air, and per-foot slope diffs (smooth + rate-capped). Sample ground under the **actual foot anchors**; lookahead sampling only for feet detected swinging by world velocity.
- Animation must react to the environment: slope tilt (per-foot + body), acceleration/turn lean, landing crouch scaled by impact, wall-hit stagger, air pose from vertical velocity, living idle (breathing, weight shift, head look with neck compensation).
- Mantle/ledge-grab: airborne + **holding** jump + facing a reachable top (≤ ~2.3 m above feet, near apex) → grab and pull up. Tall buildings (5 m+) stay unclimbable in one jump. Jump has both edge (`jump`) and held (`jumpHeld`) signals — held must travel over the network too.
- Slope affects walking: uphill slows (sampled ahead of body), downhill slight boost.
- Foothold caution: speed/balance scale with margin to the nearest edge of the surface you're on — both laterally (beams, narrow widths) and longitudinally (short tread depth on steep stairs) — arms out + lean to centre when margins are small; wide/deep surfaces let you breeze at full speed.

## Vehicle rules (cars)

- `src/game/vehicle/` — `CarModel` (GLB → rig with real pivots), `Car`
  (arcade physics), `CarEntry` (the get-in/get-out choreography), `Cars`
  (manager + prompt + host-authoritative sync), `CarCamera` (chase view).
  All tuning — including every rig anchor measured off the GLB — lives in
  `CONFIG.car`.
- Car-local axes: **+Z forward, +X LEFT, +Y up**, origin on the ground
  between the wheels. The GLB ships body/door/steering/wheels as flat
  siblings at the model origin, so `CarModel` re-pivots each articulated
  part (door at its front hinge, steering on its tilted axis, every wheel
  at its own tyre centre).
- **The seated driver is a scripted pose, not physics**: `CarEntry` parents
  the character rig to the car's `seat` anchor and `character/seatPose.ts`
  poses it (hands IK-solved onto the steering rim and the dash START
  button). Never drive the character with `step()` while seated.
- Rig naming: `armL` sits at local −X, `armR` at +X — with the body facing
  +Z that makes the rig's `armL` the driver's **right** hand. Hand/limb
  targets follow the physical side, not the label.
- Entering a car is a beat sequence: door → climb in → settle → door shut →
  hand to START → key twist (engine catches) → hand back on the rim →
  driving. Timings are `CONFIG.car.seq`.
- Wired through `protocol.ts` (`cars` in snapshots, `drive`/`interact` in
  client input). In a room the host owns the cars; clients replay the
  snapshot and cannot take a vehicle yet.

## Multiplayer rules

- **Host-authoritative star topology**: clients send inputs (30 Hz) to the host player; host simulates all remote avatars and broadcasts snapshots (20 Hz); clients predict themselves and interpolate remotes. New input/state fields go in `protocol.ts` and must be wired through `Multiplayer.ts` + `Game.ts` (host sim AND client send paths).
- If the host leaves, the room ends. No server, no migration, no bills.

## Platform rules (desktop AND mobile, always both)

- Every feature works with keyboard+mouse, touch, and gamepad. Touch controls are auto-shown on coarse pointers; camera drag works on canvas anywhere.
- iOS/iPad Safari is a first-class target:
  - No text selection/callouts anywhere (`user-select:none` globally; inputs exempt).
  - No page zoom: `touch-action` discipline, gesture-event prevention while playing, viewport locked.
  - **All inputs/selects ≥16px font** or iOS auto-zooms on focus.
  - Drawers/panels scroll (`touch-action: pan-y`); the game canvas/HUD never scrolls.
- Performance on phones matters: cap pixel ratio by quality setting, lazy-load everything heavy, dispose on exit.

## Standing rules

- **Always push to GitHub when a task is done** (commit + push to the tracked upstream `source` branch).
- **And always deploy at the end of every task** — `origin/main` is the GitHub Pages branch (built output only: `index.html`, `assets/`, `.nojekyll`, `LICENSE`). Build, then commit the `dist/` contents on top of `origin/main` as `Deploy: <what changed>` and push it. The source commit goes to `origin/source`; `git push` with no refspec does that mapping already (`branch.main.merge = refs/heads/source`), never `git push origin main`.
- **Never run headless Chromium/browser tests.** Verification is script harnesses only (node/esbuild scripts that import the real modules and assert numbers) plus `npm run build`.

## Verification (before saying "done")

- `npm run build` must pass; confirm the menu chunk stays separate/tiny.
- Gameplay/physics changes get headless scenario tests (compile the controller to CJS, step it, assert speeds/clearances/deltas) — measure, don't eyeball numbers you invented.
- Report honestly: state what was measured, what the worst-case values are, and anything you couldn't verify visually.
