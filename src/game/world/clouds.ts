import * as THREE from 'three'
import { CONFIG } from '../config'
import type { Quality } from '../../shared/session'

/**
 * Sky dome + volumetric clouds, tuned to an Iraqi sky: deep blue zenith,
 * pale dusty horizon that matches the world fog, and mostly clear weather
 * with a few flat-based cumulus puffs plus thin high cirrus streaks.
 *
 * The dome is drawn first (no depth write) and follows the active player, so
 * it reads as infinite sky. Clouds are ray-marched through a horizontal
 * density slab: base height + thickness in metres, seeded from 3D-ish fbm
 * noise with a vertical profile that gives a flat, shadowed base and
 * billowing lit tops. A single extra tap toward the sun per step keeps it
 * cheap enough for phones — and quality tiers cut the step count.
 *
 * Everything tunable lives in CONFIG.sky. This module owns no gameplay.
 */

export interface Sky {
  /** Per-frame: keep the dome on the player and drift the clouds. */
  update: (fx: number, fz: number, seconds: number) => void
  /** Step count / detail octaves for the active quality tier. */
  setQuality: (q: Quality) => void
  mesh: THREE.Mesh
}

const DOME_RADIUS = 1800 // smaller than camera far (2400), re-centred every frame

const QUALITY_STEPS: Record<Quality, { steps: number; octaves: number }> = {
  high: { steps: 12, octaves: 5 },
  balanced: { steps: 8, octaves: 4 },
  performance: { steps: 5, octaves: 3 },
}

const VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  // View ray from the eye to this dome vertex: the shader works purely in
  // direction space, so the dome reads as sky at infinity.
  vDir = wp.xyz - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`

const FRAG = /* glsl */`
varying vec3 vDir;

uniform vec3 uSunDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uHaze;
uniform vec3 uSunDisc;
uniform vec3 uCloudLit;
uniform vec3 uCloudShadow;
uniform vec2 uWind;
uniform float uTime;
uniform float uCoverage;
uniform float uCirrus;
uniform float uAltitude;
uniform float uThickness;
uniform float uExtinction;
uniform float uLightAbsorb;
uniform float uLightStep;
uniform float uHazeStrength;
uniform int uSteps;
uniform int uOctaves;

const int MAX_STEPS = 12;
const float CLOUD_SCALE = 0.00042;   // 1 noise cell ~ 2.4 km
const float REACH = 42000.0;         // stop marching far past the horizon

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int oct) {
  float s = 0.0, a = 0.5, norm = 0.0;
  for (int i = 0; i < 5; i++) {
    if (i >= oct) break;
    s += a * vnoise(p);
    norm += a;
    p = p * 2.03 + vec2(11.7, 5.3);
    a *= 0.5;
  }
  return s / max(norm, 1e-4);
}

// --- true 3D noise: a cloud has to billow in Y, not be a 2D footprint
// extruded upward (that reads as stacked boxes, however it is clipped). ---
float hash31(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float vnoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
             mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}

float fbm3(vec3 p, int oct) {
  float s = 0.0, a = 0.5, norm = 0.0;
  for (int i = 0; i < 5; i++) {
    if (i >= oct) break;
    s += a * vnoise3(p);
    norm += a;
    p = p * 2.07 + vec3(11.7, 5.3, 2.9);
    a *= 0.5;
  }
  return s / max(norm, 1e-4);
}

/** Cloud density at a camera-relative point in metres. */
float density(vec3 p) {
  float h = clamp((p.y - uAltitude) / uThickness, 0.0, 1.0);
  // Flat condensation base, rounding off toward the top: hgrad reaches zero
  // at both ends, so the mass closes itself instead of being chopped by the
  // slab bounds.
  float hgrad = smoothstep(0.0, 0.08, h) * (1.0 - h * h * h);
  if (hgrad <= 0.004) return 0.0;

  vec3 q = p * CLOUD_SCALE + vec3(uWind.x, 0.0, uWind.y) * uTime;

  // Shifting the threshold with coverage is what makes Iraq mostly empty:
  // high thresholds mean only the strongest noise cells reach cloud.
  float shape = fbm3(q, uOctaves) * hgrad - mix(0.78, 0.30, uCoverage);
  if (shape <= 0.0) return 0.0;
  // Ragged fringes: a finer 3D noise bites into the contour, and the fade
  // term makes clouds thinner toward their edges instead of solid blocks.
  float er = fbm3(q * 3.1 + 11.7, 2);
  shape -= (1.0 - hgrad) * 0.08 + (er - 0.5) * 0.30;
  return max(shape, 0.0) * 3.6;
}

/** Thin high cirrus streaks on a single flat layer (no march). */
float cirrusField(vec3 ro, vec3 dir) {
  float t = 5200.0 / max(dir.y, 0.02);
  vec2 q = (ro.xz + dir.xz * t) * 0.00022 + uWind * uTime * 2.2;
  // Stretch along the wind axis so the streaks read as high-altitude ice.
  float s = fbm(vec2(q.x * 0.5, q.y * 2.1), 3);
  return smoothstep(0.50, 0.76, s);
}

