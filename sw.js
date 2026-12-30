/**
 * Grand Theft Baghdad — service worker.
 *
 * Makes the installed game open without a network: the shell (index.html,
 * manifest, icons) is precached, and every same-origin asset the game asks
 * for afterwards (the hashed JS/CSS chunks, the OSM data bins, the car GLBs,
 * the audio) is cached on first use, so the second launch is offline-capable.
 *
 * Strategy:
 *   navigations          → network-first (a new deploy is picked up at once),
 *                          falling back to the cached shell when offline
 *   same-origin assets   → cache-first (Vite hashes the filenames, so a
 *                          cached copy is always the right copy)
 *   anything cross-origin → untouched (PeerJS signalling, STUN, TURN)
 */
const VERSION = 'v1'
const SHELL = `gtb-shell-${VERSION}`
const RUNTIME = `gtb-runtime-${VERSION}`
const SHELL_FILES = [
  './',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL)
    // Best effort: one missing file must not abort the install.
    await Promise.allSettled(SHELL_FILES.map((f) => cache.add(new Request(f, { cache: 'reload' }))))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL, RUNTIME])
    for (const key of await caches.keys()) {
      if (key.startsWith('gtb-') && !keep.has(key)) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  let url
  try { url = new URL(req.url) } catch { return }
  if (url.origin !== self.location.origin) return // live network only: signalling + ICE

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req)
        if (fresh && fresh.ok) {
          const cache = await caches.open(SHELL)
          cache.put('./', fresh.clone()).catch(() => {})
        }
        return fresh
      } catch {
        const cached = (await caches.match('./')) || (await caches.match(req))
        return cached || Response.error()
      }
    })())
    return
  }

  event.respondWith((async () => {
    const cache = await caches.open(RUNTIME)
    const hit = await cache.match(req)
    if (hit) return hit
    try {
      const res = await fetch(req)
      // Only whole, successful, same-origin responses are worth keeping
      // (a 206 range reply would poison the cache entry).
      if (res && res.status === 200 && res.type === 'basic') {
        cache.put(req, res.clone()).catch(() => {})
      }
      return res
    } catch (err) {
      const fallback = await caches.match(req)
      if (fallback) return fallback
      throw err
    }
  })())
})
