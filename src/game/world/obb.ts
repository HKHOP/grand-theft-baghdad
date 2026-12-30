/**
 * Oriented-box footprint helpers + 2D OBB-vs-OBB SAT contact manifold.
 *
 * BoxCollider is axis-aligned for the world, but cars are oriented rectangles.
 * A car's collider carries an `obb` footprint (with min/max as its bounding
 * AABB for broadphase); every collision path that cares (car vs world, car vs
 * car, character body parts, ragdoll, camera ray) uses the exact oriented
 * shape, so corners/sides collide where the car mesh actually is.
 */
import type { BoxCollider, ObbFootprint } from './types'

export interface Vec2 { x: number; z: number }

/** Contact between two oriented boxes in XZ. Normal points from B toward A
 *  (push A out along +n); contact point is the centre of the overlap face. */
export interface ObbContact {
  nx: number
  nz: number
  pen: number
  px: number
  pz: number
}

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)

/** Tight world-space AABB of an oriented footprint. */
export function obbBounds(o: ObbFootprint) {
  const c = Math.abs(Math.cos(o.yaw)), s = Math.abs(Math.sin(o.yaw))
  const ex = o.hw * c + o.hl * s
  const ez = o.hw * s + o.hl * c
  return { minX: o.cx - ex, maxX: o.cx + ex, minZ: o.cz - ez, maxZ: o.cz + ez }
}

/** World XZ → collider-local (left, forward). For an AABB this is just world. */
export function colliderToLocal(c: BoxCollider, x: number, z: number, out: Vec2): void {
  const o = c.obb
  if (!o) { out.x = x; out.z = z; return }
  const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
  const dx = x - o.cx, dz = z - o.cz
  out.x = dx * co - dz * si
  out.z = dx * si + dz * co
}

/** Collider-local (left, forward) → world XZ. */
export function colliderToWorld(c: BoxCollider, lx: number, lz: number, out: Vec2): void {
  const o = c.obb
  if (!o) { out.x = lx; out.z = lz; return }
  const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
  out.x = o.cx + lx * co + lz * si
  out.z = o.cz - lx * si + lz * co
}

export function colliderContainsXZ(c: BoxCollider, x: number, z: number): boolean {
  const o = c.obb
  if (!o) return x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ
  const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
  const dx = x - o.cx, dz = z - o.cz
  const lx = dx * co - dz * si
  const lz = dx * si + dz * co
  return lx >= -o.hw && lx <= o.hw && lz >= -o.hl && lz <= o.hl
}

/** Closest point on the collider's XZ footprint. Returns true when (x,z) is
 *  inside the footprint. */
export function colliderClosestXZ(c: BoxCollider, x: number, z: number, out: Vec2): boolean {
  const o = c.obb
  if (!o) {
    out.x = clamp(x, c.minX, c.maxX)
    out.z = clamp(z, c.minZ, c.maxZ)
    return x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ
  }
  const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
  const dx = x - o.cx, dz = z - o.cz
  const lx = dx * co - dz * si
  const lz = dx * si + dz * co
  const qx = clamp(lx, -o.hw, o.hw), qz = clamp(lz, -o.hl, o.hl)
  out.x = o.cx + qx * co + qz * si
  out.z = o.cz - qx * si + qz * co
  return qx === lx && qz === lz
}

export function colliderInside3D(c: BoxCollider, x: number, y: number, z: number): boolean {
  const base = c.base ?? 0
  return y > base && y < c.height && colliderContainsXZ(c, x, z)
}

/** Point must be inside the XZ footprint. Returns the nearest face exit (pushed
 *  `pad` past the face) and the perpendicular distance to that face. */
