import * as THREE from 'three'
import { CONFIG } from '../config'
import { applyHeightFog } from '../world/heightFog'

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

const mat = (color: number, roughness = 0.92) =>
  applyHeightFog(new THREE.MeshStandardMaterial({ color, roughness, flatShading: true }))

/** Tapered low-poly limb segment hanging from its pivot (points down -Y). */
function limb(rTop: number, rBottom: number, len: number, material: THREE.Material) {
  const geo = new THREE.CylinderGeometry(rTop, rBottom, len, 10)
  const mesh = new THREE.Mesh(geo, material)
  mesh.position.y = -len / 2
  mesh.castShadow = true
  // rounded joint caps so elbows/knees/shoulders don't show gaps when bent
  const capTop = new THREE.Mesh(new THREE.SphereGeometry(rTop, 10, 8), material)
  capTop.castShadow = true
  const group = new THREE.Group()
  group.add(mesh, capTop)
  return group
}

function ball(r: number, material: THREE.Material, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), material)
  m.scale.set(sx, sy, sz)
  m.castShadow = true
  return m
}

/**
 * Code-built humanoid, ~1.86 m before the bodyScale bake below
 * (~1.26 m in game — see CONFIG.player.bodyScale). Tapered limbs, real spine/neck/head
 * pivots, joint caps, hands/feet/ears/hair — built so animation can
 * lean, twist, crouch and look around like a person, not a swapped
 * box. Plain flat materials for now; the PBR pass later swaps the
 * materials/textures here without touching the rig or animation.
 */
