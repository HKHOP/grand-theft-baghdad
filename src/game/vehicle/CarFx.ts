/**
 * Car damage + explosion effects: smoke from a wounded car, flames from a
 * burning one, and the full fireball when it goes up.
 *
 * Two pooled point-sprite systems (soft round particles, one additive for
 * fire/sparks, one alpha-blended for smoke) with a tiny shader so every
 * particle carries its own size, colour and alpha. Nothing is allocated per
 * frame: the pools are fixed arrays and the draw range just grows/shrinks.
 *
 * An explosion is: a bright flash light, a fast expanding fireball, a ring of
 * sparks, a slow rising smoke column that outlives the fire, and a rolling
 * orange glow inside the wreck.
 */
import * as THREE from 'three'
import { CONFIG } from '../config'

interface Particle {
  x: number; y: number; z: number
  vx: number; vy: number; vz: number
  life: number
  max: number
  s0: number; s1: number
  r0: number; g0: number; b0: number; a0: number
  r1: number; g1: number; b1: number; a1: number
  drag: number
  rise: number
  live: boolean
}

const VERT = `
attribute float aSize;
attribute vec4 aColor;
varying vec4 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * (420.0 / max(0.001, -mv.z));
  gl_Position = projectionMatrix * mv;
}`
const FRAG = `
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.12, d);
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
}`

class Pool {
  readonly points: THREE.Points
  private parts: Particle[] = []
  private pos: Float32Array
  private col: Float32Array
  private size: Float32Array
  private geo: THREE.BufferGeometry
  private next = 0

  constructor(scene: THREE.Scene, private capacity: number, additive: boolean) {
    for (let i = 0; i < capacity; i++) {
      this.parts.push({
        x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, s0: 1, s1: 1,
        r0: 1, g0: 1, b0: 1, a0: 1, r1: 1, g1: 1, b1: 1, a1: 0, drag: 1, rise: 0, live: false,
      })
    }
    this.pos = new Float32Array(capacity * 3)
    this.col = new Float32Array(capacity * 4)
    this.size = new Float32Array(capacity)
    this.geo = new THREE.BufferGeometry()
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3))
    this.geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 4))
    this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1))
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6)
    this.geo.setDrawRange(0, capacity)
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    })
    this.points = new THREE.Points(this.geo, mat)
    this.points.frustumCulled = false
    this.points.renderOrder = additive ? 4 : 3
    scene.add(this.points)
  }

  /** Free a slot (ring buffer: the oldest live one is recycled when full). */
  spawn(p: Omit<Particle, 'live'>): Particle {
    let slot = -1
    for (let i = 0; i < this.capacity; i++) {
      const idx = (this.next + i) % this.capacity
      if (!this.parts[idx].live) { slot = idx; break }
    }
    if (slot < 0) slot = this.next % this.capacity
    this.next = (slot + 1) % this.capacity
    const t = this.parts[slot]
    Object.assign(t, p, { live: true })
    return t
  }

  update(dt: number) {
    let alive = 0
    for (let i = 0; i < this.capacity; i++) {
      const p = this.parts[i]
      if (!p.live) continue
      p.life += dt
      if (p.life >= p.max) { p.live = false; continue }
      p.vy += p.rise * dt
      const k = Math.exp(-p.drag * dt)
      p.vx *= k; p.vz *= k
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt
      const u = p.life / p.max
      const i3 = i * 3, i4 = i * 4
      this.pos[i3] = p.x; this.pos[i3 + 1] = p.y; this.pos[i3 + 2] = p.z
      this.col[i4] = p.r0 + (p.r1 - p.r0) * u
      this.col[i4 + 1] = p.g0 + (p.g1 - p.g0) * u
      this.col[i4 + 2] = p.b0 + (p.b1 - p.b0) * u
      this.col[i4 + 3] = p.a0 + (p.a1 - p.a0) * u
      this.size[i] = p.s0 + (p.s1 - p.s0) * u
      alive++
    }
    this.geo.setDrawRange(0, this.capacity)
    ;(this.geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true
    ;(this.geo.getAttribute('aColor') as THREE.BufferAttribute).needsUpdate = true
    ;(this.geo.getAttribute('aSize') as THREE.BufferAttribute).needsUpdate = true
    this.points.visible = alive > 0
  }

  dispose() {
    this.points.removeFromParent()
    this.geo.dispose()
    ;(this.points.material as THREE.Material).dispose()
  }
}

