import engineIdleUrl from '../assets/car/engine-idle.mp3'
import doorCloseUrl from '../assets/car/door-close.mp3'
import doorSlamUrl from '../assets/car/door-slam.wav'
import hornUrl from '../assets/car/horn.wav'
import windowBreakUrl from '../assets/car/window-break.wav'
import startOldUrl from '../assets/car/start-old.wav'
import start1Url from '../assets/car/start-1.wav'
import start2Url from '../assets/car/start-2.wav'
import start3Url from '../assets/car/start-3.wav'

/**
 * Car sound bank.
 *
 * Every file was measured with ffmpeg (volumedetect + silencedetect) so the
 * trims and the make-up gains below are numbers, not guesses:
 *
 *   engine-idle.mp3   10.00 s loop, mean -33.0 dB / peak -19.5 dBFS  → ×4.0
 *   door-close.mp3     1.00 s    , peak  -1.4 dBFS                   → ×0.75
 *   door-slam.wav      0.71 s    , peak   0.0 dBFS                   → ×0.65
 *   horn.wav           0.56 s    , peak  -2.5 dBFS                   → ×0.85
 *   window-break.wav   2.55 s    , peak   0.0 dBFS                   → ×0.65
 *   start-old.wav      2.42 s    , peak  -0.1 dBFS                   → ×0.65
 *   start-1/2/3.wav    cut from start-mix.wav (3 starts in one file):
 *                      the mix has silence at 3.32-4.19 s and 8.83-9.77 s,
 *                      so the three takes are 0-3.37 / 4.15-8.89 / 9.72-12.70.
 *                      Each was cut with 0.05 s of padding and re-measured.
 *
 * The gains sit on top of the user's volume slider (default 0.5), so most
 * effects land around -10 dBFS peak — loud enough to hear, far from clipping.
 */
export interface CarSound {
  url: string
  gain: number
}

export const CAR_SOUNDS = {
  engineIdle: { url: engineIdleUrl, gain: 4.0 } as CarSound,
  doorClose: { url: doorCloseUrl, gain: 0.75 } as CarSound,
  doorSlam: { url: doorSlamUrl, gain: 0.65 } as CarSound,
  horn: { url: hornUrl, gain: 0.85 } as CarSound,
  windowBreak: { url: windowBreakUrl, gain: 0.65 } as CarSound,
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
  CAR_SOUNDS.doorClose.url,
  CAR_SOUNDS.doorSlam.url,
  CAR_SOUNDS.horn.url,
  CAR_SOUNDS.windowBreak.url,
  ...CAR_SOUNDS.starts.map((s) => s.url),
]
