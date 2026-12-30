/**
 * GTA-V style death screen.
 *
 * What happens when you die, and in what order:
 *   · the world drops into slow motion — snapped in hard, eased back out
 *     only once the picture is black again
 *   · the picture drains its colour to black-and-white with a warm yellow
 *     wash, a vignette closes in from the corners and film grain creeps up
 *   · the camera pulls back and tilts down onto the body, drifting slowly
 *   · "Wasted" lands in the middle of the frame (blur → sharp, overshoot →
 *     settle) on its sound
 *   · the picture fades to black, the title stays for the fade
 *   · the respawn happens while the screen is fully black
 *   · the black lifts and the colour comes back
 *
 * Pure DOM/CSS around a small state machine, advanced by the session in REAL
 * seconds (the world's clock is scaled by `slowmo`, so the pacing of the
 * sequence never depends on the slow-motion factor).
 *
 *   slowmo → title (sound) → fade → black (respawn) → reveal → done
 */
import { CONFIG } from '../config'

export type DeathPhase = 'none' | 'slowmo' | 'title' | 'fade' | 'black' | 'reveal'

export class DeathScreen {
  private root: HTMLDivElement
  private phaseName: DeathPhase = 'none'
  /** Seconds inside the current phase. */
  private t = 0
  /** Seconds since the sequence started (drives the camera blend). */
  private elapsed = 0
  /** Seconds from the death to the fade to black (the sting's length). */
  private fadeAt: number = CONFIG.death.titleDelay + CONFIG.death.titleHold
  private titleCue = false
  private respawnPulse = false
  /** 0…1 slow-motion envelope (0 = real time). */
  private slow = 0
  /** 0…1 dramatic camera blend (0 = normal follow camera). */
  private cam = 0

  constructor(private readonly parent: HTMLElement) {
    const root = document.createElement('div')
    root.className = 'death'
    root.innerHTML = `
      <div class="death-tint" aria-hidden="true"></div>
      <div class="death-vignette" aria-hidden="true"></div>
      <div class="death-grain" aria-hidden="true"></div>
      <div class="death-black" aria-hidden="true"></div>
      <div class="death-title" role="status" aria-live="polite"><span>Wasted</span></div>`
    parent.appendChild(root)
    this.root = root
  }

  get phase(): DeathPhase { return this.phaseName }
  /** True while the sequence owns the screen. */
  get active(): boolean { return this.phaseName !== 'none' }
  /** 0…1 slow-motion amount — the session turns this into the world's clock. */
  get slowmo(): number { return this.slow }
  /** 0…1 death-camera blend (pull back + look down + slow drift). */
  get cameraPull(): number { return this.cam }
  /** Seconds since the sequence started. */
  get time(): number { return this.elapsed }

  /**
   * Start the sequence (ignored if one is already running). `clipSeconds` is
   * the length of the death sting that starts with the death: the fade to
   * black waits for it to finish (but never cuts the title short).
   */
  start(clipSeconds = 0) {
    if (this.active) return
    const D = CONFIG.death
    this.phaseName = 'slowmo'
    this.t = 0
    this.elapsed = 0
    this.titleCue = false
    this.respawnPulse = false
    // Audio blocked / still decoding: fall back to the configured hold.
    const soundEnd = clipSeconds > 0.2 ? clipSeconds : D.titleDelay + D.titleHold
    this.fadeAt = Math.max(D.titleDelay + D.minTitleHold, soundEnd)
    this.root.style.setProperty('--black', '0')
    this.root.classList.add('show')
    this.parent.classList.add('death-gray') // CSS transitions the desaturation in
  }

  /** True once, on the frame the title appears (play the sound now). */
  takeTitleCue(): boolean {
    const c = this.titleCue
    this.titleCue = false
    return c
  }

  /** True once, on the frame the screen is fully black (respawn now). */
  takeRespawnPulse(): boolean {
    const p = this.respawnPulse
    this.respawnPulse = false
    return p
  }

  /** Advance by real seconds. */
  update(dt: number) {
    if (!this.active) return
    const D = CONFIG.death
    this.t += dt
    this.elapsed += dt
    switch (this.phaseName) {
      case 'slowmo':
        if (this.t >= D.titleDelay) {
          this.phaseName = 'title'
          this.t = 0
          this.titleCue = true
          this.root.classList.add('titled')
        }
        break
      case 'title':
        // The fade waits for the sting to end, measured from the death.
        if (this.elapsed >= this.fadeAt) { this.phaseName = 'fade'; this.t = 0 }
        break
      case 'fade': {
        const u = Math.min(1, this.t / D.fadeTime)
        this.root.style.setProperty('--black', u.toFixed(3))
        if (u >= 1) {
          this.phaseName = 'black'
          this.t = 0
          this.respawnPulse = true
          // Black screen: the title goes with it (it does not come back on the
          // reveal — the game is back by then).
          this.root.classList.remove('titled')
        }
        break
      }
      case 'black':
        if (this.t >= D.blackTime) { this.phaseName = 'reveal'; this.t = 0 }
        break
      case 'reveal': {
        const u = Math.max(0, 1 - this.t / D.revealTime)
        this.root.style.setProperty('--black', u.toFixed(3))
        if (u <= 0) this.finish()
        break
      }
    }
    // The sequence just ended (finish() zeroes the envelopes itself) — do
    // not let the block below ramp them back up.
    if (!this.active) return
    // Envelopes. Slow motion slams in (hard cut, like GTA) and eases out;
    // the camera blend rises over the slow-motion beat and relaxes at the end.
    const wantSlow = this.phaseName === 'reveal' ? 0 : 1
    const kSlow = 1 - Math.exp(-dt * (wantSlow > this.slow ? 16 : 2.6))
    this.slow += (wantSlow - this.slow) * kSlow
    if (this.slow < 0.002) this.slow = 0
    const wantCam = this.phaseName === 'slowmo' || this.phaseName === 'title' || this.phaseName === 'fade' ? 1 : 0
    const kCam = 1 - Math.exp(-dt * (wantCam > this.cam ? 1.6 : 3.2))
    this.cam += (wantCam - this.cam) * kCam
    if (this.cam < 0.002) this.cam = 0
    // Vignette + grain + wash ride the sequence: they open with the colour
    // drain and close completely under the black.
    this.root.style.setProperty('--fx', this.cam.toFixed(3))
  }

  private finish() {
    this.phaseName = 'none'
    this.t = 0
    this.elapsed = 0
    this.slow = 0
    this.cam = 0
    this.root.classList.remove('show', 'titled')
    this.root.style.removeProperty('--black')
    this.root.style.removeProperty('--fx')
    this.parent.classList.remove('death-gray')
  }

  dispose() {
    this.parent.classList.remove('death-gray')
    this.root.remove()
  }
}