export function colliderExitXZ(c: BoxCollider, x: number, z: number, pad = 0.02) {
  const o = c.obb
  if (!o) {
    const dL = x - c.minX, dR = c.maxX - x, dB = z - c.minZ, dF = c.maxZ - z
    const m = Math.min(dL, dR, dB, dF)
    if (m === dL) return { x: c.minX - pad, z, depth: dL }
    if (m === dR) return { x: c.maxX + pad, z, depth: dR }
    if (m === dB) return { x, z: c.minZ - pad, depth: dB }
    return { x, z: c.maxZ + pad, depth: dF }
  }
  const co = Math.cos(o.yaw), si = Math.sin(o.yaw)
  const dx = x - o.cx, dz = z - o.cz
  const lx = dx * co - dz * si
  const lz = dx * si + dz * co
  const dL = lx + o.hw, dR = o.hw - lx, dB = lz + o.hl, dF = o.hl - lz
  const m = Math.min(dL, dR, dB, dF)
  let ex = lx, ez = lz
  if (m === dL) ex = -o.hw - pad
  else if (m === dR) ex = o.hw + pad
  else if (m === dB) ez = -o.hl - pad
  else ez = o.hl + pad
  return {
    x: o.cx + ex * co + ez * si,
    z: o.cz - ex * si + ez * co,
    depth: m,
  }
}

/**
 * 2D SAT contact between two oriented boxes with a clipped-face contact point.
 * Normal points from B toward A (push A out along +n). Contact point is the
 * midpoint of the clipped incident face projected onto the reference face, so
 * a centred head-on hit produces no spurious torque while corner clips still
 * push at the corner. Returns null when separated.
 */
