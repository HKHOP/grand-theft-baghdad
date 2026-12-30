/**
 * The GPS: one destination + the driving route to it.
 *
 * Owns the routing state only (no drawing): the pause map draws the whole
 * line, the radar draws the part around the player, and the HUD shows the
 * distance left. The route itself comes from world/roadRouter.ts, so it runs
 * along Baghdad's real streets instead of pointing through buildings.
 */
import { roadNetwork } from '../world/RoadNetwork'
import { roadRouter, type RoadRoute } from '../world/roadRouter'

/** Re-route after the player has moved this far from where the route began. */
const REROUTE_M = 25
/** Seconds between re-routes at most (A* is fast, but not every frame). */
const REROUTE_EVERY = 1.2
/** Arrived: the pin is this close (m). */
const ARRIVE_M = 14

export class Gps {
  waypoint: { x: number; z: number } | null = null
  route: RoadRoute | null = null
  /** Metres left along the route (0 when there is no destination). */
  remaining = 0
  private from: { x: number; z: number } | null = null
  private rerouteT = 0

  /** Set the destination (a map click) and route there from the player. */
  setWaypoint(x: number, z: number, fromX: number, fromZ: number): boolean {
    const net = roadNetwork()
    if (!net) return false
    const r = roadRouter(net)
    // The pin sits on the nearest road point, like any navigation app.
    const snapped = r.snap(x, z) ?? { x, z }
    this.waypoint = snapped
    this.route = r.route(fromX, fromZ, snapped.x, snapped.z)
    this.from = { x: fromX, z: fromZ }
    this.rerouteT = REROUTE_EVERY
    this.remaining = this.route ? this.route.length : 0
    return !!this.route
  }

  clear() {
    this.waypoint = null
    this.route = null
    this.from = null
    this.remaining = 0
  }

  /** Per-frame: re-route as the player moves, and clear on arrival. */
  update(dt: number, x: number, z: number) {
    if (!this.waypoint) return
    const net = roadNetwork()
    if (!net) return
    this.rerouteT -= dt
    const moved = !this.from || Math.hypot(x - this.from.x, z - this.from.z) > REROUTE_M
    if (moved && this.rerouteT <= 0) {
      this.rerouteT = REROUTE_EVERY
      const r = roadRouter(net)
      this.route = r.route(x, z, this.waypoint.x, this.waypoint.z)
      this.from = { x, z }
    }
    if (this.route) {
      this.remaining = roadRouter(net).remaining(this.route, x, z)
      if (this.remaining <= ARRIVE_M) this.clear()
    }
  }
}
