#!/usr/bin/env node
/**
 * Pack a Sketchfab-style glTF export (.gltf + .bin + textures/…) into a
 * single self-contained .glb — one file, no relative texture URLs to break
 * under Vite's asset hashing.
 *
 *   node scripts/pack-car.mjs <scene.gltf> <out.glb>
 */
import fs from 'node:fs'
import path from 'node:path'

const [src, out] = process.argv.slice(2)
if (!src || !out) {
  console.error('usage: node scripts/pack-car.mjs <scene.gltf> <out.glb>')
  process.exit(1)
}
const dir = path.dirname(src)
const json = JSON.parse(fs.readFileSync(src, 'utf8'))

if ((json.buffers ?? []).length > 1) throw new Error('expected a single buffer')
const bufferUrl = json.buffers?.[0]?.uri
const readUri = (uri) => (uri.startsWith('data:')
  ? Buffer.from(uri.split(',')[1], 'base64')
  : fs.readFileSync(path.join(dir, decodeURIComponent(uri))))

// The original buffer goes first, so its bufferViews keep their offsets.
const parts = []
let offset = 0
const push = (buf) => {
  const pad = (4 - (offset % 4)) % 4
  if (pad) { parts.push(Buffer.alloc(pad)); offset += pad }
  const at = offset
  parts.push(buf)
  offset += buf.length
  return at
}
if (bufferUrl) push(readUri(bufferUrl))

// Textures: embed each file as its own bufferView.
for (const img of json.images ?? []) {
  if (!img.uri || img.uri.startsWith('data:')) continue
  const data = readUri(img.uri)
  const at = push(data)
  json.bufferViews.push({ buffer: 0, byteOffset: at, byteLength: data.length })
  img.bufferView = json.bufferViews.length - 1
  if (!img.mimeType) img.mimeType = /\.jpe?g$/i.test(img.uri) ? 'image/jpeg' : 'image/png'
  delete img.uri
}
for (const bv of json.bufferViews) bv.buffer = 0
const bin = Buffer.concat(parts, offset)
json.buffers = [{ byteLength: bin.length }]

const jsonBuf = Buffer.from(JSON.stringify(json), 'utf8')
const jsonChunk = Buffer.concat([jsonBuf, Buffer.alloc((4 - (jsonBuf.length % 4)) % 4, 0x20)])
const binChunk = Buffer.concat([bin, Buffer.alloc((4 - (bin.length % 4)) % 4, 0)])

const header = Buffer.alloc(12)
header.writeUInt32LE(0x46546c67, 0) // 'glTF'
header.writeUInt32LE(2, 4)
header.writeUInt32LE(12 + 8 + jsonChunk.length + 8 + binChunk.length, 8)
const jh = Buffer.alloc(8)
jh.writeUInt32LE(jsonChunk.length, 0)
jh.writeUInt32LE(0x4e4f534a, 4) // 'JSON'
const bh = Buffer.alloc(8)
bh.writeUInt32LE(binChunk.length, 0)
bh.writeUInt32LE(0x004e4942, 4) // 'BIN'

fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, Buffer.concat([header, jh, jsonChunk, bh, binChunk]))
console.log(`${out}: ${(fs.statSync(out).size / 1e6).toFixed(2)} MB — ` +
  `${json.nodes.length} nodes, ${json.meshes.length} meshes, ${(json.images ?? []).length} textures`)
