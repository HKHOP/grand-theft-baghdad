#!/usr/bin/env node
/**
 * Headless checks for the installable-app (PWA) setup. Reads the real
 * sources + the built dist/ (run `npm run build` first):
 *   - the manifest is valid JSON with everything Chromium needs to offer an
 *     install (name, short_name, start_url, scope, display, 192 + 512 icons)
 *   - every icon it points at exists, is a real PNG and has the declared size
 *   - index.html links the manifest + apple-touch-icon, and those paths
 *     resolve (relative, so the sub-path deploy works)
 *   - the service worker parses, precaches only files that exist, keeps
 *     cross-origin requests (PeerJS/WebRTC) out of its cache, and falls back
 *     to the cached shell for navigations
 *   - the menu chunk registers the worker (production build only)
 *
 * Run: node scripts/test-pwa.mjs
 */
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
if (!fs.existsSync(dist)) {
  console.error('dist/ is missing — run `npm run build` first.')
  process.exit(1)
}

let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures++
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${detail ? ' — ' + detail : ''}`)
}
const read = (p) => fs.readFileSync(p, 'utf8')
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}
const distFiles = walk(dist)

/** Real PNG size from its IHDR chunk. */
const pngSize = (file) => {
  const b = fs.readFileSync(file)
  const sig = b.subarray(0, 8).toString('hex')
  if (sig !== '89504e470d0a1a0a') return null
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }
}

console.log('\n1. manifest')
const manifestPath = path.join(dist, 'manifest.webmanifest')
const manifest = JSON.parse(read(manifestPath))
check('manifest is installed in dist/', true, 'dist/manifest.webmanifest')
check('has a name and a home-screen short name', !!manifest.name && !!manifest.short_name,
  `"${manifest.name}" / "${manifest.short_name}"`)
check('start_url + scope are relative (sub-path deploy)', manifest.start_url === './' && manifest.scope === './',
  `start_url ${manifest.start_url}, scope ${manifest.scope}`)
check('display is standalone', manifest.display === 'standalone')
check('theme + background colours set', !!manifest.theme_color && !!manifest.background_color,
  `${manifest.theme_color} / ${manifest.background_color}`)
check('orientation is landscape (it is a game)', manifest.orientation === 'landscape')

console.log('\n2. icons')
const sizes = new Set()
for (const icon of manifest.icons) {
  const p = path.join(dist, icon.src)
  const ok = fs.existsSync(p)
  const dim = ok ? pngSize(p) : null
  const [w, h] = icon.sizes.split('x').map(Number)
  check(`${icon.src} exists and is a ${icon.sizes} PNG (${icon.purpose})`,
    ok && !!dim && dim.w === w && dim.h === h, ok ? `${dim.w}×${dim.h}` : 'missing')
  sizes.add(icon.sizes)
}
check('a 192 and a 512 icon are declared', sizes.has('192x192') && sizes.has('512x512'),
  [...sizes].join(', '))
check('a maskable icon is declared', manifest.icons.some((i) => i.purpose === 'maskable'))
check('apple-touch-icon exists (180×180)', (() => {
  const p = path.join(dist, 'icons/icon-180.png')
  const d = fs.existsSync(p) ? pngSize(p) : null
  return !!d && d.w === 180 && d.h === 180
})())

console.log('\n3. index.html')
const html = read(path.join(dist, 'index.html'))
check('links the manifest', /<link[^>]+rel="manifest"[^>]+href="\.\/manifest\.webmanifest"/.test(html))
check('sets the iOS home-screen metas', /apple-mobile-web-app-capable/.test(html) && /apple-touch-icon/.test(html))
check('has a theme-color and a description', /name="theme-color"/.test(html) && /name="description"/.test(html))
const linked = [...html.matchAll(/(?:href|src)="(\.\/[^"]+)"/g)].map((m) => m[1].replace(/^\.\//, ''))
const missing = linked.filter((f) => !fs.existsSync(path.join(dist, f)))
check('every linked local file resolves in dist/', missing.length === 0,
  missing.length ? `missing: ${missing.join(', ')}` : `${linked.length} links`)

console.log('\n4. service worker')
const sw = read(path.join(dist, 'sw.js'))
try {
  new Function(read(path.join(dist, 'sw.js')).replace(/\bself\b/g, '({})'))
  check('sw.js parses', true)
} catch (e) {
  check('sw.js parses', false, e.message)
}
const precache = [...sw.matchAll(/'(\.\/[^']+)'/g)].map((m) => m[1]).filter((f) => f !== './')
const bad = precache.filter((f) => !fs.existsSync(path.join(dist, f.replace(/^\.\//, ''))))
check('every precached file exists in dist/', bad.length === 0,
  bad.length ? `missing: ${bad.join(', ')}` : `${precache.length} files`)
check('cross-origin requests are left alone (PeerJS + ICE stay live)',
  /url\.origin !== self\.location\.origin/.test(sw))
check('navigations are network-first with an offline shell fallback',
  /req\.mode === 'navigate'/.test(sw) && /caches\.match\('\.\/'\)/.test(sw))
check('assets are cache-first', /caches\.open\(RUNTIME\)/.test(sw) && /if \(hit\) return hit/.test(sw))
check('only whole 200 responses are cached', /res\.status === 200/.test(sw))

console.log('\n5. registration')
const menuChunk = distFiles.filter((f) => /assets\/index-.*\.js$/.test(f.replace(/\\/g, '/')))
  .map((f) => read(f)).join('\n')
check('the menu chunk registers the worker', /serviceWorker\.register|sw\.js/.test(menuChunk))
check('the game chunk is still lazy (no Three.js in the menu chunk)',
  !/WebGLRenderer/.test(menuChunk), `menu chunk ${(menuChunk.length / 1024).toFixed(1)} kB`)

console.log(failures === 0 ? '\nALL PWA CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
