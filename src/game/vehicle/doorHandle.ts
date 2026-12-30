import * as THREE from 'three'
import { CAR_SCALE, type CarModelDef } from '../config'

/**
 * Where a seat's door handle sits — the exact point the body's hand goes to
 * when opening or shutting that door (outside AND inside the car).
 *
 * All in the car frame (+Z forward, +X left, +Y up, origin on the ground
 * between the wheels), measured off the model's own door data:
 *   - a carved door has its cut box, so the handle is the outer skin at the
 *     door's free edge (the end away from the hinge), at sill height;
 *   - a node-only door (e.g. the Hilux) has no box, so it is estimated from
 *     the seat: same side, at the sill, a little behind the cushion.
 * `frac` is the door's open fraction (0 shut … 1 fully open); the point is
 * swung about the hinge exactly the way CarModel turns the door pivot
 * (rotation.y = def.doors[i].open * frac), so a hand that holds the handle
 * rides the door's arc.
 */
export function doorHandleAt(
  def: CarModelDef,
  seatIdx: number,
  frac: number,
  out = new THREE.Vector3(),
): THREE.Vector3 | null {
  return doorGripAt(def, seatIdx, frac, false, out)
}

/**
 * The point the HAND goes to for a seat's door.
 *
 * `inside` = from the seat: the inner panel next to your shoulder, which is
 * the only part of the door a seated (and, in this rig, short-armed) body can
 * actually touch. Outside it is the outer handle at the door's free edge.
 */
export function doorGripAt(
  def: CarModelDef,
  seatIdx: number,
  frac: number,
  inside: boolean,
  out = new THREE.Vector3(),
): THREE.Vector3 | null {
  const sd = def.seats[seatIdx]
  if (!sd || sd.door === null || sd.door === undefined) return null
  const d = def.doors[sd.door]
  if (!d) return null
  const side = sd.x >= 0 ? 1 : -1

  let hx: number, hy: number, hz: number
  if (d.cut) {
    hx = side > 0 ? d.cut.x1 : d.cut.x0
    // The handle sits a hand's width in from the free edge — not on the very
    // last millimetre of a long coupe door.
    const mid = (d.cut.z0 + d.cut.z1) / 2
    const free = d.hinge.z > mid ? d.cut.z0 : d.cut.z1
    hz = free + (mid - free) * 0.16
    hy = d.cut.y0 + (d.cut.y1 - d.cut.y0) * 0.82 // handle sits high on the door, under the window
    // Nudge the point just inside the skin so the palm rests ON the handle
    // rather than floating outside the door.
    hx -= side * 0.04 * CAR_SCALE
  } else {
    hx = side * (Math.abs(sd.x) + 0.62 * CAR_SCALE)
    hy = 0.95 * CAR_SCALE /* node-door fallback: sill height */
    hz = sd.z - 0.28 * CAR_SCALE
  }
  // A handle far behind the seat is out of anyone's reach: keep it within
  // arm's way of the occupant (long coupe doors).
  hz = Math.max(sd.z - 0.34, Math.min(sd.z + 0.34, hz))
  // Inside, it is the same handle through the door skin (a hand's width in).
  if (inside) hx -= side * 0.05 * CAR_SCALE

  const a = d.open * frac
  const dx = hx - d.hinge.x
  const dz = hz - d.hinge.z
  if (Math.abs(a) < 1e-6) return out.set(hx, hy, hz)
  const c = Math.cos(a), s = Math.sin(a)
  // Same rotation the door pivot applies (three's rotation.y).
  return out.set(d.hinge.x + dx * c + dz * s, hy, d.hinge.z - dx * s + dz * c)
}

/** The rig arm ('L' = local −X, 'R' = local +X) that works a seat's door. */
export function doorArmFor(def: CarModelDef, seatIdx: number): 'L' | 'R' {
  const sd = def.seats[seatIdx] ?? def.seats[0]
  return (sd?.x ?? 0) >= 0 ? 'R' : 'L'
}
