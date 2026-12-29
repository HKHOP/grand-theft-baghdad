import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { CONFIG } from '../config'
import carUrl from '../assets/car/charger.glb?url'

/**
 * The Dodge Charger SRT Hellcat rig, built once from the GLB and shared by
 * every car instance (geometry/materials are cloned per instance through
 * Object3D.clone(), which keeps the sub-part pivots intact).
 *
 * Car-local axes: +Z forward, +X left, +Y up, origin on the ground midway
 * between the wheels. The GLB ships the parts as flat siblings all sharing
 * the model origin — a door or a wheel parented straight to the root would
 * swing around the middle of the car, so every articulated part is
 * re-pivoted here at its real hinge:
 *
 *   root                         world placement (position + yaw)
 *    ├ tilt                      body roll / pitch (suspension feel)
 *    │   ├ body                  shell
 *    │   ├ doorPivot             at the front hinge → rotation.y opens
 *    │   ├ steerPivot → steerSpin at the wheel centre, +Z = steering axis
 *    │   └ seatAnchor            the driver's rig root is parented HERE
 *    └ wheelFL/FR/LR/RR          steer (front only) → spin → tyre mesh
 */
/** The lamp materials of one car (private copies — see collectLights). */
export interface CarLights {
  /** Rear cluster: tail lamps + brake lights (red). */
  brake: THREE.MeshStandardMaterial[]
  /** Headlights (warm white) — off until a day/night cycle turns them on. */
  head: THREE.MeshStandardMaterial[]
}

export interface CarRig {
  root: THREE.Group
  tilt: THREE.Group
  door: THREE.Group // rotation.y = door angle (0 closed, config.doorOpen open)
  steer: THREE.Group // rotation.z = steering wheel angle about its own axis
  seat: THREE.Group // driver anchor (the character rig is parented here)
  wheels: Array<{ pivot: THREE.Group; spin: THREE.Group; front: boolean }>
  /** Hand positions on the steering rim, car-local (10-and-2). */
  gripL: THREE.Vector3
  gripR: THREE.Vector3
  /** The dash start button, car-local. */
  starter: THREE.Vector3
  /** Lamp materials whose emissive the sim drives (see Car.syncRig). */
  lights: CarLights
  dispose: () => void
}

const BRAKE_EMISSIVE = new THREE.Color(1, 0.055, 0.02)
const HEAD_EMISSIVE = new THREE.Color(1, 0.93, 0.79)

/**
 * Find the lamp meshes in a car and collect their materials. With
 * `privateCopies` the materials are cloned first — the GLB's lamp
 * materials are shared by every clone of the rig, so without this one
 * car's brake lights would light up every other car too.
 */
function collectLights(root: THREE.Object3D, privateCopies: boolean): CarLights {
  const brakeNames = new Set(CONFIG.car.lights.brake)
  const headNames = new Set(CONFIG.car.lights.head)
  const copies = new Map<THREE.Material, THREE.MeshStandardMaterial>()
  const lights: CarLights = { brake: [], head: [] }
  root.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    mats.forEach((m, i) => {
      const name = m.name
      const group = brakeNames.has(name) ? 'brake' : headNames.has(name) ? 'head' : null
      if (!group) return
      let mat = m as THREE.MeshStandardMaterial
      if (privateCopies) {
        let c = copies.get(m)
        if (!c) { c = mat.clone(); copies.set(m, c) }
        mat = c
        if (Array.isArray(mesh.material)) mesh.material[i] = mat
        else mesh.material = mat
      }
      if (!lights[group].includes(mat)) {
        mat.emissive = (group === 'brake' ? BRAKE_EMISSIVE : HEAD_EMISSIVE).clone()
        mat.emissiveIntensity = 0 // the sim turns them on
        lights[group].push(mat)
      }
    })
  })
  return lights
}