export function buildCharacter(shirtColor = 0x2e7d6b): CharacterRig {
  const skin = mat(0xc68863)
  const shirt = mat(shirtColor)
  const pants = mat(0x39404d)
  const shoe = mat(0x27221e, 0.75)
  const hair = mat(0x1d1713, 1)
  const white = mat(0xe8e2d4)

  const group = new THREE.Group()

  // --- Pelvis / hips ---
  const hips = new THREE.Group()
  hips.position.y = 0.96
  group.add(hips)
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.145, 0.24, 12), pants)
  pelvis.scale.set(1.18, 1, 0.72)
  pelvis.position.y = -0.03
  pelvis.castShadow = true
  hips.add(pelvis)

  // --- Spine / torso ---
  const spine = new THREE.Group()
  spine.position.y = 0.04
  hips.add(spine)
  const chestMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.155, 0.52, 14), shirt)
  chestMesh.scale.set(1.22, 1, 0.66)
  chestMesh.position.y = 0.26
  chestMesh.castShadow = true
  spine.add(chestMesh)
  const shouldersPad = ball(0.19, shirt, 1.24, 0.55, 0.68)
  shouldersPad.position.y = 0.49
  spine.add(shouldersPad)
  const chest = new THREE.Group()
  chest.position.y = 0.26
  spine.add(chest)
  // undershirt peeking at the collar + a waistband line
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.105, 0.07, 12), white)
  collar.position.y = 0.53
  spine.add(collar)

  // --- Neck / head ---
  const neck = new THREE.Group()
  neck.position.y = 0.5
  spine.add(neck)
  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, 0.15, 10), skin)
  neckMesh.position.y = 0.03
  neckMesh.castShadow = true
  neck.add(neckMesh)

  const head = new THREE.Group()
  head.position.y = 0.09
  neck.add(head)
  const skull = ball(0.145, skin, 0.9, 1.16, 0.97)
  skull.position.y = 0.16
  head.add(skull)
  const jaw = ball(0.105, skin, 0.82, 0.8, 0.9)
  jaw.position.set(0, 0.07, 0.015)
  head.add(jaw)
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.153, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), hair)
  hairCap.scale.set(0.93, 1.12, 1.0)
  hairCap.position.set(0, 0.185, -0.014)
  hairCap.castShadow = true
  head.add(hairCap)
  for (const s of [-1, 1] as const) {
    const ear = ball(0.036, skin, 0.55, 1, 0.8)
    ear.position.set(0.132 * s, 0.16, 0)
    head.add(ear)
  }

  // --- Arms: sleeve on the upper arm, skin forearm + hand ---
  const makeArm = (side: 1 | -1) => {
    const shoulder = new THREE.Group()
    shoulder.position.set(0.255 * side, 0.44, 0)
    spine.add(shoulder)
    shoulder.add(limb(0.062, 0.07, 0.16, shirt)) // sleeved upper arm
    const upperSkin = limb(0.052, 0.062, 0.15, skin)
    upperSkin.position.y = -0.14
    shoulder.add(upperSkin)
    const fore = new THREE.Group()
    fore.position.y = -0.3
    shoulder.add(fore)
    fore.add(limb(0.046, 0.056, 0.24, skin))
    const hand = ball(0.052, skin, 0.75, 1.3, 0.95)
    hand.position.y = -0.31
    fore.add(hand)
    const handAnchor = new THREE.Group()
    handAnchor.position.y = -0.31
    fore.add(handAnchor)
    return { shoulder, fore, handAnchor }
  }

  // --- Legs: tapered trousers + shoes with toes pointing +Z ---
  const makeLeg = (side: 1 | -1) => {
    const hip = new THREE.Group()
    hip.position.set(0.115 * side, -0.06, 0)
    hips.add(hip)
    hip.add(limb(0.088, 0.072, 0.44, pants)) // thigh
    const shin = new THREE.Group()
    shin.position.y = -0.46
    hip.add(shin)
    shin.add(limb(0.062, 0.05, 0.38, pants)) // shin / trouser leg
    // Ankle pivot at the wrist of the foot: the shoe hangs from here and
    // can pitch independently of the shin (sole stays flat on the ground
    // during high-knee steps instead of tilting with the calf).
    const ankle = new THREE.Group()
    ankle.position.set(0, -0.405, 0)
    shin.add(ankle)
    const shoeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.075, 0.27), shoe)
    shoeMesh.position.set(0, 0, 0.05)
    shoeMesh.castShadow = true
    ankle.add(shoeMesh)
    const toe = ball(0.055, shoe, 1.05, 0.65, 1.1)
    toe.position.set(0, -0.01, 0.175)
    ankle.add(toe)
    const footAnchor = new THREE.Group()
    footAnchor.position.set(0, 0, 0.05)
    ankle.add(footAnchor)
    return { hip, shin, ankle, footAnchor }
  }

  const aL = makeArm(-1), aR = makeArm(1)
  const lL = makeLeg(-1), lR = makeLeg(1)

  // Bake CONFIG.player.bodyScale into the rig: every joint position and
  // every mesh extends in scaled metres, so the animation math in
  // Character.ts (which mixes rig-local lengths with world ground heights)
  // stays consistent in the scaled space. Scaling the root group instead
  // would desync those calculations. See config.ts for why 0.68.
  const S = CONFIG.player.bodyScale
  if (S !== 1) {
    group.traverse((o) => {
      o.position.multiplyScalar(S)
      if (o instanceof THREE.Mesh) o.geometry.scale(S, S, S)
    })
  }

  // Cast AND receive: meshes set castShadow individually, but receive was
  // never set anywhere, so the avatar stayed fully lit standing under a
  // bridge/building shadow. One pass over the finished rig covers every
  // body part (anchors are Groups and are skipped).
  group.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.castShadow = true
      o.receiveShadow = true
    }
  })

  return {
    group, hips, spine, torso: spine, neck, head, chest,
    armL: aL.shoulder, armR: aR.shoulder, foreL: aL.fore, foreR: aR.fore,
    handL: aL.handAnchor, handR: aR.handAnchor,
    legL: lL.hip, legR: lR.hip, shinL: lL.shin, shinR: lR.shin,
    ankleL: lL.ankle, ankleR: lR.ankle,
    footL: lL.footAnchor, footR: lR.footAnchor,
  }
}
