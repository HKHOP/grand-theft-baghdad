/**
 * Explosion recordings, with what ffprobe/ffmpeg measured on each file so the
 * playback windows are exact (no dead air at the start, no 3 s silent tail).
 *
 *   explosion1.mp3            2.82 s  — short sharp blast (no silence)
 *   explosion2.mp3            7.59 s  — long, tail is silence from 6.81 s
 *   explosion3.mp3            8.42 s  — long, content to ~7.95 s
 *   explosion-with-glass1.mp3 6.52 s  — content ends at 3.11 s (3.4 s of nothing)
 *   small-explosion1.mp3      2.21 s  — 0.16 s lead-in, content to 1.50 s
 *
 * `gain` compensates the loudness differences (measured mean dB) so every
 * blast lands at a similar level.
 */
import big1 from '../assets/car/explosion1.mp3?url'
import big2 from '../assets/car/explosion2.mp3?url'
import big3 from '../assets/car/explosion3.mp3?url'
import glass1 from '../assets/car/explosion-with-glass1.mp3?url'
import small1 from '../assets/car/small-explosion1.mp3?url'

export interface SoundClip {
  url: string
  /** Seconds to skip at the head of the file. */
  offset: number
  /** How long to play from that point (seconds). */
  dur: number
  /** Linear gain on top of the master. */
  gain: number
}

/** Small pops (a distant car, a shot, a secondary). */
export const SMALL_EXPLOSIONS: readonly SoundClip[] = [
  { url: small1, offset: 0.16, dur: 1.34, gain: 2.0 },
]

/** A car going up. */
export const BIG_EXPLOSIONS: readonly SoundClip[] = [
  { url: big1, offset: 0, dur: 2.82, gain: 1.2 },
  { url: big2, offset: 0, dur: 6.8, gain: 2.2 },
  { url: big3, offset: 0, dur: 7.95, gain: 1.8 },
  { url: glass1, offset: 0, dur: 3.11, gain: 2.1 },
]

export const ALL_EXPLOSION_URLS: readonly string[] = [
  ...SMALL_EXPLOSIONS.map((c) => c.url),
  ...BIG_EXPLOSIONS.map((c) => c.url),
]