/** Private lamp materials for a cloned car root (see collectLights). */
export function cloneCarLights(root: THREE.Object3D): CarLights {
  return collectLights(root, true)
}

/** Geometry + materials that every clone shares (kept for dispose()). */
interface Shared {
  geometries: THREE.BufferGeometry[]
  materials: THREE.Material[]
  template: CarRig
}

let shared: Promise<Shared> | null = null

/**
 * Assemble the rig from a loaded GLB scene. Pure geometry work on a plain
 * Object3D, so the headless harness can feed it a parsed GLB and check every
 * pivot (scripts/test-car.mjs) without a browser.
 */
export function buildCarRig(src: THREE.Object3D): {
  rig: CarRig
  geometries: THREE.BufferGeometry[]
  materials: THREE.Material[]
} {
  {
    // Grab every named part BEFORE detaching any of them — a detached
    // object is no longer reachable with getObjectByName().
    const parts: Record<string, THREE.Object3D> = {}
    for (const name of ['body', 'door_lf', 'steering', 'wheel_lf', 'wheel_rf', 'wheel_lr', 'wheel_rr']) {
      const n = src.getObjectByName(name)
      if (!n) throw new Error(`charger.glb is missing the "${name}" node`)
      parts[name] = n
    }
    // Detach the sub-parts from the GLB hierarchy; we rebuild the pivots.
    for (const n of Object.values(parts)) n.removeFromParent()
    const part = (name: string) => parts[name]

    const A = CONFIG.car.anchors
    const root = new THREE.Group()
    root.name = 'car'
    const tilt = new THREE.Group()
    tilt.name = 'car-tilt'
    root.add(tilt)

    const body = part('body')
    body.name = 'car-body'
    tilt.add(body)

    // --- Door: re-pivot at the front hinge (vertical axis). -------------
    const door = new THREE.Group()
    door.name = 'car-door'
    door.position.set(A.doorHinge.x, 0, A.doorHinge.z)
    const doorMesh = part('door_lf')
    doorMesh.position.set(-A.doorHinge.x, 0, -A.doorHinge.z)
    door.add(doorMesh)
    tilt.add(door)

    // --- Steering wheel: pivot at its centre, spin about the wheel axis. -
    // The wheel plane is tilted ~23° off vertical in the model, so the
    // spin axis is NOT the model's Z: align the pivot's local +Z with the
    // measured axis, then rotate about that local Z.
    const axis = new THREE.Vector3(...A.steerAxis).normalize()
    const steerPivot = new THREE.Group()
    steerPivot.name = 'car-steer'
    steerPivot.position.set(A.steer.x, A.steer.y, A.steer.z)
    steerPivot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), axis)
    const steer = new THREE.Group()
    steer.name = 'car-steer-spin'
    steerPivot.add(steer)
    const steerMesh = part('steering')
    steerMesh.position.set(-A.steer.x, -A.steer.y, -A.steer.z)
    steer.add(steerMesh)
    tilt.add(steerPivot)

    // --- Driver anchor ---------------------------------------------------
    const seat = new THREE.Group()
    seat.name = 'car-seat'
    seat.position.set(A.seat.x, A.seat.y, A.seat.z)
    tilt.add(seat)

    // --- Wheels: pivot at each tyre's own centre (bounding box). ---------
    const wheels: CarRig['wheels'] = []
    for (const [name, front] of [['wheel_lf', true], ['wheel_rf', true], ['wheel_lr', false], ['wheel_rr', false]] as const) {
      const mesh = part(name)
      const box = new THREE.Box3().setFromObject(mesh)
      const c = box.getCenter(new THREE.Vector3())
      const pivot = new THREE.Group()
      pivot.name = `car-${name}`
      pivot.position.copy(c)
      const spin = new THREE.Group()
      spin.name = `car-${name}-spin`
      pivot.add(spin)
      mesh.position.set(-c.x, -c.y, -c.z)
      spin.add(mesh)
      root.add(pivot)
      wheels.push({ pivot, spin, front })
    }

    // Shadows: the car is a big sunlit object — cast + receive on every part.
    // (`isMesh` duck-typing, not instanceof: it survives a second copy of the
    // library and is what three itself uses internally.)
    root.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true
        o.receiveShadow = true
      }
    })

    // Hand targets on the rim: a point on the wheel plane at `deg` round it
    // (0° = the car-left / 9 o'clock side, 90° = straight up the rim).
    const e1 = new THREE.Vector3(1, 0, 0) // wheel-plane X (car-left)
    const e2 = axis.clone().cross(e1).normalize() // wheel-plane "up"
    if (e2.y < 0) e2.negate()
    const onRim = (deg: number) => {
      const a = (deg * Math.PI) / 180
      return new THREE.Vector3(A.steer.x, A.steer.y, A.steer.z)
        .addScaledVector(e1, Math.cos(a) * A.steerRim)
        .addScaledVector(e2, Math.sin(a) * A.steerRim)
    }

    const geometries: THREE.BufferGeometry[] = []
    const materials: THREE.Material[] = []
    root.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (!mesh.isMesh) return
      if (mesh.geometry) geometries.push(mesh.geometry)
      const m = mesh.material as THREE.Material | THREE.Material[]
      if (Array.isArray(m)) materials.push(...m)
      else materials.push(m)
    })

    const rig: CarRig = {
      root, tilt,
      door, steer, seat,
      wheels,
      gripL: onRim(A.gripL),
      gripR: onRim(A.gripR),
      starter: new THREE.Vector3(A.starter.x, A.starter.y, A.starter.z),
      lights: collectLights(root, false),
      dispose() {},
    }
    return {
      rig,
      geometries: [...new Set(geometries)],
      materials: [...new Set(materials)],
    }
  }
}

