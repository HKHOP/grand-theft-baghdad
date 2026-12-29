import * as THREE from 'three'
import { CONFIG } from '../config'
import { RIVER_HALF, tigrisX } from './districts'
import { MeshBuilder } from './geometry'
import { applyHeightFog } from './heightFog'
import { hash4 } from './random'

/**
 * Tigris water surface: one huge plane at sea level covering the whole
 * floodplain. Land sits above it everywhere except the carved river channel,
 * so the plane only surfaces in the Tigris — no ocean, no island edge.
 */
export function buildWater(scene: THREE.Scene): THREE.Mesh {
  const size = 60000
  const geo = new THREE.PlaneGeometry(size, size, 1, 1)
  geo.rotateX(-Math.PI / 2)
  // Opaque on purpose: the old transparent surface let submerged road
  // ribbons and riverbed triangles show through and shimmer against the
  // plane at the shoreline (the jittery edges). With depthWrite on and no
  // blending the waterline is a clean, stable intersection.
  const mat = applyHeightFog(new THREE.MeshStandardMaterial({
    color: 0x1d6280,
    roughness: 0.2,
    metalness: 0.25,
  }))
  const water = new THREE.Mesh(geo, mat)
  water.position.y = CONFIG.world.seaLevel
  water.name = 'water'
  water.receiveShadow = true // bridge/building shadows land on the Tigris
  water.renderOrder = 1
  scene.add(water)

  // Low-contrast highlight bands drifting along the Tigris channel.
  const glint = new MeshBuilder()
  // Lifted clear of the surface (was +0.02 m, which z-fought at distance
  // and strobed as the camera moved) and polygon-offset in the material.
  const y = CONFIG.world.seaLevel + 0.06
  for (let z = -19200; z < 19200; z += 340) {
    const r = hash4(11, Math.round(z), 3, 7)
    const len = 44 + r * 70
    const wid = 2.2 + hash4(5, Math.round(z), 9, 1) * 3.2
    const cx = tigrisX(z) + (hash4(2, Math.round(z), 4, 8) - 0.5) * (RIVER_HALF * 1.1)
    const cz = z
    // Tangent to the river (finite difference) so highlights follow bends.
    const tx = tigrisX(z + 20) - tigrisX(z - 20), tz = 40
    const tl = Math.hypot(tx, tz)
    const ux = tx / tl, uz = tz / tl
    const px = -uz, pz = ux
    const hl = len / 2, hw = wid / 2
    const ax = cx - ux * hl - px * hw, az = cz - uz * hl - pz * hw
    const bx = cx - ux * hl + px * hw, bz = cz - uz * hl + pz * hw
    const dx = cx + ux * hl + px * hw, dz = cz + uz * hl + pz * hw
    const ex = cx + ux * hl - px * hw, ez = cz + uz * hl - pz * hw
    // CCW seen from above (normal +Y): a → b → d → e ordering depends on
    // tangent handedness; wind both ways so the quad is visible either way.
    glint.quad(ax, y, az, bx, y, bz, dx, y, dz, ex, y, ez, 0x9fd6e8, 0.7, 0, 1, 0)
    glint.quad(ax, y, az, ex, y, ez, dx, y, dz, bx, y, bz, 0x9fd6e8, 0.7, 0, 1, 0)
  }
  const glintMat = new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  })
  const highlights = new THREE.Mesh(glint.build(), glintMat)
  highlights.name = 'water-highlights'
  highlights.renderOrder = 2
  scene.add(highlights)
  return water
}