interface Burner {
  x: number; y: number; z: number
  smoke: number
  fire: number
  acc: number
  fAcc: number
}

export class CarFx {
  private fire: Pool
  private smoke: Pool
  private light: THREE.PointLight
  private lightLife = 0
  private lightMax = 1
  private lightPower = 0

  constructor(private scene: THREE.Scene) {
    this.fire = new Pool(scene, 420, true)
    this.smoke = new Pool(scene, 420, false)
    this.light = new THREE.PointLight(0xffb257, 0, 60, 2)
    this.light.position.set(0, -100, 0)
    scene.add(this.light)
  }

  /** Smoke / flame trail for one wounded or burning car. */
  private burn(b: Burner, dt: number) {
    const E = CONFIG.car.explosion
    if (b.smoke > 0) {
      b.acc += dt * (6 + b.smoke * 22)
      while (b.acc >= 1) {
        b.acc -= 1
        const r = 0.35
        this.smoke.spawn({
          x: b.x + (Math.random() - 0.5) * r, y: b.y + 0.1, z: b.z + (Math.random() - 0.5) * r,
          vx: (Math.random() - 0.5) * 0.7, vy: 1.1 + Math.random() * 1.3, vz: (Math.random() - 0.5) * 0.7,
          life: 0, max: 1.5 + Math.random() * 1.6,
          s0: 0.45, s1: 1.8 + b.smoke * 1.6,
          r0: 0.22, g0: 0.21, b0: 0.2, a0: 0.16 + b.smoke * 0.4,
          r1: 0.5, g1: 0.5, b1: 0.52, a1: 0,
          drag: 0.9, rise: 1.1,
        })
      }
    }
    if (b.fire > 0) {
      b.fAcc += dt * (18 + b.fire * 46)
      while (b.fAcc >= 1) {
        b.fAcc -= 1
        const r = 0.5
        this.fire.spawn({
          x: b.x + (Math.random() - 0.5) * r, y: b.y + 0.05, z: b.z + (Math.random() - 0.5) * r,
          vx: (Math.random() - 0.5) * 1.4, vy: 1.6 + Math.random() * 2.2, vz: (Math.random() - 0.5) * 1.4,
          life: 0, max: 0.34 + Math.random() * 0.4,
          s0: 0.5 + Math.random() * 0.3, s1: 0.16,
          r0: 1, g0: 0.72, b0: 0.24, a0: 0.9,
          r1: 0.95, g1: 0.16, b1: 0.05, a1: 0,
          drag: 1.6, rise: 2.4,
        })
      }
    }
  }

  /** Track a car's engine bay: smoke / fire levels come from its health. */
  updateCar(dt: number, x: number, y: number, z: number, smoke: number, fire: number, burner: Burner) {
    burner.x = x; burner.y = y; burner.z = z
    burner.smoke = smoke
    burner.fire = fire
    if (smoke > 0 || fire > 0) this.burn(burner, dt)
  }

  newBurner(): Burner {
    return { x: 0, y: 0, z: 0, smoke: 0, fire: 0, acc: Math.random(), fAcc: Math.random() }
  }