/** Load the GLB once; every later call resolves to the same template. */
function loadShared(): Promise<Shared> {
  if (shared) return shared
  shared = new GLTFLoader().loadAsync(carUrl).then((gltf) => {
    const built = buildCarRig(gltf.scene)
    return { ...built, template: built.rig }
  })
  return shared
}

/** Warm the GLB cache before the game needs it (called from preloadWorld). */
export async function preloadCarModel(): Promise<void> {
  await loadShared()
}

/** A fresh, independent car instance (own transform state, shared GPU data). */
export async function createCarModel(): Promise<CarRig> {
  const s = await loadShared()
  const root = s.template.root.clone(true)
  // clone(true) shares geometries and materials — that is what we want for
  // draw cost, and it re-creates every pivot Group, so each car animates
  // its own door / wheels / steering independently.
  const child = (name: string) => root.getObjectByName(name) as THREE.Group
  const tilt = child('car-tilt')
  const wheels = ['wheel_lf', 'wheel_rf', 'wheel_lr', 'wheel_rr'].map((n, i) => ({
    pivot: child(`car-${n}`),
    spin: child(`car-${n}-spin`),
    front: i < 2,
  }))
  return {
    root, tilt,
    door: child('car-door'),
    steer: child('car-steer-spin'),
    seat: child('car-seat'),
    wheels,
    gripL: s.template.gripL.clone(),
    gripR: s.template.gripR.clone(),
    starter: s.template.starter.clone(),
    // This car's own lamp materials, so its brake lights are its own.
    lights: cloneCarLights(root),
    dispose() {},
  }
}

/** Release the shared GPU buffers (called when the game is torn down). */
export function disposeCarAssets(): void {
  if (!shared) return
  const p = shared
  shared = null
  p.then((s) => {
    for (const g of s.geometries) g.dispose()
    for (const m of s.materials) {
      for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap'] as const) {
        const t = (m as THREE.MeshStandardMaterial)[k] as THREE.Texture | null | undefined
        t?.dispose?.()
      }
      m.dispose()
    }
  }).catch(() => { /* never loaded */ })
}
