import * as THREE from 'three'
import { makeDeformable, type DeformPart } from './deform'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { CONFIG, type CarModelDef, type DoorCut } from '../config'
import chargerUrl from '../assets/car/charger.glb?url'
import hiluxUrl from '../assets/car/hilux.glb?url'
import grSupraUrl from '../assets/car/gr_supra.glb?url'
import supraMk4Url from '../assets/car/supra_mk4.glb?url'

const URLS: Record<string, string> = {
  charger: chargerUrl,
  hilux: hiluxUrl,
  gr_supra: grSupraUrl,
  supra_mk4: supraMk4Url,
}

/**
 * Car rigs, built once per model from its GLB and cloned per car instance
 * (Object3D.clone keeps every pivot Group, so each car animates its own
 * door / wheels / steering independently while sharing the GPU buffers).
 *
 * Car frame: +Z forward, +X LEFT, +Y up, origin on the ground midway
 * between the wheels. A model whose raw GLB is not in that frame is
 * normalised by `def.norm` (a scale + quarter-turn + offset).
 *
 *   root                          world placement (position + yaw)
 *    ├ tilt                       body roll / pitch (suspension, rollover)
 *    │   ├ norm                   normalised shell
 *    │   │   ├ body
 *    │   │   ├ doorPivot           at the front hinge → rotation.y opens
 *    │   │   └ steerPivot → steerSpin  at the wheel centre, +Z = its axis
 *    │   └ seatAnchor             the driver's rig root is parented HERE
 *    └ tilt → wnorm → wheelFL/FR/LR/RR  steer (front) → spin → tyre mesh
 *         (wheels hang off `tilt` so they roll and pitch WITH the body —
 *          on a flipped car they must not stay upright beside it)
 */
export interface CarLights {
  /** Rear cluster: tail lamps + brake lights (red). */
  brake: THREE.MeshStandardMaterial[]
  /** Headlights (warm white) — off until a day/night cycle turns them on. */
  head: THREE.MeshStandardMaterial[]
}

export interface CarRig {
  root: THREE.Group
  tilt: THREE.Group
  /** Door pivots, one per CarModelDef.doors entry: rotation.y opens them. */
  doors: THREE.Group[]
  /** rotation.z = steering wheel angle about its own axis. */
  steer: THREE.Group
  /** Seat anchors, one per CarModelDef.seats entry: a rider's rig is parented here. */
  seats: THREE.Group[]
  wheels: Array<{ pivot: THREE.Group; spin: THREE.Group; front: boolean; rest: number }>
  gripL: THREE.Vector3
  gripR: THREE.Vector3
  starter: THREE.Vector3
  lights: CarLights
  /** The model this rig came from (anchors, tuning, lamp names). */
  def: CarModelDef
  /** Body panels that can be dented by crashes (see deform.ts). */
  deform?: DeformPart[]
  dispose: () => void
}

const BRAKE_EMISSIVE = new THREE.Color(1, 0.055, 0.02)
const HEAD_EMISSIVE = new THREE.Color(1, 0.93, 0.79)

/**
 * Collect a model's lamp materials. With `privateCopies` they are cloned
 * first — the GLB's materials are shared by every clone of the rig, so
 * without this one car's brake lights would light every other car too.
 */
function collectLights(root: THREE.Object3D, privateCopies: boolean, def: CarModelDef): CarLights {
  const brakeNames = new Set(def.lamps.brake)
  const headNames = new Set(def.lamps.head)
  const copies = new Map<THREE.Material, THREE.MeshStandardMaterial>()
  const lights: CarLights = { brake: [], head: [] }
  root.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    mats.forEach((m, i) => {
      const group = brakeNames.has(m.name) ? 'brake' : headNames.has(m.name) ? 'head' : null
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
        mat.emissiveIntensity = 0
        lights[group].push(mat)
      }
    })
  })
  return lights
}

export function cloneCarLights(root: THREE.Object3D, def: CarModelDef): CarLights {
  return collectLights(root, true, def)
}

/**
 * Carve a door out of the body shell: every triangle whose centroid falls in
 * the car-frame box moves to a new mesh under `out` (pivoted at the hinge),
 * and is removed from the body mesh. Used by models that ship the whole car
 * as one mesh and have no separate door node to animate.
 */
