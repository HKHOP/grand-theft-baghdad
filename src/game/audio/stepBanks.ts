import roadUrl from '../assets/road-footsteps.mp3'
import sandUrl from '../assets/sand-footsteps.mp3'

/**
 * Footstep banks.
 *
 * Each asset is ONE file holding a whole sequence of recorded steps, so a
 * single step is played by starting the buffer at a random slot and stopping
 * at the end of that slot. The slots below were measured from the files with
 * ffmpeg's silencedetect (noise -38 dB, min silence 0.12 s): every entry is
 * `[startSeconds, durationSeconds]` of one isolated step.
 */
export type Surface = 'road' | 'sand'

export interface StepBank {
  url: string
  /** Make-up gain so the two recordings sit at the same loudness: measured
   *  peaks are -7.3 dBFS (road) and -17.6 dBFS (sand) with ffmpeg.
   *  volumedetect. */
  gain: number
  /** [start, duration] in seconds for each step inside the file. */
  slots: ReadonlyArray<readonly [number, number]>
}

export const STEP_BANKS: Record<Surface, StepBank> = {
  road: {
    url: roadUrl,
    gain: 1.2,
    slots: [
      [0.146, 0.1], [1.047, 0.074], [1.844, 0.051], [2.632, 0.126], [3.351, 0.055],
      [3.989, 0.144], [5.688, 0.077], [8.491, 0.1], [10.299, 0.06],
    ],
  },
  sand: {
    url: sandUrl,
    gain: 3.2,
    slots: [
      [0.358, 0.289], [1.33, 0.197], [2.156, 0.064], [3.559, 0.094], [4.247, 0.206],
      [5.067, 0.102], [5.685, 0.238], [6.584, 0.293], [7.457, 0.146], [8.307, 0.077],
      [9.026, 0.199], [9.77, 0.181], [10.353, 0.637], [11.651, 0.069], [13.686, 0.192],
      [14.394, 0.296], [16.085, 0.17], [16.872, 0.145], [17.692, 0.157], [18.514, 0.211],
      [22.551, 0.1], [22.986, 0.138], [23.93, 0.113], [26.855, 0.071], [29.599, 0.087],
      [30.612, 0.133], [30.981, 0.099], [31.204, 0.051], [31.503, 0.276], [32.773, 0.271],
    ],
  },
}