void main() {
  vec3 dir = normalize(vDir);
  float up = max(dir.y, 0.0);

  // Clear-sky gradient + dust band at the horizon.
  vec3 sky = mix(uZenith, uHorizon, pow(1.0 - up, 3.2));
  sky = mix(sky, uHaze, pow(1.0 - up, 11.0) * uHazeStrength);

  // Sun: tight disc plus a wide warm halo (Iraq sun is harsh and white).
  float sd = max(dot(dir, uSunDir), 0.0);
  sky += uSunDisc * (pow(sd, 5200.0) * 18.0 + pow(sd, 24.0) * 0.18);

  vec3 ro = cameraPosition;
  vec3 col = sky;
  float alpha = 0.0;
  vec3 cloudCol = vec3(0.0);

  if (dir.y > 0.012 && uCoverage > 0.005) {
    float t0 = max((uAltitude - ro.y) / dir.y, 0.0);
    float t1 = min((uAltitude + uThickness - ro.y) / dir.y, REACH);
    // Cheap rejection first: an Iraqi sky is empty most of the time, so test
    // the field at slab mid-height and skip the whole march when the ray
    // clearly misses every cloud (2 octaves instead of uSteps × 5).
    vec3 midQ = (ro + dir * ((t0 + t1) * 0.5)) * CLOUD_SCALE + vec3(uWind.x, 0.0, uWind.y) * uTime;
    if (t1 > t0 && fbm3(midQ, 2) - mix(0.78, 0.30, uCoverage) > -0.04) {
      float dt = (t1 - t0) / float(uSteps);
      // Jitter the first sample by pixel so banding turns into fine grain.
      float jitter = hash21(gl_FragCoord.xy);
      float trans = 1.0;
      for (int i = 0; i < MAX_STEPS; i++) {
        if (i >= uSteps) break;
        vec3 p = ro + dir * (t0 + (float(i) + jitter) * dt);
        float d = density(p);
        if (d > 0.002) {
          // Two taps toward the sun approximate self-shadowing: how much
          // cloud sits between this sample and the sun.
          float tau = (density(p + uSunDir * uLightStep) +
                       0.6 * density(p + uSunDir * (uLightStep * 2.4))) * uExtinction * uLightStep;
          float lit = exp(-tau * uLightAbsorb);
          // Tops catch more light than bases (cheap vertical gradient).
          float h = clamp((p.y - uAltitude) / uThickness, 0.0, 1.0);
          lit *= mix(0.38, 1.1, h);
          float a = 1.0 - exp(-d * uExtinction * dt);
          vec3 tint = mix(uCloudShadow, uCloudLit, lit);
          // Bright rims where the thin edge faces the sun.
          tint += uCloudLit * pow(max(dot(dir, uSunDir), 0.0), 8.0) * 0.3 * (1.0 - lit);
          cloudCol += tint * a * trans;
          alpha += a * trans;
          trans *= 1.0 - a;
          if (trans < 0.03) break;
        }
      }
    }
  }

  // Composite the marched layer over the sky.
  col = col * (1.0 - alpha) + cloudCol;

  // High cirrus on top (also dims the sun disc a little).
  if (dir.y > 0.02 && uCirrus > 0.001) {
    float a = cirrusField(ro, dir) * uCirrus * smoothstep(0.02, 0.22, dir.y);
    col = mix(col, mix(uCloudLit, uHorizon, 0.3), a * 0.85);
  }

  gl_FragColor = vec4(col, 1.0);
  // Same tone map + output encoding as every other material in the scene.
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function buildSky(scene: THREE.Scene, sunDir: THREE.Vector3, quality: Quality): Sky {
  const s = CONFIG.sky
  const geo = new THREE.SphereGeometry(DOME_RADIUS, 24, 16)
  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    uniforms: {
      uSunDir: { value: sunDir.clone().normalize() },
      uZenith: { value: new THREE.Color(s.zenith) },
      uHorizon: { value: new THREE.Color(s.horizon) },
      uHaze: { value: new THREE.Color(s.haze) },
      uSunDisc: { value: new THREE.Color(s.sunDisc) },
      uCloudLit: { value: new THREE.Color(s.cloudLit) },
      uCloudShadow: { value: new THREE.Color(s.cloudShadow) },
      uWind: { value: new THREE.Vector2(s.wind[0], s.wind[1]) },
      uTime: { value: 0 },
      uCoverage: { value: s.coverage },
      uCirrus: { value: s.cirrus },
      uAltitude: { value: s.altitude },
      uThickness: { value: s.thickness },
      uExtinction: { value: s.extinction },
      uLightAbsorb: { value: s.lightAbsorb },
      uLightStep: { value: s.lightStep },
      uHazeStrength: { value: s.hazeStrength },
      uSteps: { value: QUALITY_STEPS[quality].steps },
      uOctaves: { value: QUALITY_STEPS[quality].octaves },
    },
  })

  const mesh = new THREE.Mesh(geo, mat)
  mesh.name = 'sky-dome'
  mesh.frustumCulled = false
  mesh.renderOrder = -1000
  mesh.matrixAutoUpdate = false
  scene.add(mesh)

  return {
    mesh,
    update(fx: number, fz: number, seconds: number) {
      mesh.position.set(fx, 0, fz)
      mesh.updateMatrix()
      mat.uniforms.uTime.value = seconds
    },
    setQuality(q: Quality) {
      mat.uniforms.uSteps.value = QUALITY_STEPS[q].steps
      mat.uniforms.uOctaves.value = QUALITY_STEPS[q].octaves
    },
  }
}
