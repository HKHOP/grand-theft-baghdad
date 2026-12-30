/**
 * Character health: a plain number with two impact-driven damage sources and
 * a short immunity window, so a car grinding you or a tumbling ragdoll cannot
 * eat the bar in one frame.
 *
 * Damage is a linear ramp on the IMPACT SPEED (not the height or the force):
 *   fall — the downward speed at touchdown (walk landing, or the ragdoll's
 *          first ground contact). Below `fallSafeSpeed` a landing is free;
 *          at `fallLethalSpeed` it is fatal.
 *   car  — the car's speed at the hit.
 * Everything is tuned in CONFIG.health, so both curves stay readable numbers.
 */
import { CONFIG } from '../config'

export type DamageCause = 'fall' | 'car' | 'crash'

/** Linear ramp: 0 below `safe`, `max` at or above `lethal`. */
function ramp(speed: number, safe: number, lethal: number, max: number): number {
  if (!(speed > safe)) return 0
  const t = Math.min(1, (speed - safe) / Math.max(0.01, lethal - safe))
  return max * t
}

/** HP lost by landing at `impactSpeed` m/s (downward). */
export function fallDamageFor(impactSpeed: number): number {
  const H = CONFIG.health
  return ramp(impactSpeed, H.fallSafeSpeed, H.fallLethalSpeed, H.max)
}

/** HP lost by being hit by a car travelling `impactSpeed` m/s. */
export function carDamageFor(impactSpeed: number): number {
  const H = CONFIG.health
  return ramp(impactSpeed, H.carSafeSpeed, H.carLethalSpeed, H.max)
}

/** HP lost by crashing the car you are driving at `impactSpeed` m/s. */
export function crashDamageFor(impactSpeed: number): number {
  const H = CONFIG.health
  return ramp(impactSpeed, H.crashSafeSpeed, H.crashLethalSpeed, H.max)
}

export class Health {
  readonly max = CONFIG.health.max
  hp = CONFIG.health.max
  /** Seconds of immunity left after the last hit. */
  private invuln = 0
  /** The last hit landed (cause, hp removed, impact speed) — HUD + tests. */
  lastHit: { cause: DamageCause; amount: number; speed: number } = { cause: 'fall', amount: 0, speed: 0 }

  /** 1 = full, 0 = dead. */
  get fraction(): number {
    return Math.max(0, Math.min(1, this.hp / this.max))
  }

  get dead(): boolean {
    return this.hp <= 0
  }

  /** Decay the immunity window (called once per simulation step). */
  tick(dt: number) {
    if (this.invuln > 0) this.invuln = Math.max(0, this.invuln - dt)
  }

  /** Apply an amount of damage; returns the HP actually removed. */
  hurt(cause: DamageCause, speed: number, amount: number): number {
    if (this.dead || amount <= 0 || this.invuln > 0) return 0
    const dealt = Math.min(this.hp, amount)
    this.hp -= dealt
    this.invuln = CONFIG.health.invulnTime
    this.lastHit = { cause, amount: dealt, speed }
    return dealt
  }

  /** A landing at `impactSpeed` m/s downward. */
  damageFall(impactSpeed: number): number {
    return this.hurt('fall', impactSpeed, fallDamageFor(impactSpeed))
  }

  /** A car hit at `impactSpeed` m/s. */
  damageCar(impactSpeed: number): number {
    return this.hurt('car', impactSpeed, carDamageFor(impactSpeed))
  }

  /** Crashing the car you are driving at `impactSpeed` m/s. */
  damageCrash(impactSpeed: number): number {
    return this.hurt('crash', impactSpeed, crashDamageFor(impactSpeed))
  }

  /**
   * Instant death, no ramp and no immunity check — what a car explosion at
   * point-blank range does (CONFIG.car.explosion.radius).
   */
  kill(): number {
    const dealt = this.hp
    this.hp = 0
    this.invuln = 0
    this.lastHit = { cause: 'crash', amount: dealt, speed: 0 }
    return dealt
  }

  reset() {
    this.hp = this.max
    this.invuln = 0
    this.lastHit = { cause: 'fall', amount: 0, speed: 0 }
  }
}
