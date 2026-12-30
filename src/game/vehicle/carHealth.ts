/**
 * Car health: progressive crash damage.
 *
 * A hit is judged by the CRASH SPEED (km/h along the contact normal) and it
 * always deforms the body; what it does beyond that is progressive:
 *
 *   < 30 km/h   a dent. Nothing else — you can keep driving, it just looks bad.
 *   30–60       a bigger dent and a little structural damage.
 *   60–100      heavy: big deform, structural damage, a chance of engine
 *               trouble, smoke, and a small chance to catch fire / explode.
 *   > 100       severe: huge deform, instant engine failure, high chance of
 *               fire and a real chance of exploding on the spot.
 *
 * The accumulated damage decides the persistent state (smoke → misfire →
 * burning → exploded), and a burning car explodes after its fuse runs out.
 * Power is only trimmed a little (CONFIG.car.health.powerX) — a beaten car
 * should feel hurt, not undrivable.
 *
 * Pure logic + a seeded RNG hook so it can be tested headlessly.
 */
import { CONFIG } from '../config'

export type CarStage = 'ok' | 'smoking' | 'misfiring' | 'burning' | 'exploded'

export interface CrashOutcome {
  /** The crash speed this was judged on (km/h). */
  speedKmh: number
  /** How much of the hit landed in the "heavy" / "severe" band. */
  band: 'light' | 'medium' | 'heavy' | 'severe'
  /** Structural damage added by this hit (0..1 scale). */
  added: number
  /** Resulting accumulated damage. */
  damage: number
  /** Resulting stage. */
  stage: CarStage
  /** Engine just failed on this hit. */
  engineFailed: boolean
  /** Caught fire on this hit. */
  caughtFire: boolean
  /** Blew up on this hit. */
  exploded: boolean
}

const C = () => CONFIG.car.health

export class CarHealth {
  /** 0..1 accumulated structural damage. */
  damage = 0
  stage: CarStage = 'ok'
  /** Engine is dead (no drive force; it may still roll). */
  engineFailed = false
  /** Seconds until a burning car blows (only while `burning`). */
  fuse = -1

  get burning(): boolean { return this.stage === 'burning' }
  /** True once the car has blown up. */
  exploded = false
  /** The engine counts as running only while it has not failed. */
  get canRun(): boolean { return !this.engineFailed && !this.exploded }

  reset() {
    this.damage = 0
    this.stage = 'ok'
    this.engineFailed = false
    this.fuse = -1
  }

  /**
   * Client: adopt the host's damage state (the host owns every crash, so the
   * stage, the engine flag and the wreck are not ours to decide).
   */
  applyNet(damage: number, stage: CarStage, engineFailed: boolean, exploded: boolean) {
    this.damage = damage
    this.stage = stage
    this.engineFailed = engineFailed
    this.exploded = exploded || stage === 'exploded'
    if (this.exploded) this.stage = 'exploded'
  }

  /**
   * Register a crash at `speedKmh`. `rng` is a 0..1 roll (tests pass a fixed
   * one). Mutates the state and reports what happened.
   */
  crash(speedKmh: number, rng: () => number = Math.random): CrashOutcome {
    const H = C()
    const before = this.damage
    let band: CrashOutcome['band'] = 'light'
    let added = H.lightDamage
    if (speedKmh >= H.severeKmh) { band = 'severe'; added = H.severeDamage }
    else if (speedKmh >= H.heavyKmh) { band = 'heavy'; added = H.heavyDamage }
    else if (speedKmh >= H.mediumKmh) { band = 'medium'; added = H.mediumDamage }

    // Bigger hits land harder; small ones barely move the needle.
    this.damage = Math.min(1, this.damage + added)
    const out: CrashOutcome = {
      speedKmh, band, added, damage: this.damage, stage: this.stage,
      engineFailed: false, caughtFire: false, exploded: false,
    }

    // --- engine failure ----------------------------------------------------
    if (!this.engineFailed) {
      const chance = band === 'severe' ? H.severeEngineFail
        : band === 'heavy' ? H.heavyEngineFail * (0.5 + this.damage) : 0
      if (rng() < chance) {
        this.engineFailed = true
        out.engineFailed = true
      }
    }

    // --- fire / explosion --------------------------------------------------
    if (!this.exploded) {
      const explodeChance = band === 'severe' ? H.severeExplode
        : band === 'heavy' ? H.heavyExplode : 0
      const fireChance = band === 'severe' ? H.severeFire
        : band === 'heavy' ? H.heavyFire : 0
      if (rng() < explodeChance || this.damage >= H.explodeAt) {
        this.blowUp(out)
      } else if (rng() < fireChance || this.damage >= H.fireAt) {
        if (!this.burning) {
          this.stage = 'burning'
          this.fuse = H.fuseSeconds
          out.caughtFire = true
        }
      }
    }

    // The damage ladder only moves a car that is not already on fire — a
    // burning wreck must not be knocked back to "misfiring" by its own
    // accumulated damage.
    if (!this.exploded && this.stage !== 'burning') {
      if (this.damage >= H.misfireAt) {
        this.stage = 'misfiring'
        this.engineFailed = this.engineFailed || this.damage >= H.engineFailAt
      } else if (this.damage >= H.smokeAt) {
        if (this.stage === 'ok') this.stage = 'smoking'
      }
    }
    out.stage = this.stage
    out.damage = this.damage
    void before
    return out
  }

  /**
   * Light the car on fire with a given fuse (a blast nearby, not a hit).
   * Returns false when it is already burning or gone.
   */
  ignite(fuseSeconds: number): boolean {
    if (this.exploded || this.burning) return false
    this.stage = 'burning'
    this.fuse = Math.max(0.2, fuseSeconds)
    return true
  }

  private blowUp(out: CrashOutcome) {
    this.exploded = true
    this.stage = 'exploded'
    this.engineFailed = true
    this.fuse = -1
    out.exploded = true
    out.caughtFire = true
  }

  /** Advance the burn fuse; returns true on the frame the car blows up. */
  tick(dt: number): boolean {
    if (this.exploded || this.fuse < 0) return false
    this.fuse -= dt
    if (this.fuse <= 0) {
      this.exploded = true
      this.stage = 'exploded'
      this.engineFailed = true
      this.fuse = -1
      return true
    }
    return false
  }

  /** Engine power multiplier (1 = healthy) — damage only trims it slightly. */
  get power(): number {
    if (this.exploded) return 0
    const H = C()
    let p = 1
    if (this.damage >= H.misfireAt) p *= H.misfirePower
    else if (this.damage >= H.smokeAt) p *= H.smokePower
    if (this.engineFailed) p *= H.failedPower
    return Math.max(0.2, p)
  }

  /** 0..1 smoke density for the effects layer. */
  get smokeLevel(): number {
    if (this.exploded) return 0.55
    if (this.burning) return 1
    if (this.stage === 'misfiring') return 0.65
    if (this.stage === 'smoking') return 0.35
    return 0
  }

  /** 0..1 fire intensity for the effects layer. */
  get fireLevel(): number {
    if (this.burning) return 1
    return 0
  }
}