  /** Windscreen burst: a puff of glass shards flying forward and falling. */
  shatter(x: number, y: number, z: number, count = 30) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const el = -0.2 + Math.random() * 1.4
      const sp = 2 + Math.random() * 9
      this.fire.spawn({
        x: x + (Math.random() - 0.5) * 0.7, y: y + (Math.random() - 0.5) * 0.4, z: z + (Math.random() - 0.5) * 0.7,
        vx: Math.cos(a) * sp, vy: el * sp, vz: Math.sin(a) * sp,
        life: 0, max: 0.45 + Math.random() * 0.6,
        s0: 0.16 + Math.random() * 0.1, s1: 0.04,
        r0: 0.82, g0: 0.93, b0: 1, a0: 0.95,
        r1: 0.7, g1: 0.82, b1: 0.92, a1: 0,
        drag: 0.5, rise: -11, // glass falls
      })
    }
  }

  /** The whole fireball. `power` scales the blast (1 = a normal car). */
  explode(x: number, y: number, z: number, power = 1) {
    const E = CONFIG.car.explosion
    // --- fireball: a fast bright core that cools into smoke ---------------
    for (let i = 0; i < 90 * power; i++) {
      const a = Math.random() * Math.PI * 2
      const up = Math.random()
      const sp = (2 + Math.random() * 9) * power
      this.fire.spawn({
        x: x + Math.cos(a) * 0.3 * Math.random(), y: y + 0.25 + up * 0.6, z: z + Math.sin(a) * 0.3 * Math.random(),
        vx: Math.cos(a) * sp, vy: up * sp * 0.8 + 1.5, vz: Math.sin(a) * sp,
        life: 0, max: 0.45 + Math.random() * 0.75,
        s0: 1.5 + Math.random() * 1.6, s1: 0.5 + Math.random() * 0.7,
        r0: 1, g0: 0.9, b0: 0.62, a0: 1,
        r1: 1, g1: 0.22, b1: 0.04, a1: 0,
        drag: 2.4, rise: 2.2,
      })
    }
    // --- sparks ------------------------------------------------------------
    for (let i = 0; i < 70; i++) {
      const a = Math.random() * Math.PI * 2
      const el = Math.random() * 1.2
      const sp = 8 + Math.random() * 22
      this.fire.spawn({
        x, y: y + 0.4, z,
        vx: Math.cos(a) * sp, vy: el * sp, vz: Math.sin(a) * sp,
        life: 0, max: 0.5 + Math.random() * 0.9,
        s0: 0.22, s1: 0.05,
        r0: 1, g0: 0.85, b0: 0.45, a0: 1,
        r1: 1, g1: 0.3, b1: 0.1, a1: 0,
        drag: 0.7, rise: -9, // gravity pulls the sparks down
      })
    }
    // --- smoke column that outlives the fire -------------------------------
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = 1 + Math.random() * 5
      this.smoke.spawn({
        x: x + Math.cos(a) * 0.6, y: y + 0.4 + Math.random() * 1.2, z: z + Math.sin(a) * 0.6,
        vx: Math.cos(a) * sp, vy: 2.5 + Math.random() * 4.5, vz: Math.sin(a) * sp,
        life: 0, max: E.smokeSeconds * (0.4 + Math.random() * 0.6),
        s0: 1.2, s1: 6 + Math.random() * 5,
        r0: 0.2, g0: 0.19, b0: 0.19, a0: 0.5,
        r1: 0.42, g1: 0.42, b1: 0.44, a1: 0,
        drag: 0.55, rise: 1.4,
      })
    }
    // --- flash -------------------------------------------------------------
    this.light.position.set(x, y + 1.2, z)
    this.lightPower = 2600 * power
    this.lightMax = E.flashSeconds * 2
    this.lightLife = this.lightMax
  }

  update(dt: number) {
    this.fire.update(dt)
    this.smoke.update(dt)
    if (this.lightLife > 0) {
      this.lightLife -= dt
      const u = Math.max(0, this.lightLife / this.lightMax)
      this.light.intensity = this.lightPower * u * u
      if (this.lightLife <= 0) { this.light.intensity = 0; this.light.position.set(0, -100, 0) }
    }
  }

  dispose() {
    this.fire.dispose()
    this.smoke.dispose()
    this.light.removeFromParent()
  }
}
