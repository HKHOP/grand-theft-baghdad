import * as THREE from 'three'
import { applyHeightFog } from '../world/heightFog'

/**
 * Procedural materials for the character model. All textures are
 * generated here as DataTextures (no external assets, no DOM canvas —
 * the headless harness imports this file in plain node). Grayscale
 * weave/twill/strands patterns are multiplied by the material colour,
 * so one shared texture serves every shirt colour / remote avatar.
 * Textures are cached module-wide; only materials are per-character.
 */

function mulberry(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Painter = (x: number, y: number, r: () => number) => number

function makeTexture(size: number, seed: number, painter: Painter, srgb: boolean, repeat = 2) {
  const rand = mulberry(seed)
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const v = Math.max(0, Math.min(255, Math.round(painter(x, y, rand))))
      const i = (y * size + x) * 4
      data[i] = data[i + 1] = data[i + 2] = v
      data[i + 3] = 255
    }
  }
  const tex = new THREE.DataTexture(data, size, size)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeat, repeat)
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace
  tex.magFilter = THREE.LinearFilter
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.needsUpdate = true
  return tex
}

// --- Painters (grayscale value fields) ---

/** Woven cloth: alternating warp/weft threads + fibre noise. */
const weave: Painter = (x, y, r) => {
  const warp = (Math.floor(x / 2) % 2 === 0) ? 14 : -14
  const weft = (Math.floor(y / 2) % 2 === 0) ? 10 : -10
  const wrinkle = Math.sin(y * 0.11 + Math.sin(x * 0.05) * 2) * 7
  return 205 + warp + weft + wrinkle + (r() - 0.5) * 22
}
/** Denim twill: diagonal ribs running one way + faded blotches. */
const denim: Painter = (x, y, r) => {
  const rib = Math.sin((x + y) * 1.7) * 26
  const fade = Math.sin(x * 0.03) * Math.cos(y * 0.025) * 16
  return 185 + rib + fade + (r() - 0.5) * 30
}
/** Skin: fine pore speckle over a soft blotch field. */
const skinNoise: Painter = (x, y, r) => {
  const blotch = Math.sin(x * 0.045) * Math.cos(y * 0.05) * 8
  const pore = r() < 0.06 ? -28 : (r() - 0.5) * 12
  return 222 + blotch + pore
}
/** Hair: vertical strands of varying value + slight wave. */
const hairStrands: Painter = (x, y, r) => {
  const strand = Math.sin(x * 2.1 + Math.sin(y * 0.3) * 1.4) * 34
  return 150 + strand + (r() - 0.5) * 46
}
/** Leather: creased cellular blotches. */
const leather: Painter = (x, y, r) => {
  const cell = Math.sin(x * 0.32) * Math.cos(y * 0.29) * 14 + Math.sin((x + y) * 0.09) * 12
  return 195 + cell + (r() - 0.5) * 34
}
/** Rib knit (cuffs, collar, socks): horizontal ribs. */
const ribKnit: Painter = (x, y, r) => 200 + Math.sin(y * 1.9) * 30 + (r() - 0.5) * 16

interface TexPair { map: THREE.Texture; bump: THREE.Texture }
function texPair(size: number, seed: number, painter: Painter, repeat = 2): TexPair {
  return {
    map: makeTexture(size, seed, painter, true, repeat),
    bump: makeTexture(size, seed + 777, painter, false, repeat),
  }
}

let cache: Record<string, TexPair> | null = null
function textures() {
  if (!cache) {
    cache = {
      weave: texPair(256, 11, weave, 3),
      denim: texPair(256, 23, denim, 2),
      skin: texPair(256, 37, skinNoise, 2),
      hair: texPair(256, 53, hairStrands, 2),
      leather: texPair(256, 71, leather, 2),
      rib: texPair(128, 97, ribKnit, 3),
    }
  }
  return cache
}

