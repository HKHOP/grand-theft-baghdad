#!/usr/bin/env node
/**
 * Inspect a car GLB: bounding box, node hierarchy (to find wheels / doors /
 * steering wheel), materials (for lamp lenses) and measured anchors.
 *
 *   node scripts/inspect-car.mjs <file.glb> [--all]
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
globalThis.self = globalThis
globalThis.createImageBitmap = async () => ({ width: 1, height: 1, close() {} })
const THREE = require('three')
const { GLTFLoader } = require('three/examples/jsm/loaders/GLTFLoader.js')

const file = process.argv[2]
const all = process.argv.includes('--all')
const buf = fs.readFileSync(file)
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)
const gltf = await new Promise((res, rej) => new GLTFLoader().parse(ab, '', res, rej))
const scene = gltf.scene
scene.updateMatrixWorld(true)

const box = new THREE.Box3().setFromObject(scene)
const size = box.getSize(new THREE.Vector3())
const ctr = box.getCenter(new THREE.Vector3())
const f = (n) => Number(n).toFixed(3)
console.log(`\n=== ${path.basename(file)}`)
console.log(`scene box: min(${f(box.min.x)}, ${f(box.min.y)}, ${f(box.min.z)}) max(${f(box.max.x)}, ${f(box.max.y)}, ${f(box.max.z)})`)
console.log(`size: x ${f(size.x)} (width)  y ${f(size.y)} (height)  z ${f(size.z)} (length)  centre ${f(ctr.x)}, ${f(ctr.y)}, ${f(ctr.z)}`)

const rows = []
const mats = new Map()
scene.traverse((o) => {
  if (o.isMesh) {
    const m = o.material
    const list = Array.isArray(m) ? m : [m]
    for (const mm of list) {
      if (!mm) continue
      const prev = mats.get(mm.name) ?? { n: 0, emissive: mm.emissive?.getHexString?.() ?? '', color: mm.color?.getHexString?.() ?? '' }
      prev.n++
      mats.set(mm.name, prev)
    }
  }
  const name = o.name || ''
  if (!name) return
  const b = new THREE.Box3().setFromObject(o)
  if (!b.isEmpty()) {
    const s = b.getSize(new THREE.Vector3())
    const c = b.getCenter(new THREE.Vector3())
    rows.push({ name, depth: (() => { let d = 0, p = o.parent; while (p) { d++; p = p.parent } return d })(), c, s, mesh: !!o.isMesh })
  }
})
rows.sort((a, b) => (b.s.x * b.s.y * b.s.z) - (a.s.x * a.s.y * a.s.z))
const interesting = /wheel|tire|tyre|rim|door|steer|seat|interior|hinter|lenk|rad|body|carro|pneu|fen|porta|driving|dashboard|light|lampe|glass/i
console.log(`\nnodes: ${rows.length}`)
const show = all ? rows : rows.filter((r) => interesting.test(r.name)).slice(0, 80)
for (const r of show) {
  console.log(`  ${'  '.repeat(Math.max(0, r.depth - 1))}${r.name}${r.mesh ? ' [mesh]' : ''}  c(${f(r.c.x)}, ${f(r.c.y)}, ${f(r.c.z)})  s(${f(r.s.x)}, ${f(r.s.y)}, ${f(r.s.z)})`)
}
if (!all) {
  console.log(`\n(all node names, ${rows.length}):`)
  console.log(rows.slice(0, 300).map((r) => r.name + (r.mesh ? '*' : '')).join(' | '))
}
console.log(`\nmaterials (${mats.size}):`)
for (const [name, m] of mats) console.log(`  ${name}  ×${m.n}  color #${m.color} emissive #${m.emissive}`)
