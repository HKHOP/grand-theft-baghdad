import type { NetworkPose } from '../character/Character'

/** Wire messages (JSON over PeerJS DataConnection / WebRTC DataChannel). */
/** One vehicle as the host simulates it (host-authoritative, like avatars). */
export interface CarNet {
  id: number
  x: number; y: number; z: number; yaw: number
  /** Forward speed (m/s), front-wheel angle (rad), engine on. */
  speed: number; steer: number
  engine: boolean
  /** Door openings 0…1, one per door on the model. */
  doors: number[]
  /** Lamp levels 0…1: brake lights and headlights. */
  brake: number; head: number
  /** Body roll (rad): a flipped car has to look flipped to everyone. */
  roll: number
  /** Body pitch (rad) from acceleration / braking weight transfer. */
  pitch: number
  /** Current gear (0 = reverse) and engine rpm fraction 0…1. */
  gear: number
  rpm: number
  /** Player id in each seat, '' when that seat is free. */
  seats: string[]
}

export type ClientToHost =
  | { t: 'hello'; name: string }
  | { t: 'input'; seq: number; moveX: number; moveZ: number; camYaw: number; camPitch: number; run: boolean; jump: boolean; jumpHeld?: boolean
      /** Driving controls while seated in a vehicle (host applies them). */
      drive?: { throttle: number; steer: number; handbrake: boolean }
      /** Edge-triggered interact request (get in / get out). */
      interact?: boolean
      /** Edge-triggered ragdoll toggle (R key while on foot). */
      ragdoll?: boolean }

export type HostToClient =
  | { t: 'welcome'; yourId: string }
  | {
      t: 'snap'; tick: number
      players: Array<{
        id: string; name: string; seated?: boolean
        /** Host: which car + seat this player is in (absent on foot). */
        car?: number; seat?: number
      } & NetworkPose>
      cars?: CarNet[]
    }

export interface RemoteInput {
  moveX: number; moveZ: number; camYaw: number; camPitch: number; run: boolean; jump: boolean; jumpHeld: boolean
  drive?: { throttle: number; steer: number; handbrake: boolean }
  interact?: boolean
  ragdoll?: boolean
}

const SHIRT_COLORS = [0x2e7d6b, 0xb5522f, 0x35548f, 0x8f355f, 0x7a8a2a, 0xd98a2b, 0x5f8f9e, 0xa03a2a]

/** Stable colour per player id, so everyone sees the same shirt colour. */
export function colorForId(id: string): number {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0
  return SHIRT_COLORS[Math.abs(h) % SHIRT_COLORS.length]
}

/** Human room codes: unambiguous alphabet, no confusing 0/O/1/I. */
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
export function makeRoomCode(len = 6): string {
  const buf = new Uint32Array(len)
  crypto.getRandomValues(buf)
  return Array.from(buf, (n) => CODE_ALPHABET[n % CODE_ALPHABET.length]).join('')
}
export const peerIdForCode = (code: string) => `gtb-${code.toLowerCase()}`