function carveDoor(norm: THREE.Group, cut: DoorCut, hinge: { x: number; z: number }, out: THREE.Group) {
  norm.updateMatrixWorld(true)
  const meshes: THREE.Mesh[] = []
  norm.traverse((o) => { if ((o as THREE.Mesh).isMesh) meshes.push(o as THREE.Mesh) })
  const v = new THREE.Vector3()
  for (const mesh of meshes) {
    const geo = mesh.geometry as THREE.BufferGeometry
    const pos = geo.attributes.position
    if (!pos) continue
    const idx = geo.index
    const count = idx ? idx.count : pos.count
    const inside: number[] = []
    const outside: number[] = []
    for (let i = 0; i + 2 < count; i += 3) {
      let cx = 0, cy = 0, cz = 0
      for (let k = 0; k < 3; k++) {
        const vi = idx ? idx.getX(i + k) : i + k
        v.fromBufferAttribute(pos, vi).applyMatrix4(mesh.matrixWorld)
        cx += v.x; cy += v.y; cz += v.z
      }
      cx /= 3; cy /= 3; cz /= 3
      const inBox = cx >= cut.x0 && cx <= cut.x1 && cy >= cut.y0 && cy <= cut.y1 && cz >= cut.z0 && cz <= cut.z1
      const dst = inBox ? inside : outside
      if (idx) { for (let k = 0; k < 3; k++) dst.push(idx.getX(i + k)) }
      else { for (let k = 0; k < 3; k++) dst.push(i + k) }
    }
    if (!inside.length) continue
    // Drop the door triangles from the body…
    geo.setIndex(outside)
    // …and build a compact door mesh (only its own vertices, so its bounding
    // box, culling and shadows cover the door and nothing else).
    const used = new Map<number, number>()
    const newIndex: number[] = []
    for (const vi of inside) {
      let ni = used.get(vi)
      if (ni === undefined) { ni = used.size; used.set(vi, ni) }
      newIndex.push(ni)
    }
    const dg = new THREE.BufferGeometry()
    for (const name of Object.keys(geo.attributes)) {
      const src = geo.attributes[name] as THREE.BufferAttribute
      const item = src.itemSize
      const arr = new (src.array.constructor as { new (n: number): Float32Array | Uint16Array | Uint32Array })(used.size * item)
      for (const [oldI, newI] of used) {
        for (let c = 0; c < item; c++) {
          const val = c === 0 ? src.getX(oldI) : c === 1 ? src.getY(oldI) : c === 2 ? src.getZ(oldI) : src.getW(oldI)
          arr[newI * item + c] = val
        }
      }
      dg.setAttribute(name, new THREE.BufferAttribute(arr, item))
    }
    dg.setIndex(newIndex)
    dg.applyMatrix4(mesh.matrixWorld)
    dg.translate(-hinge.x, 0, -hinge.z)
    const dm = new THREE.Mesh(dg, mesh.material)
    dm.castShadow = true
    dm.receiveShadow = true
    out.add(dm)
  }
}

/**
 * Some GLB exports tag every material as a metal (metalness 1). Metals have
 * no diffuse term, so rubber / plastic / leather parts render pitch black.
 * Put those back to being dielectrics — paint, chrome and glass stay metal.
 */
function fixMetalness(m: THREE.Material) {
  const std = m as THREE.MeshStandardMaterial
  if (typeof std.metalness !== 'number') return
  const n = (m.name || '').toLowerCase()
  if (/tire|tyre|rubber|pneu/.test(n)) {
    std.metalness = 0
    std.roughness = Math.max(std.roughness, 0.78)
  } else if (/plastic|leather|fabric|interior|seat|carpet|trim|dash|cloth|vinyl|gum/.test(n)) {
    std.metalness = Math.min(std.metalness, 0.12)
    if (std.roughness < 0.3) std.roughness = 0.45
  }
  // Never let a car part be a perfect mirror without an env map to reflect.
  if (std.roughness < 0.06) std.roughness = 0.06
  if (std.metalness > 0.92) std.metalness = 0.92
}

/** A group that maps a raw GLB into the game's car frame. */
function normGroup(def: CarModelDef, name: string): THREE.Group {
  const g = new THREE.Group()
  g.name = name
  g.rotation.y = def.norm.rotY
  g.scale.setScalar(def.norm.scale)
  g.position.set(def.norm.x, def.norm.y, def.norm.z)
  return g
}

/**
 * Assemble a rig from a loaded GLB scene. Pure geometry work on an
 * Object3D, so the headless harness can feed it a parsed GLB and check the
 * pivots without a browser.
 */
