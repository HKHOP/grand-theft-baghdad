import * as THREE from 'three'
import { CONFIG } from '../config'

/**
 * Image-based lighting for the whole scene, generated from the same palette
 * the sky dome paints (no external HDRI, nothing downloaded).
 *
 * Why it is needed: glTF car models ship metallic paint, chrome, glass and
 * wheels with `metalness: 1`. A metal BRDF has NO diffuse term — it can only
 * show what it reflects. With no `scene.environment` such materials render
 * black, which is exactly how the new cars looked. A tiny equirectangular
 * sky (zenith blue → warm horizon → sand ground, plus a bright sun blob) run
 * through PMREM gives every metal surface something to reflect.
 */
export function buildEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const tex = skyEnvTexture()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromEquirectangular(tex).texture
  pmrem.dispose()
  tex.dispose()
  return env
}

/** The raw equirectangular sky (kept separate so it can be checked headless). */
export function skyEnvTexture(): THREE.DataTexture {
  const sky = CONFIG.sky
  const W = 96
  const H = 48
  const buf = new Uint8Array(W * H * 4)

  const zenith = new THREE.Color(sky.zenith)
  const horizon = new THREE.Color(sky.horizon)
  const haze = new THREE.Color(sky.haze)
  const ground = new THREE.Color(0x9d8663) // desert sand below the horizon
  const sun = new THREE.Color(sky.sunDisc)
  // Sun position matching World.buildSkyAndSun (high, slightly south-west).
  const sunDir = new THREE.Vector3(90, 160, 55).normalize()

  const c = new THREE.Color()
  const dir = new THREE.Vector3()
  const d = new THREE.Vector3()

  for (let y = 0; y < H; y++) {
    // v = 0 bottom (-Y, straight down) … v = 1 top (+Y, straight up)
    const v = (y + 0.5) / H
    const elevation = (v - 0.5) * Math.PI // -π/2 … +π/2
    for (let x = 0; x < W; x++) {
      const u = (x + 0.5) / W
      const azimuth = u * Math.PI * 2
      // Equirect direction (matches three.js' mapping for reflections).
      const ce = Math.cos(elevation)
      dir.set(Math.sin(azimuth) * ce, Math.sin(elevation), Math.cos(azimuth) * ce)

      if (elevation >= 0) {
        // sky: haze at the horizon → horizon → zenith overhead
        const t = Math.pow(elevation / (Math.PI / 2), 0.55)
        c.copy(haze).lerp(horizon, Math.min(1, t * 2))
        if (t > 0.5) c.lerp(zenith, Math.min(1, (t - 0.5) * 2))
      } else {
        // ground bounce: bright sand fading into a darker under-horizon
        const t = Math.min(1, -elevation / (Math.PI / 2))
        c.copy(horizon).lerp(ground, Math.min(1, t * 2.5))
        c.multiplyScalar(1 - 0.35 * t)
      }

      // Sun disc + a soft halo so highlights have a source.
      d.copy(dir).sub(sunDir)
      const ang = d.length()
      if (ang < 0.5) {
        const k = Math.max(0, 1 - ang / 0.5)
        c.lerp(sun, Math.min(1, k * k * 2.2))
        c.multiplyScalar(1 + 3.2 * k * k)
      }

      const i = (y * W + x) * 4
      // Linear-ish writer: the texture is tagged SRGBColorSpace, so encode.
      const r = c.clone().convertLinearToSRGB()
      buf[i] = Math.min(255, Math.max(0, r.r * 255))
      buf[i + 1] = Math.min(255, Math.max(0, r.g * 255))
      buf[i + 2] = Math.min(255, Math.max(0, r.b * 255))
      buf[i + 3] = 255
    }
  }

  const tex = new THREE.DataTexture(buf, W, H, THREE.RGBAFormat)
  tex.mapping = THREE.EquirectangularReflectionMapping
  tex.colorSpace = THREE.SRGBColorSpace
  tex.magFilter = THREE.LinearFilter
  tex.minFilter = THREE.LinearFilter
  tex.needsUpdate = true
  return tex
}
