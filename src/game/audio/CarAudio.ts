import { CAR_SOUNDS, CAR_SOUND_URLS, type CarSound } from './carSounds'
import type { Sfx, SpatialVoice } from './Sfx'
import type { Car } from '../vehicle/Car'
import type { Cars } from '../vehicle/Cars'

/**
 * Car audio: an engine idle loop that follows every running car in 3D, plus
 * one-shots for the beats of getting in and driving.
 *
 * Everything is spatial (HRTF panner at the car), so a car idling down the
 * street is heard from where it is — never in the middle of your head.
 *
 *   engine idle   loop, panned at the car, pitch/level track rpm
 *   ignition      random take out of the start bank, the moment the key
 *                 turns 60 % (CarEntry.onEngineStart)
 *   doors         soft close when a door swings open (two takes, random),
 *                 the slam when it lands
 *   horn          held (H / pad X / touch HORN) → repeats every 0.5 s
 *   glass         a hard impact (lastHit) breaks a window
 *   tyres         a looping screech that follows how hard the car is sliding,
 *                 tarmac vs loose ground
 */

/** Engine loop tuning. The idle recording is a steady ~800 rpm bed. */
const ENGINE_BASE_RATE = 0.78 // playback rate at idle
const ENGINE_RPM_RATE = 1.15 // extra rate at the limiter
const ENGINE_BASE_GAIN = 0.62 // idle level (× the bank's make-up gain)
const ENGINE_RPM_GAIN = 0.55 // extra level with revs
const ENGINE_REF = 5 // full volume within 5 m of the car
const ENGINE_MAX = 130 // heard across the block
const ENGINE_ROLLOFF = 0.9

/** Horn: the sample is 0.56 s, retriggered while the button is held. */
const HORN_PERIOD = 0.5

/** A hit harder than this (m/s of closing speed) breaks glass. */
const GLASS_IMPACT = 5.5
const GLASS_COOLDOWN = 1.5

interface EngineVoice {
  handle: SpatialVoice
  sounded: boolean
}

/** Tyre screech loop: follows the car, swaps sound with the surface. */
interface SkidVoice {
  handle: SpatialVoice
  road: boolean
}

/** Skid thresholds (0..1 slide) with hysteresis so it never chatters. */
const SKID_ON = 0.22
const SKID_OFF = 0.1
const SKID_REF = 6
const SKID_MAX = 95
const SKID_ROLLOFF = 1.0

export class CarAudio {
  private voices = new Map<Car, EngineVoice>()
  private skids = new Map<Car, SkidVoice>()
  private glassAt = new Map<Car, number>()
  private hornVoice: { handle: SpatialVoice; car: Car; at: number } | null = null
  private clock = 0

  constructor(private sfx: Sfx) {
    sfx.preload(CAR_SOUND_URLS)
  }

  /** Wire the entry-choreography beats. Call once the Cars manager exists. */
  attach(cars: Cars) {
    const entry = cars.entry
    entry.onEngineStart = (car) => this.ignition(car)
    entry.onDoor = (car, seat, phase) => {
      const p = this.doorPoint(car, seat)
      if (phase === 'open') {
        // Two close takes — pick one at random, like the ignition bank.
        const bank = CAR_SOUNDS.doorClose
        this.one(bank[(Math.random() * bank.length) | 0], p.x, p.y, p.z, 2.5, 45)
      } else {
        this.one(CAR_SOUNDS.doorSlam, p.x, p.y, p.z, 2.5, 45)
      }
    }
  }

