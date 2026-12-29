import * as THREE from 'three'
import { CONFIG } from '../config'
import { createCharacterMaterials } from './materials'
import { buildPelvis, buildTorso } from './torso'
import { buildHead, buildNeck } from './head'
import { buildArm, buildLeg } from './limbs'
import { mergeRigMeshes } from './mergeRig'

export interface CharacterRig {
  group: THREE.Group // origin at the FEET
  hips: THREE.Group // pelvis pivot — weight shift / slope roll applied here
  spine: THREE.Group // torso pivot — lean, twist, breathing
  torso: THREE.Group // alias of spine (kept for existing callers)
  neck: THREE.Group
  head: THREE.Group
  chest: THREE.Group // empty anchor at chest centre (collision)
  armL: THREE.Group; armR: THREE.Group
  foreL: THREE.Group; foreR: THREE.Group
  handL: THREE.Group; handR: THREE.Group // collision anchors at the hands
  legL: THREE.Group; legR: THREE.Group
  shinL: THREE.Group; shinR: THREE.Group
  ankleL: THREE.Group; ankleR: THREE.Group // ankle pivots — keep the sole flat on the ground
  footL: THREE.Group; footR: THREE.Group // collision anchors at the shoes
}

/**
 * Detailed code-built humanoid (~1.86 m before the bodyScale bake,
 * ~1.26 m in game). The MESHES were upgraded — shaped head with face,
 * hair, real hands and shoes, clothed torso/legs (see head.ts,
 * torso.ts, limbs.ts, hands.ts, shoes.ts, materials.ts) — but every
 * pivot, anchor and limb length is exactly the old rig's, so
 * Character.ts animation, bodyCollision.ts segments and foot
 * planting are untouched (visuals swap only, per AGENTS.md). All
 * geometry/textures are generated here; no external assets.
 */
export function buildCharacter(shirtColor = 0x2e7d6b): CharacterRig {
  const m = createCharacterMaterials(shirtColor)

  const group = new THREE.Group()

  // --- Pelvis / hips ---
  const hips = new THREE.Group()
  hips.position.y = 0.96
  group.add(hips)
  hips.add(buildPelvis(m))

  // --- Spine / torso ---
  const spine = buildTorso(m)
  spine.position.y = 0.04
  hips.add(spine)
  const chest = new THREE.Group()
  chest.position.y = 0.26
  spine.add(chest)

  // --- Neck / head ---
  const neck = new THREE.Group()
  neck.position.y = 0.5
  spine.add(neck)
  neck.add(buildNeck(m))
  const head = buildHead(m)
  head.position.y = 0.09
  neck.add(head)

  // --- Arms & legs (pivots added inside the builders) ---
  const aL = buildArm(m, -1, spine), aR = buildArm(m, 1, spine)
  const lL = buildLeg(m, -1, hips), lR = buildLeg(m, 1, hips)

  // Bake CONFIG.player.bodyScale into the rig: every joint position and
  // every mesh extends in scaled metres, so the animation math in
  // Character.ts (which mixes rig-local lengths with world ground heights)
  // stays consistent in the scaled space. Scaling the root group instead
  // would desync those calculations. See config.ts for why 0.68.
  // Shared geometries (none today, but cheap insurance) scale only once.
  const S = CONFIG.player.bodyScale
  if (S !== 1) {
    const scaled = new Set<THREE.BufferGeometry>()
    group.traverse((o) => {
      o.position.multiplyScalar(S)
      if (o instanceof THREE.Mesh && !scaled.has(o.geometry)) {
        scaled.add(o.geometry)
        o.geometry.scale(S, S, S)
      }
    })
  }

  // Cast AND receive: meshes set castShadow individually, but receive was
  // never set anywhere, so the avatar stayed fully lit standing under a
  // bridge/building shadow. Tiny facial features (userData.noCast) receive
  // without casting speckle onto the face.
  group.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.castShadow = !o.userData.noCast
      o.receiveShadow = true
    }
  })

  // Collapse the ~190 detail parts into one mesh per (animated pivot,
  // material, shadow flag) — keeps draw calls per avatar low for
  // phones and multiplayer lobbies. Pivots/anchors keep their exact
  // transforms, so animation, collision and netcode are unchanged.
  mergeRigMeshes(
    group,
    [group, hips, spine, neck, head, aL.shoulder, aR.shoulder, aL.fore, aR.fore,
      aL.handAnchor, aR.handAnchor, lL.hip, lR.hip, lL.shin, lR.shin,
      lL.ankle, lR.ankle, lL.footAnchor, lR.footAnchor],
    [hips, spine, chest, neck, head, aL.shoulder, aR.shoulder, aL.fore, aR.fore,
      aL.handAnchor, aR.handAnchor, lL.hip, lR.hip, lL.shin, lR.shin,
      lL.ankle, lR.ankle, lL.footAnchor, lR.footAnchor],
  )

  return {
    group, hips, spine, torso: spine, neck, head, chest,
    armL: aL.shoulder, armR: aR.shoulder, foreL: aL.fore, foreR: aR.fore,
    handL: aL.handAnchor, handR: aR.handAnchor,
    legL: lL.hip, legR: lR.hip, shinL: lL.shin, shinR: lR.shin,
    ankleL: lL.ankle, ankleR: lR.ankle,
    footL: lL.footAnchor, footR: lR.footAnchor,
  }
}
