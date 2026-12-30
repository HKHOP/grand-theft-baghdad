import engineIdleUrl from '../assets/car/engine-idle.mp3'
import doorCloseUrl from '../assets/car/door-close.mp3'
import doorClose2Url from '../assets/car/door-close-2.mp3'
import doorSlamUrl from '../assets/car/door-slam.wav'
import hornUrl from '../assets/car/horn.wav'
import windowBreakUrl from '../assets/car/window-break.wav'
import startOldUrl from '../assets/car/start-old.wav'
import start1Url from '../assets/car/start-1.wav'
import start2Url from '../assets/car/start-2.wav'
import start3Url from '../assets/car/start-3.wav'
import skidRoadUrl from '../assets/car/tyre-screech-road.mp3'
import skidSandUrl from '../assets/car/tyre-screech-sand.mp3'

/**
 * Car sound bank.
 *
 * Every file was measured with ffmpeg (volumedetect + silencedetect) so the
 * trims and the make-up gains below are numbers, not guesses:
 *
 *   engine-idle.mp3      10.00 s loop, mean -33.0 dB / peak -19.5 dBFS → ×4.0
 *   door-close.mp3        1.00 s    , peak  -1.4 dBFS                → ×0.75
 *   door-close-2.mp3      0.47 s    , peak   0.0 dBFS                → ×0.65
 *                        (sound ends at 0.312 s, the rest is silence)
 *   door-slam.wav         0.71 s    , peak   0.0 dBFS                → ×0.65
 *   horn.wav              0.56 s    , peak  -2.5 dBFS                → ×0.85
 *   window-break.wav      2.55 s    , peak   0.0 dBFS                → ×0.65
 *   start-old.wav         2.42 s    , peak  -0.1 dBFS                → ×0.65
 *   start-1/2/3.wav       cut from start-mix.wav (3 starts in one file):
 *                         silence at 3.32-4.19 s and 8.83-9.77 s, so the
 *                         takes are 0-3.37 / 4.15-8.89 / 9.72-12.70.
 *   tyre-screech-road.mp3  1.37 s loop, peak -1.4 dBFS, no silence → ×0.8
 *   tyre-screech-sand.mp3  2.47 s, peak -7.8 dBFS (quiet) → ×1.8
 *                        sound only between 0.45 s and 1.94 s: the other
 *                        1.0 s is silence, so the loop window is trimmed to
 *                        0.45-1.94 instead of editing the file.
 *
 * The gains sit on top of the user's volume slider (default 0.5), so most
 * effects land around -10 dBFS peak — loud enough to hear, far from clipping.
 */
export interface CarSound {
  url: string
  gain: number
  /** Loop window inside the buffer (seconds) when the file has dead air. */
  loopStart?: number
  loopEnd?: number
}

export const CAR_SOUNDS = {
  engineIdle: { url: engineIdleUrl, gain: 4.0 } as CarSound,
  /** Two close takes — the door beat picks one at random. */
  doorClose: [
    { url: doorCloseUrl, gain: 0.75 },
    { url: doorClose2Url, gain: 0.65 },
  ] as CarSound[],
  doorSlam: { url: doorSlamUrl, gain: 0.65 } as CarSound,
  horn: { url: hornUrl, gain: 0.85 } as CarSound,
  windowBreak: { url: windowBreakUrl, gain: 0.65 } as CarSound,
  /** Tyre screech loops: tarmac vs loose ground. */
  skidRoad: { url: skidRoadUrl, gain: 0.8 } as CarSound,
  skidSand: { url: skidSandUrl, gain: 1.8, loopStart: 0.45, loopEnd: 1.94 } as CarSound,
  /** Ignition takes — a random one is played every time the engine catches. */
  starts: [
    { url: start1Url, gain: 0.65 },
    { url: start2Url, gain: 0.65 },
    { url: start3Url, gain: 0.65 },
    { url: startOldUrl, gain: 0.65 },
  ] as CarSound[],
} as const

/** Every URL in the bank (for preloading on game start). */
export const CAR_SOUND_URLS: string[] = [
  CAR_SOUNDS.engineIdle.url,
  ...CAR_SOUNDS.doorClose.map((s) => s.url),
  CAR_SOUNDS.doorSlam.url,
  CAR_SOUNDS.horn.url,
  CAR_SOUNDS.windowBreak.url,
  CAR_SOUNDS.skidRoad.url,
  CAR_SOUNDS.skidSand.url,
  ...CAR_SOUNDS.starts.map((s) => s.url),
]