  /** Per-frame: keep every running engine voiced and watch for impacts. */
  update(dt: number, cars: Cars) {
    this.clock += dt
    const seen = new Set<Car>()
    for (const car of cars.list) {
      seen.add(car)
      const rpm = Math.max(0, Math.min(1, car.rpm))
      const wantGain = car.engineOn
        ? CAR_SOUNDS.engineIdle.gain * (ENGINE_BASE_GAIN + ENGINE_RPM_GAIN * rpm)
        : 0
      const wantRate = ENGINE_BASE_RATE + ENGINE_RPM_RATE * rpm
      let v = this.voices.get(car)
      if (car.engineOn) {
        if (!v) {
          const h = this.sfx.loopAt(CAR_SOUNDS.engineIdle.url, car.x, car.y + 0.7, car.z, {
            gain: wantGain, rate: wantRate,
            ref: ENGINE_REF, max: ENGINE_MAX, rolloff: ENGINE_ROLLOFF,
          }, 0.35)
          if (h) {
            v = { handle: h, sounded: true }
            this.voices.set(car, v)
          }
        } else {
          v.handle.set(car.x, car.y + 0.7, car.z, wantRate, wantGain)
        }
      } else if (v) {
        v.handle.stop(0.45)
        this.voices.delete(car)
      }

      // --- tyre screech -------------------------------------------------
      // A loop that follows the car while it is sliding, fading with how
      // hard it slides and swapping to the loose-surface recording off-road.
      const skid = Math.max(0, Math.min(1, car.skid))
      const loose = car.surface === 'sand' || car.surface === 'dirt' || car.surface === 'grass'
      let sv = this.skids.get(car)
      const shouldPlay = skid > (sv ? SKID_OFF : SKID_ON) && !car.airborne
      if (shouldPlay) {
        const wantRoad = !loose
        const snd = wantRoad ? CAR_SOUNDS.skidRoad : CAR_SOUNDS.skidSand
        const level = snd.gain * (0.3 + 0.7 * skid)
        const rate = 0.92 + 0.16 * skid
        if (!sv || sv.road !== wantRoad) {
          // First slide, or the surface changed under the wheels: (re)start
          // the loop with the matching recording.
          if (sv) { sv.handle.stop(0.08); this.skids.delete(car) }
          const h = this.sfx.loopAt(snd.url, car.x, car.y + 0.35, car.z, {
            gain: level, rate,
            ref: SKID_REF, max: SKID_MAX, rolloff: SKID_ROLLOFF,
            loopStart: snd.loopStart, loopEnd: snd.loopEnd,
          }, 0.08)
          if (h) this.skids.set(car, { handle: h, road: wantRoad })
        } else {
          sv.handle.set(car.x, car.y + 0.35, car.z, rate, level)
        }
      } else if (sv) {
        sv.handle.stop(0.18)
        this.skids.delete(car)
      }

      // Hard impact → glass (with a cooldown so a scrape doesn't shatter
      // every frame).
      const hit = car.lastHit
      if (hit && hit.impact > GLASS_IMPACT) {
        const last = this.glassAt.get(car) ?? -99
        if (this.clock - last > GLASS_COOLDOWN) {
          this.glassAt.set(car, this.clock)
          const vol = Math.min(1, 0.55 + (hit.impact - GLASS_IMPACT) / 12)
          this.one(CAR_SOUNDS.windowBreak, hit.x, car.y + 0.9, hit.z, 4, 60, vol)
        }
      }
    }
    // Drop voices for cars that were removed (respawn / teardown).
    for (const [car, v] of this.voices) {
      if (!seen.has(car)) {
        v.handle.stop(0.1)
        this.voices.delete(car)
      }
    }
    for (const [car, v] of this.skids) {
      if (!seen.has(car)) {
        v.handle.stop(0.1)
        this.skids.delete(car)
      }
    }
  }

  /** Honk! Called every frame while the horn button is held. */
  horn(car: Car | null, held: boolean) {
    if (!held || !car) {
      if (this.hornVoice) {
        this.hornVoice.handle.stop(0.08)
        this.hornVoice = null
      }
      return
    }
    if (this.hornVoice && this.hornVoice.car === car) {
      // Keep the loop glued to the car, don't restart it.
      this.hornVoice.handle.set(car.x, car.y + 0.8, car.z)
      return
    }
    if (this.hornVoice) {
      this.hornVoice.handle.stop(0.08)
      this.hornVoice = null
    }
    const h = this.sfx.loopAt(CAR_SOUNDS.horn.url, car.x, car.y + 0.8, car.z, {
      gain: CAR_SOUNDS.horn.gain, ref: 4, max: 70, rolloff: 1.1,
    }, 0.02)
    if (h) this.hornVoice = { handle: h, car, at: this.clock }
    // Retrigger cadence is the loop length, so nothing else to do here.
    void HORN_PERIOD
  }

  dispose() {
    for (const v of this.voices.values()) v.handle.stop(0.05)
    this.voices.clear()
    for (const v of this.skids.values()) v.handle.stop(0.05)
    this.skids.clear()
    this.hornVoice?.handle.stop(0.05)
    this.hornVoice = null
    this.glassAt.clear()
  }

  // --- internals ---------------------------------------------------------
  private ignition(car: Car) {
    const s: CarSound = CAR_SOUNDS.starts[(Math.random() * CAR_SOUNDS.starts.length) | 0]
    this.one(s, car.x, car.y + 0.7, car.z, 5, 80)
  }

  /** Approximate world spot of one seat's door (for the door sounds). */
  private doorPoint(car: Car, seat: number) {
    const def = car.rig.def
    const sd = def.seats[seat] ?? def.seats[0]
    // Car-local: +Z forward, +X left. Rotate the seat's lateral offset by yaw.
    const cy = Math.cos(car.yaw), sy = Math.sin(car.yaw)
    const lx = sd.x + (sd.x >= 0 ? 0.6 : -0.6)
    const lz = sd.z
    return {
      x: car.x + lx * cy + lz * sy,
      y: car.y + 0.6,
      z: car.z - lx * sy + lz * cy,
    }
  }

  private one(s: CarSound, x: number, y: number, z: number, ref: number, max: number, scale = 1) {
    this.sfx.playAt(s.url, x, y, z, { gain: s.gain * scale, ref, max, rolloff: 1.2 })
  }
}
