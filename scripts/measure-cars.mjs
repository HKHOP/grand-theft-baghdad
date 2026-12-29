#!/usr/bin/env node
/**
 * Measure the animated parts of every car GLB in src/game/assets/car:
 * wheels (position/radius), doors, steering wheel, seats, lamp materials.
 * Prints the numbers needed to fill the `CarModelDef` entries in config.ts.
 *
 *   node scripts/measure-cars.mjs [file.glb ...]
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
globalThis.self = globalThis
globalThis.createImageBitmap = async () => ({ width: 1, height: 1, close() {} })
const THREE = require('three')
const { GLTFLoader } = require('three/examples/jsm/loaders/GLTFLoader.js')

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dir = path.join(root, 'src/game/assets/car')
let files = process.argv.slice(2)
if (!files.length) files = fs.readdirSync(dir).filter((f) => f.endsWith('.glb')).map((f) => path.join(dir, f))

const f = (n) => Number(n).toFixed(2)

for (const file of files) {
  const buf = fs.readFileSync(file)
  const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)
  const gltf = await new Promise((res, rej) => new GLTFLoader().parse(ab, '', res, rej))
  const scene = gltf.scene
  scene.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(scene)
  const size = box.getSize(new THREE.Vector3())
  const ctr = box.getCenter(new THREE.Vector3())
  console.log(`\n================ ${path.basename(file)}`)
  console.log(`bbox min(${f(box.min.x)},${f(box.min.y)},${f(box.min.z)}) max(${f(box.max.x)},${f(box.max.y)},${f(box.max.z)})  size ${f(size.x)} × ${f(size.y)} × ${f(size.z)}`)

  const byNode = new Map()
  const mats = new Set()
  scene.traverse((o) => {
    if (o.isMesh) {
      const m = o.material
      for (const mm of Array.isArray(m) ? m : [m]) if (mm?.name) mats.add(mm.name)
    }
    if (!o.name) return
    const b = new THREE.Box3().setFromObject(o)
    if (b.isEmpty()) return
    const s = b.getSize(new THREE.Vector3())
    const c = b.getCenter(new THREE.Vector3())
    const prev = byNode.get(o.name)
    // Several nodes can share a name in a Sketchfab export; keep the largest.
    if (!prev || s.x * s.y * s.z > prev.s.x * prev.s.y * prev.s.z) byNode.set(o.name, { name: o.name, c, s, mesh: !!o.isMesh })
  })
  const match = (re) => [...byNode.values()].filter((n) => re.test(n.name))
  const show = (label, re, limit = 12) => {
    const rows = match(re).sort((a, b) => b.s.x * b.s.y * b.s.z - a.s.x * a.s.y * a.s.z).slice(0, limit)
    console.log(`-- ${label} (${match(re).length}):`)
    for (const r of rows) console.log(`   ${r.name}${r.mesh ? '*' : ''}  c(${f(r.c.x)}, ${f(r.c.y)}, ${f(r.c.z)})  s(${f(r.s.x)}, ${f(r.s.y)}, ${f(r.s.z)})`)
  }
  show('wheels', /wheel|tyre|tire|rim|pneu/i, 20)
  show('doors', /door|porta|porte|fen/i, 12)
  show('steering', /steer|volant|lenk|movsteer/i, 10)
  show('seats', /seat|sitz|asiento/i, 8)
  show('lights', /light|lamp|far|reflect|brake|tail/i, 16)
  console.log(`-- material names (${mats.size}): ${[...mats].join(', ')}`)
}
