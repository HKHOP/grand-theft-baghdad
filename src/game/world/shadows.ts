/**
 * Sun-shadow rig: quality tier (resolution + reach) and the texel-snapped
 * focus that lets the shadow frustum follow the player.
 *
 * A DirectionalLight's shadow camera is an orthographic box. Its half-width
 * (`extent`, CONFIG.shadows.tier) is how many metres around the player still
 * receive shadows; its `mapSize` is the shadow-map resolution. They fight:
 * texel size = 2·extent/mapSize, and past ~7 cm/texel the edges turn to mush.
 * So reach is bought with resolution, not by stretching a small map.
 *
 * The box is re-centred on the player every frame. It may only move in WHOLE
 * TEXELS, or the texel grid slides across the world geometry and every shadow
 * edge crawls and shimmers. Snapping is done in the light's own basis (X/Y of
 * the light view), never in world XZ — the light is rotated 57° so a world
 * step is not a texel step.
 */
import * as THREE from 'three'
import { CONFIG } from '../config'
import type { Quality } from '../../shared/session'

/**
 * Size the sun's shadow camera for a quality tier: map resolution, frustum
 * extent, depth range and the bias/softness constants.
 */
export function applyShadowTier(sun: THREE.DirectionalLight, q: Quality) {
  const S = CONFIG.shadows
  const t = S.tier[q]
  const sh = sun.shadow
  if (sh.mapSize.x !== t.mapSize) {
    sh.mapSize.set(t.mapSize, t.mapSize)
    // three only reallocates when the map is gone: drop it so the next shadow
    // pass builds a render target at the new resolution.
    sh.map?.dispose()
    sh.map = null
  }
  const cam = sh.camera
  cam.left = -t.extent; cam.right = t.extent
  cam.top = t.extent; cam.bottom = -t.extent
  cam.near = S.near
  cam.far = S.far
  cam.updateProjectionMatrix()
  sh.bias = S.bias
  // 0.03 (was 0.06): normalBias offsets the receiver sample along its normal
  // — 6 cm pushed samples clean off the character's limbs (r≈3–7 cm at
  // bodyScale), leaking shadows so he stayed lit inside them.
  sh.normalBias = S.normalBias
  sh.radius = S.radius
}

/** Keeps the sun's shadow frustum on the player, snapped to whole texels. */
export class ShadowFocus {
  /** Light view basis (world ← light-space). */
  private readonly lightQ: THREE.Quaternion
  private readonly lightQInv: THREE.Quaternion
  private readonly offset: THREE.Vector3
  private readonly _v = new THREE.Vector3()
  /** Half-width of the current frustum (m). */
  extent: number

  constructor(private readonly sun: THREE.DirectionalLight, q: Quality) {
    this.offset = new THREE.Vector3(...CONFIG.shadows.sunOffset)
    // lookAt gives the light's rotation: local −Z points at the target.
    this.lightQ = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().lookAt(this.offset, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)),
    )
    this.lightQInv = this.lightQ.clone().invert()
    this.extent = CONFIG.shadows.tier[q].extent
  }

  /** Current texel edge length in world metres. */
  get texel(): number {
    return (2 * this.extent) / Math.max(1, this.sun.shadow.mapSize.x)
  }

  setQuality(q: Quality) {
    applyShadowTier(this.sun, q)
    this.extent = CONFIG.shadows.tier[q].extent
  }

  /**
   * Put the shadow focus on (x, z), quantised to whole shadow texels in the
   * light's own basis. Lateral only — the depth along the light is untouched,
   * so the near/far range never pops.
   */
  moveTo(x: number, z: number) {
    const texel = this.texel
    this._v.set(x, 0, z).applyQuaternion(this.lightQInv)
    this._v.x = Math.round(this._v.x / texel) * texel
    this._v.y = Math.round(this._v.y / texel) * texel
    this._v.applyQuaternion(this.lightQ)
    this.sun.target.position.copy(this._v)
    this.sun.position.copy(this._v).add(this.offset)
    this.sun.target.updateMatrixWorld()
  }
}
