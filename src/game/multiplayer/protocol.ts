import type { NetworkPose } from '../character/Character'

/** Wire messages (JSON over PeerJS DataConnection / WebRTC DataChannel). */
export type ClientToHost =
  | { t: 'hello'; name: string }
  | { t: 'input'; seq: number; moveX: number; moveZ: number; camYaw: number; camPitch: number; run: boolean; jump: boolean; jumpHeld?: boolean }

export type HostToClient =
  | { t: 'welcome'; yourId: string }
  | { t: 'snap'; tick: number; players: Array<{ id: string; name: string } & NetworkPose> }

export interface RemoteInput {
  moveX: number; moveZ: number; camYaw: number; camPitch: number; run: boolean; jump: boolean; jumpHeld: boolean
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
