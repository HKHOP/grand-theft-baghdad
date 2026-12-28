import { defineConfig } from 'vite'

export default defineConfig({
  // Relative asset URLs so the same build works from a sub-path (GitHub
  // Pages project site) as well as from the domain root.
  base: './',
  // The menu entry stays tiny on purpose: the whole 3D game (Three.js +
  // PeerJS) lives behind a dynamic import() in src/menu/main.ts, so Vite
  // emits it as a separate lazy chunk that is NOT fetched until Play.
  build: { chunkSizeWarningLimit: 1200 },
})
