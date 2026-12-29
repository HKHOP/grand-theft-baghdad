import * as THREE from 'three'
import { CONFIG } from '../config'

/**
 * Volumetric-style height fog (Unreal exponential height fog, analytic
 * single integral per fragment) injected into MeshStandardMaterials via
 * onBeforeCompile. Fog density is highest at the ground plane and falls
 * off with altitude, and the ray integral accounts for the camera looking
 * up/down through thinner/thicker air — so valleys and the river channel
 * fill with haze while rooftops and the sky stay clearer, unlike the old
 * flat THREE.Fog distance ramp. A mild forward-scattering tint toward the
 * sun sells the volume when looking sunward.
 *
 * One shared uniforms object: retune density live via setHeightFogDensity.
 * Every standard material the world renders with must go through
 * applyHeightFog (plainMat covers most; terrain/roads/water/character
 * patch their own singletons). Sky/cloud ShaderMaterials are exempt —
 * they ARE the atmosphere.
 */
export const heightFogUniforms = {
  uHeightFogDensity: { value: 0.00135 },
  uHeightFogColor: { value: new THREE.Color(CONFIG.sky.horizon) },
  uHeightFogFalloff: { value: 0.018 },
  uHeightFogBase: { value: CONFIG.world.seaLevel },
  // Direction TO the sun, matching World.buildSkyAndSun's static offset.
  uHeightFogSunDir: { value: new THREE.Vector3(90, 160, 55).normalize() },
  uHeightFogSunTint: { value: 0.35 },
}

export function setHeightFogDensity(density: number): void {
  heightFogUniforms.uHeightFogDensity.value = density
}

const VERT_HEAD = /* glsl */ `
#include <common>
varying vec3 vHeightFogWorldPos;
`
const VERT_WORLD = /* glsl */ `
#include <project_vertex>
{
  vec4 hfWP = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    hfWP = instanceMatrix * hfWP;
  #endif
  vHeightFogWorldPos = ( modelMatrix * hfWP ).xyz;
}
`
const FRAG_HEAD = /* glsl */ `
#include <common>
varying vec3 vHeightFogWorldPos;
uniform float uHeightFogDensity;
uniform vec3 uHeightFogColor;
uniform float uHeightFogFalloff;
uniform float uHeightFogBase;
uniform vec3 uHeightFogSunDir;
uniform float uHeightFogSunTint;
`
// Runs where fog_fragment ran (after output colour conversion): blend in
// output space, like three's own fog.
const FRAG_FOG = /* glsl */ `
#include <fog_fragment>
{
  vec3 hfVec = vHeightFogWorldPos - cameraPosition;
  float hfDist = length( hfVec );
  vec3 hfDir = hfDist > 1e-4 ? hfVec / hfDist : vec3( 0.0, -1.0, 0.0 );
  // Density at the camera, falling off exponentially with height above base.
  float hfD0 = uHeightFogDensity * exp( - uHeightFogFalloff * max( cameraPosition.y - uHeightFogBase, 0.0 ) );
  float hfIntegral;
  if ( abs( hfDir.y ) < 1e-3 ) {
    hfIntegral = hfD0 * hfDist;
  } else {
    // ∫0..dist D·exp(-k·(y0 + dir.y·t)) dt, evaluated analytically.
    hfIntegral = hfD0 * ( 1.0 - exp( - uHeightFogFalloff * hfDir.y * hfDist ) ) / ( uHeightFogFalloff * hfDir.y );
  }
  float hfFactor = 1.0 - exp( - max( hfIntegral, 0.0 ) );
  float hfSun = pow( max( dot( hfDir, uHeightFogSunDir ), 0.0 ), 3.0 );
  vec3 hfColor = uHeightFogColor * ( 1.0 + uHeightFogSunTint * hfSun );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, hfColor, clamp( hfFactor, 0.0, 1.0 ) );
}
`

/** Patch a MeshStandardMaterial with height fog. Returns the material. */
export function applyHeightFog<T extends THREE.MeshStandardMaterial>(mat: T): T {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, heightFogUniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', VERT_HEAD)
      .replace('#include <project_vertex>', VERT_WORLD)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', FRAG_HEAD)
      .replace('#include <fog_fragment>', FRAG_FOG)
  }
  // All patched materials share this key; three's other program-cache
  // parameters (vertex colours, instancing, …) still differentiate them.
  mat.customProgramCacheKey = () => 'heightfog-v1'
  return mat
}