export function buildCarRig(src: THREE.Object3D, def: CarModelDef): {
  rig: CarRig
  geometries: THREE.BufferGeometry[]
  materials: THREE.Material[]
} {
  // Grab every named part BEFORE detaching any — a detached object is no
  // longer reachable with getObjectByName().
  const P = def.parts
  const doorNames = def.doors.map((d) => d.node).filter((n): n is string => !!n)
  const rawNames = [P.body, P.steer, ...doorNames, ...(P.wheels ?? [])].filter((n): n is string => !!n)
  const parts: Record<string, THREE.Object3D> = {}
  for (const n of rawNames) {
    const o = src.getObjectByName(n)
    if (!o) { console.warn(`[car] ${def.glb}: node "${n}" not found — skipping it`); continue }
    parts[n] = o
  }
  // Detach a node while KEEPING its world transform: Sketchfab exports bury
  // the wheels/doors/steering wheel under rotated + scaled parents, so just
  // re-parenting them would teleport them to the origin.
  src.updateMatrixWorld(true)
  const detach = (o: THREE.Object3D) => {
    const m = o.matrixWorld.clone()
    o.removeFromParent()
    m.decompose(o.position, o.quaternion, o.scale)
    return o
  }
  for (const o of Object.values(parts)) detach(o)

  // Anything not explicitly taken (body shell, the rest of the model) is
  // kept as-is inside the normalised frame.
  const root = new THREE.Group()
  root.name = 'car'
  const tilt = new THREE.Group()
  tilt.name = 'car-tilt'
  root.add(tilt)
  const norm = normGroup(def, 'car-norm')
  tilt.add(norm)

  // The shell keeps whatever is left of the GLB hierarchy…
  norm.add(src)
  // …and the named body node, when the model has one, goes in on its own.
  const bodyNode = P.body ? parts[P.body] : null
  if (bodyNode) norm.add(bodyNode)

  // --- doors ------------------------------------------------------------
  // One pivot per CarModelDef.doors entry. A model that ships no movable
  // doors still gets empty pivots so cloning / syncRig can index them.
  const doors: THREE.Group[] = []
  def.doors.forEach((dd, i) => {
    const g = new THREE.Group()
    g.name = `car-door-${i}`
    if (dd.cut) {
      // No door node in the model: carve those triangles out of the body shell.
      carveDoor(norm, dd.cut, dd.hinge, g)
      g.position.set(dd.hinge.x, 0, dd.hinge.z)
      tilt.add(g)
      doors.push(g)
      return
    }
    const key = dd.node
    const node = key ? parts[key] ?? src.getObjectByName(key) : null
    if (node) {
      if (!key || !parts[key]) detach(node)
      g.position.set(dd.hinge.x, 0, dd.hinge.z)
      node.position.x -= dd.hinge.x
      node.position.z -= dd.hinge.z
      g.add(node)
    }
    norm.add(g)
    doors.push(g)
  })

  // --- steering wheel ----------------------------------------------------
  const steerPivot = new THREE.Group()
  steerPivot.name = 'car-steer'
  const steer = new THREE.Group()
  steer.name = 'car-steer-spin'
  const steerNode = P.steer ? parts[P.steer] : null
  const axis = new THREE.Vector3(...def.steerAxis).normalize()
  steerPivot.position.set(def.steer.x, def.steer.y, def.steer.z)
  steerPivot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), axis)
  steerPivot.add(steer)
  if (steerNode) {
    // The node keeps its own transform, so re-centre it on the pivot.
    const c = new THREE.Box3().setFromObject(steerNode).getCenter(new THREE.Vector3())
    steerNode.position.sub(c)
    steer.add(steerNode)
  }
  // The steering-wheel anchors are in CAR space (the same frame the seated
  // driver's hands are solved in), so the pivot hangs off `tilt`, not `norm`.
  tilt.add(steerPivot)

  // --- seat anchors (NOT under the scaled frame: the rider rides them) ----
  const seats: THREE.Group[] = def.seats.map((s, i) => {
    const g = new THREE.Group()
    g.name = `car-seat-${i}`
    g.position.set(s.x, s.y, s.z)
    tilt.add(g)
    return g
  })

  // --- wheels ------------------------------------------------------------
  const wheels: CarRig['wheels'] = []
  if (P.wheels) {
    // Wheels ride the BODY frame (`tilt`), not the world frame (`root`):
    // otherwise a car that rolls over keeps its wheels upright next to the
    // flipped shell and they look like they are floating off it.
    const wnorm = normGroup(def, 'car-wnorm')
    tilt.add(wnorm)
    P.wheels.forEach((name, i) => {
      const mesh = parts[name]
      if (!mesh) return
      const c = new THREE.Box3().setFromObject(mesh).getCenter(new THREE.Vector3())
      const pivot = new THREE.Group()
      pivot.name = `car-wheel-${i}`
      pivot.position.copy(c)
      const spin = new THREE.Group()
      spin.name = `car-wheel-${i}-spin`
      pivot.add(spin)
      mesh.position.sub(c)
      spin.add(mesh)
      wnorm.add(pivot)
      wheels.push({ pivot, spin, front: i < 2, rest: c.y })
    })
  }

  // Shadows: a car is a big sunlit object.
  // Also fix glTF materials that ship every surface as a mirror (metalness 1):
  // rubber, plastic and leather are dielectrics — left at metalness 1 they
  // have no diffuse at all and read as black holes even with an environment.
  const fixed = new Set<THREE.Material>()
  root.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    mesh.castShadow = true
    mesh.receiveShadow = true
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    for (const m of mats) {
      if (!m || fixed.has(m)) continue
      fixed.add(m)
      fixMetalness(m)
    }
  })

  // Hand targets on the rim (0° = the car-left / 9 o'clock side).
  const e1 = new THREE.Vector3(1, 0, 0)
  const e2 = axis.clone().cross(e1).normalize()
  if (e2.y < 0) e2.negate()
  const onRim = (deg: number) => {
    const a = (deg * Math.PI) / 180
    return new THREE.Vector3(def.steer.x, def.steer.y, def.steer.z)
      .addScaledVector(e1, Math.cos(a) * def.steerRim)
      .addScaledVector(e2, Math.sin(a) * def.steerRim)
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
    root, tilt, doors, steer, seats, wheels,
    gripL: onRim(def.gripL),
    gripR: onRim(def.gripR),
    starter: new THREE.Vector3(def.starter.x, def.starter.y, def.starter.z),
    lights: collectLights(root, false, def),
    def,
    dispose() {},
  }
  return { rig, geometries: [...new Set(geometries)], materials: [...new Set(materials)] }
}