export function obbContact(a: ObbFootprint, b: ObbFootprint): ObbContact | null {
  const ca = Math.cos(a.yaw), sa = Math.sin(a.yaw)
  const cb = Math.cos(b.yaw), sb = Math.sin(b.yaw)
  const aLX = ca, aLZ = -sa, aFX = sa, aFZ = ca
  const bLX = cb, bLZ = -sb, bFX = sb, bFZ = cb
  const dx = a.cx - b.cx, dz = a.cz - b.cz
  let minPen = Infinity, nx = 0, nz = 0
  // Which box/axis produced the minimum axis (0=A, 1=B; axis 0=left, 1=fwd).
  let refIsA = false, refAxis = 0
  const test = (ux: number, uz: number, isA: boolean, axis: number): boolean => {
    const rA = a.hw * Math.abs(ux * aLX + uz * aLZ) + a.hl * Math.abs(ux * aFX + uz * aFZ)
    const rB = b.hw * Math.abs(ux * bLX + uz * bLZ) + b.hl * Math.abs(ux * bFX + uz * bFZ)
    const d = dx * ux + dz * uz
    const pen = rA + rB - Math.abs(d)
    if (pen < 0) return false
    if (pen < minPen) {
      minPen = pen
      if (d >= 0) { nx = ux; nz = uz } else { nx = -ux; nz = -uz }
      refIsA = isA; refAxis = axis
    }
    return true
  }
  if (!test(aLX, aLZ, true, 0)) return null
  if (!test(aFX, aFZ, true, 1)) return null
  if (!test(bLX, bLZ, false, 0)) return null
  if (!test(bFX, bFZ, false, 1)) return null

  // Reference face: the face of the box owning the minimum axis that points
  // toward the other box. Incident face: the other box's face most opposed.
  let rcx: number, rcz: number, rnx: number, rnz: number
  let rtx: number, rtz: number, rHalf: number
  let icx: number, icz: number, itx: number, itz: number, iHalf: number
  let inx: number, inz: number
  if (refIsA) {
    // A owns the axis: reference face outward normal is -n (A → B).
    rnx = -nx; rnz = -nz
    const ax = refAxis === 0 ? aLX : aFX, az = refAxis === 0 ? aLZ : aFZ
    const off = refAxis === 0 ? a.hw : a.hl
    rcx = a.cx + ax * (rnx * ax + rnz * az > 0 ? off : -off)
    rcz = a.cz + az * (rnx * ax + rnz * az > 0 ? off : -off)
    rtx = refAxis === 0 ? aFX : aLX
    rtz = refAxis === 0 ? aFZ : aLZ
    rHalf = refAxis === 0 ? a.hl : a.hw
    // Incident face of B: outward normal ≈ +n (facing A).
    inx = nx; inz = nz
    const dL = inx * bLX + inz * bLZ, dF = inx * bFX + inz * bFZ
    if (Math.abs(dL) >= Math.abs(dF)) {
      const sgn = dL >= 0 ? 1 : -1
      icx = b.cx + bLX * (sgn * b.hw); icz = b.cz + bLZ * (sgn * b.hw)
      itx = bFX; itz = bFZ; iHalf = b.hl
    } else {
      const sgn = dF >= 0 ? 1 : -1
      icx = b.cx + bFX * (sgn * b.hl); icz = b.cz + bFZ * (sgn * b.hl)
      itx = bLX; itz = bLZ; iHalf = b.hw
    }
  } else {
    // B owns the axis: reference face outward normal is +n (B → A).
    rnx = nx; rnz = nz
    const ax = refAxis === 0 ? bLX : bFX, az = refAxis === 0 ? bLZ : bFZ
    const off = refAxis === 0 ? b.hw : b.hl
    rcx = b.cx + ax * (rnx * ax + rnz * az > 0 ? off : -off)
    rcz = b.cz + az * (rnx * ax + rnz * az > 0 ? off : -off)
    rtx = refAxis === 0 ? bFX : bLX
    rtz = refAxis === 0 ? bFZ : bLZ
    rHalf = refAxis === 0 ? b.hl : b.hw
    // Incident face of A: outward normal ≈ -n (facing B).
    inx = -nx; inz = -nz
    const dL = inx * aLX + inz * aLZ, dF = inx * aFX + inz * aFZ
    if (Math.abs(dL) >= Math.abs(dF)) {
      const sgn = dL >= 0 ? 1 : -1
      icx = a.cx + aLX * (sgn * a.hw); icz = a.cz + aLZ * (sgn * a.hw)
      itx = aFX; itz = aFZ; iHalf = a.hl
    } else {
      const sgn = dF >= 0 ? 1 : -1
      icx = a.cx + aFX * (sgn * a.hl); icz = a.cz + aFZ * (sgn * a.hl)
      itx = aLX; itz = aLZ; iHalf = a.hw
    }
  }

  // Clip the incident face segment (parameter s along it) against:
  //  1. the reference face's side planes (tangent span),
  //  2. the reference face plane itself (only the part that penetrates).
  // The second clip is what keeps a corner-on-wall hit at the corner instead
  // of averaging the whole tilted face (which would cancel the spin torque).
  let sLo = -iHalf, sHi = iHalf
  const segT = itx * rtx + itz * rtz
  const iC = icx * rtx + icz * rtz
  const rC = rcx * rtx + rcz * rtz
  if (Math.abs(segT) > 1e-6) {
    const a = (rC - rHalf - iC) / segT
    const b = (rC + rHalf - iC) / segT
    const lo = Math.min(a, b), hi = Math.max(a, b)
    sLo = Math.max(sLo, lo); sHi = Math.min(sHi, hi)
  } else if (iC < rC - rHalf || iC > rC + rHalf) {
    sLo = sHi = 0
  }
  const d0 = (icx - rcx) * rnx + (icz - rcz) * rnz
  const segN = itx * rnx + itz * rnz
  if (Math.abs(segN) > 1e-6) {
    const sPlane = -d0 / segN
    if (segN > 0) sHi = Math.min(sHi, sPlane)
    else sLo = Math.max(sLo, sPlane)
  } else if (d0 > 0) {
    sLo = sHi = 0
  }
  let px: number, pz: number
  if (sLo <= sHi) {
    const sMid = (sLo + sHi) / 2
    px = icx + itx * sMid; pz = icz + itz * sMid
  } else {
    // Degenerate (grazing): clamp to the nearest endpoint that penetrates.
    const sClamped = Math.max(-iHalf, Math.min(iHalf, (sLo + sHi) / 2))
    px = icx + itx * sClamped; pz = icz + itz * sClamped
  }
  // Project onto the reference face plane.
  const dPlane = (px - rcx) * rnx + (pz - rcz) * rnz
  px -= rnx * dPlane; pz -= rnz * dPlane
  return { nx, nz, pen: minPen, px, pz }
}