export interface CharacterMaterials {
  skin: THREE.Material
  skinShadow: THREE.Material
  lip: THREE.Material
  mouthDark: THREE.Material
  nail: THREE.Material
  eyeWhite: THREE.Material
  iris: THREE.Material
  pupil: THREE.Material
  hair: THREE.Material
  shirt: THREE.Material
  shirtDark: THREE.Material
  undershirt: THREE.Material
  pants: THREE.Material
  pantsDark: THREE.Material
  belt: THREE.Material
  buckle: THREE.Material
  button: THREE.Material
  shoeUpper: THREE.Material
  shoeDark: THREE.Material
  sole: THREE.Material
  midsole: THREE.Material
  lace: THREE.Material
  sock: THREE.Material
  stitch: THREE.Material
}

function std(opts: THREE.MeshStandardMaterialParameters) {
  return applyHeightFog(new THREE.MeshStandardMaterial(opts))
}

export function createCharacterMaterials(shirtColor: number): CharacterMaterials {
  const t = textures()
  const shirtCol = new THREE.Color(shirtColor)
  const shirtDarkCol = shirtCol.clone().multiplyScalar(0.68)
  const shoeCol = new THREE.Color(0x4a3421) // worn brown leather
  return {
    skin: std({ color: 0xc68863, map: t.skin.map, bumpMap: t.skin.bump, bumpScale: 0.6, roughness: 0.62 }),
    skinShadow: std({ color: 0xa96f4e, map: t.skin.map, bumpMap: t.skin.bump, bumpScale: 0.6, roughness: 0.7 }),
    lip: std({ color: 0x9a6053, roughness: 0.45 }),
    mouthDark: std({ color: 0x4a2b24, roughness: 0.8 }),
    nail: std({ color: 0xc99271, roughness: 0.4 }),
    eyeWhite: std({ color: 0xf2ede2, roughness: 0.18 }),
    iris: std({ color: 0x3d2413, roughness: 0.25 }),
    pupil: std({ color: 0x0d0a08, roughness: 0.12 }),
    hair: std({ color: 0x241a12, map: t.hair.map, bumpMap: t.hair.bump, bumpScale: 1.4, roughness: 0.92 }),
    shirt: std({ color: shirtCol, map: t.weave.map, bumpMap: t.weave.bump, bumpScale: 1.1, roughness: 0.94 }),
    shirtDark: std({ color: shirtDarkCol, map: t.weave.map, bumpMap: t.weave.bump, bumpScale: 1.1, roughness: 0.96 }),
    undershirt: std({ color: 0xe9e2d2, map: t.weave.map, bumpMap: t.weave.bump, bumpScale: 0.8, roughness: 0.95, side: THREE.DoubleSide }),
    pants: std({ color: 0x49536b, map: t.denim.map, bumpMap: t.denim.bump, bumpScale: 1.2, roughness: 0.97 }),
    pantsDark: std({ color: 0x363f52, map: t.denim.map, bumpMap: t.denim.bump, bumpScale: 1.2, roughness: 0.97 }),
    belt: std({ color: 0x3a2a1c, map: t.leather.map, bumpMap: t.leather.bump, bumpScale: 0.9, roughness: 0.72 }),
    buckle: std({ color: 0xb9b3a6, metalness: 0.85, roughness: 0.38 }),
    button: std({ color: 0x2b2018, roughness: 0.5 }),
    shoeUpper: std({ color: shoeCol, map: t.leather.map, bumpMap: t.leather.bump, bumpScale: 1.0, roughness: 0.66 }),
    shoeDark: std({ color: shoeCol.clone().multiplyScalar(0.72), map: t.leather.map, bumpMap: t.leather.bump, bumpScale: 1.0, roughness: 0.6 }),
    sole: std({ color: 0x211d1a, roughness: 0.94 }),
    midsole: std({ color: 0xd9d0ba, roughness: 0.8 }),
    lace: std({ color: 0xe4dbc4, map: t.rib.bump, bumpMap: t.rib.bump, bumpScale: 0.7, roughness: 0.9 }),
    sock: std({ color: 0x333b4a, map: t.rib.map, bumpMap: t.rib.bump, bumpScale: 1.0, roughness: 0.96 }),
    stitch: std({ color: 0x1e1a16, roughness: 0.9 }),
  }
}
