#!/usr/bin/env node
/**
 * Generate the PWA icons (public/icons/*.png) — drawn in code, no external
 * assets: a golden Baghdad dome + minaret on the menu's dark warm backdrop.
 * Written with a tiny built-in PNG encoder (node:zlib), so it needs no
 * image dependency and produces byte-identical files every run.
 *
 * Run: node scripts/gen-pwa-icons.mjs
 */
import zlib from 'node:zlib'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, 'public', 'icons')
fs.mkdirSync(outDir, { recursive: true })

// --- minimal PNG writer (truecolour + alpha) --------------------------------
const CRC = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()
const crc32 = (buf) => {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body), 0)
  return Buffer.concat([len, body, crc])
}
function encodePng(size, rgba) {
  const stride = size * 4
  const raw = Buffer.alloc((stride + 1) * size)
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0 // no filter
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// --- the art, in normalised 0..1 coordinates --------------------------------
const mix = (a, b, t) => a + (b - a) * t
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (e0, e1, v) => { const t = clamp01((v - e0) / (e1 - e0)); return t * t * (3 - 2 * t) }

/** Scale about the centre (maskable icons keep the art inside the safe zone). */
const zoom = (v, s) => 0.5 + (v - 0.5) * s

/** Colour of the artwork at (x, y), or null for "background". */
function art(x, y) {
  // --- dome: half disc on a rectangular drum ------------------------------
  const dr = 0.175, dcx = 0.45, dcy = 0.615
  const inDome = y <= dcy
    ? Math.hypot(x - dcx, y - dcy) < dr
    : x > dcx - dr && x < dcx + dr && y < 0.715
  if (inDome) {
    const t = clamp01((y - (dcy - dr)) / (0.715 - (dcy - dr)))
    const rib = 0.06 * Math.sin((x - dcx) * 95) // faint gilded ribs
    return [mix(238, 150, t) + rib * 34, mix(196, 108, t) + rib * 26, mix(84, 24, t) + rib * 10, 1]
  }
  // --- minaret -------------------------------------------------------------
  const mx = 0.685, mw = 0.024
  if (Math.abs(x - mx) < mw && y > 0.30 && y < 0.715) {
    const t = clamp01((y - 0.30) / 0.415)
    return [mix(226, 158, t), mix(180, 112, t), mix(70, 28, t), 1]
  }
  if (Math.hypot(x - mx, y - 0.30) < 0.030 && y < 0.30) return [232, 190, 90, 1]
  if (Math.abs(x - mx) < 0.012 && y > 0.235 && y < 0.275) return [238, 202, 108, 1]
  // --- ground band ---------------------------------------------------------
  if (y > 0.715) {
    const t = clamp01((y - 0.715) / 0.285)
    return [mix(58, 18, t), mix(38, 12, t), mix(22, 8, t), 1]
  }
  return null
}

function render(size, { scale = 1, rounded = 0 } = {}) {
  const out = Buffer.alloc(size * size * 4)
  const SS = 3 // supersampling per axis
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0, a = 0
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const x = (px + (sx + 0.5) / SS) / size
          const y = (py + (sy + 0.5) / SS) / size
          // Backdrop: dark warm gradient + a glow behind the dome.
          const glow = Math.exp(-(((x - 0.5) ** 2 + (y - 0.58) ** 2) / 0.10))
          let cr = mix(20, 44, glow) + 8 * (1 - y)
          let cg = mix(12, 26, glow) + 5 * (1 - y)
          let cb = mix(6, 12, glow) + 3 * (1 - y)
          const px2 = art(zoom(x, scale), zoom(y, scale))
          if (px2) { cr = px2[0]; cg = px2[1]; cb = px2[2] }
          // Rounded-square mask (only for the non-maskable "any" icon).
          let cov = 1
          if (rounded > 0) {
            const rx = x - 0.5, ry = y - 0.5
            const d = Math.max(Math.abs(rx), Math.abs(ry))
            cov = 1 - smooth(rounded - 0.02, rounded, d) * 0
            const corner = Math.hypot(Math.max(Math.abs(rx) - (0.5 - rounded), 0), Math.max(Math.abs(ry) - (0.5 - rounded), 0))
            cov = 1 - smooth(rounded * 0.72, rounded, corner)
          }
          r += cr * cov; g += cg * cov; b += cb * cov; a += cov
        }
      }
      const n = SS * SS
      const i = (py * size + px) * 4
      const alpha = a / n
      const w = alpha > 0 ? a : 1
      out[i] = Math.round(clamp01(r / w / 255) * 255)
      out[i + 1] = Math.round(clamp01(g / w / 255) * 255)
      out[i + 2] = Math.round(clamp01(b / w / 255) * 255)
      out[i + 3] = Math.round(alpha * 255)
    }
  }
  return out
}

const targets = [
  { name: 'icon-180.png', size: 180, opts: { scale: 1, rounded: 0.16 } },   // apple-touch
  { name: 'icon-192.png', size: 192, opts: { scale: 1, rounded: 0.16 } },
  { name: 'icon-512.png', size: 512, opts: { scale: 1, rounded: 0.16 } },
  { name: 'icon-maskable-512.png', size: 512, opts: { scale: 0.78, rounded: 0 } },
]
for (const t of targets) {
  const png = encodePng(t.size, render(t.size, t.opts))
  const file = path.join(outDir, t.name)
  fs.writeFileSync(file, png)
  console.log(`${path.relative(root, file)} — ${t.size}×${t.size}, ${(png.length / 1024).toFixed(1)} kB`)
}