/** One template per model (GPU buffers shared by every clone). */
const shared = new Map<string, Promise<{ template: CarRig; geometries: THREE.BufferGeometry[]; materials: THREE.Material[] }>>()

function loadShared(model: string) {
  let p = shared.get(model)
  if (!p) {
    const def = CONFIG.car.models[model as keyof typeof CONFIG.car.models]
    p = new GLTFLoader().loadAsync(URLS[def.glb]).then((gltf) => {
      const built = buildCarRig(gltf.scene, def)
      return { ...built, template: built.rig }
    })
    shared.set(model, p)
  }
  return p
}

/** Warm every model's GLB before the game needs it (called from preloadWorld). */
export async function preloadCarModel(): Promise<void> {
  await Promise.all(Object.keys(CONFIG.car.models).map((m) => loadShared(m)))
}

/** A fresh, independent car instance of `model` (own transform, shared GPU data). */
export async function createCarModel(model: string): Promise<CarRig> {
  const s = await loadShared(model)
  const root = s.template.root.clone(true)
  const child = (name: string) => root.getObjectByName(name) as THREE.Group
  const wheels = s.template.wheels.map((w, i) => ({
    pivot: child(`car-wheel-${i}`),
    spin: child(`car-wheel-${i}-spin`),
    front: i < 2,
    rest: w.rest,
  }))
  const rig: CarRig = {
    root,
    tilt: child('car-tilt'),
    doors: s.template.doors.map((_, i) => child(`car-door-${i}`)),
    steer: child('car-steer-spin'),
    seats: s.template.seats.map((_, i) => child(`car-seat-${i}`)),
    wheels,
    gripL: s.template.gripL.clone(),
    gripR: s.template.gripR.clone(),
    starter: s.template.starter.clone(),
    lights: cloneCarLights(root, s.template.def),
    def: s.template.def,
    dispose() {},
  }
  // Own body geometry so crash dents are per-car (the clone shares buffers).
  rig.deform = makeDeformable(rig)
  return rig
}

/** Release every shared GPU buffer (called when the game is torn down). */
export function disposeCarAssets(): void {
  for (const p of shared.values()) {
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
  shared.clear()
}
