import { Peer, type DataConnection } from 'peerjs'
import { ICE_SERVERS } from '../config'
import { peerIdForCode, type ClientToHost, type HostToClient, type RemoteInput } from './protocol'

export interface MultiplayerCallbacks {
  /** Host: our room code is ready to share. */
  onHostCode?: (code: string) => void
  /** Client: connected to the host. */
  onConnected?: () => void
  onStatus?: (msg: string) => void
  onError?: (msg: string) => void
  /** Host only: a client joined (peerId, display name). */
  onPeerJoined?: (peerId: string, name: string) => void
  /** Client only: the id the host knows us by (so we skip our own echo). */
  onWelcome?: (yourId: string) => void
  /** Host only: latest input received from a client. */
  onRemoteInput?: (peerId: string, input: RemoteInput) => void
  /** Client only: host snapshot to render. */
  onSnapshot?: (players: HostToClient & { t: 'snap' }) => void
  onPeerLeft?: (peerId: string) => void
  /** Client only: a car blew up / a body panel got dented on the host. */
  onBoom?: (x: number, y: number, z: number) => void
  onDent?: (car: number, x: number, y: number, z: number, nx: number, nz: number, r: number, d: number) => void
}

/**
 * Host-authoritative star topology over WebRTC (PeerJS):
 *  - Signalling: PeerJS free cloud (only introduces peers).
 *  - Media/data: direct encrypted WebRTC P2P, ICE via Google STUN
 *    (+ optional free TURN in config.ts).
 *  - The HOST player simulates every remote avatar from their inputs
 *    and broadcasts snapshots; clients only predict themselves locally.
 *  - If the host closes the game/tab, the room ends. No server bills.
 */
export class Multiplayer {
  readonly isHost: boolean
  private peer: Peer
  private conns = new Map<string, DataConnection>() // host side
  private hostConn: DataConnection | null = null // client side
  private destroyed = false

  constructor(
    mode: 'host' | 'join',
    code: string,
    playerName: string,
    private cb: MultiplayerCallbacks,
  ) {
    this.isHost = mode === 'host'
    const peerOpts = { config: { iceServers: ICE_SERVERS } }

    if (this.isHost) {
      this.peer = new Peer(peerIdForCode(code), peerOpts)
      this.peer.on('open', () => !this.destroyed && this.cb.onHostCode?.(code))
      this.peer.on('connection', (conn) => this.accept(conn))
      this.peer.on('error', (err: Error & { type?: string }) => {
        if (this.destroyed) return
        if (err.type === 'unavailable-id') {
          this.cb.onError?.('That room code is taken — go back and Host again for a fresh code.')
        } else {
          this.cb.onStatus?.(`Connection issue: ${err.message ?? 'unknown'}`)
        }
      })
    } else {
      this.peer = new Peer(peerOpts)
      this.peer.on('open', () => {
        if (this.destroyed) return
        this.cb.onStatus?.('Contacting host…')
        const conn = this.peer.connect(peerIdForCode(code), { reliable: true })
        this.hostConn = conn
        conn.on('open', () => {
          this.sendToHost({ t: 'hello', name: playerName })
          this.cb.onConnected?.()
        })
        conn.on('data', (data) => this.onHostData(data as HostToClient))
        conn.on('close', () => { if (!this.destroyed) this.cb.onError?.('Connection to host lost. The host may have left the game.') })
        conn.on('error', () => { if (!this.destroyed) this.cb.onError?.('Could not reach that host. Check the code and that the host is online.') })
      })
      this.peer.on('error', (err: Error & { type?: string }) => {
        if (this.destroyed) return
        if (err.type === 'peer-unavailable') {
          this.cb.onError?.('No host found with that code. Ask your friend to Host again and re-share the code.')
        } else {
          this.cb.onStatus?.(`Connection issue: ${err.message ?? 'unknown'}`)
        }
      })
    }
  }

  private accept(conn: DataConnection) {
    this.conns.set(conn.peer, conn)
    // Announce the peer once, on their `hello` (so we always have the name;
    // connection `open` fires before the client's hello arrives).
    conn.on('data', (data) => {
      const msg = data as ClientToHost
      if (msg.t === 'hello') {
        this.cb.onPeerJoined?.(conn.peer, msg.name)
        if (conn.open) conn.send({ t: 'welcome', yourId: conn.peer } satisfies HostToClient)
      }
      else if (msg.t === 'input') {
        this.cb.onRemoteInput?.(conn.peer, {
          moveX: msg.moveX, moveZ: msg.moveZ, camYaw: msg.camYaw, camPitch: msg.camPitch ?? 0,
          run: msg.run, jump: msg.jump, jumpHeld: msg.jumpHeld ?? false,
          drive: msg.drive,
          interact: msg.interact,
          ragdoll: msg.ragdoll,
          flying: msg.flying,
          descend: msg.descend,
        })
      }
    })
    const drop = () => {
      this.conns.delete(conn.peer)
      this.cb.onPeerLeft?.(conn.peer)
    }
    conn.on('close', drop)
    conn.on('error', drop)
  }

  private onHostData(data: HostToClient) {
    if (data.t === 'snap') this.cb.onSnapshot?.(data)
    else if (data.t === 'welcome') this.cb.onWelcome?.(data.yourId)
    else if (data.t === 'boom') this.cb.onBoom?.(data.x, data.y, data.z)
    else if (data.t === 'dent') this.cb.onDent?.(data.car, data.x, data.y, data.z, data.nx, data.nz, data.r, data.d)
  }

  /** Client → host input packet. */
  sendInput(p: Omit<ClientToHost & { t: 'input' }, 't'>) {
    this.sendToHost({ t: 'input', ...p })
  }

  private sendToHost(msg: ClientToHost) {
    if (this.hostConn?.open) this.hostConn.send(msg)
  }

  /** Host → everyone snapshot. */
  broadcast(msg: HostToClient) {
    for (const c of this.conns.values()) if (c.open) c.send(msg)
  }

  get peerCount() { return this.isHost ? this.conns.size : (this.hostConn?.open ? 1 : 0) }

  destroy() {
    this.destroyed = true
    this.conns.forEach((c) => c.close())
    this.hostConn?.close()
    this.peer.destroy()
  }
}
