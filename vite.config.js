// vite.config.js
// ─────────────────────────────────────────────────────────────
//  Al Wasl VR — Vite Configuration
//  No special plugins needed; A-Frame works via npm import.
// ─────────────────────────────────────────────────────────────
import { defineConfig } from 'vite';

export default defineConfig({
  // The root is the project folder (index.html at root)
  root: '.',

  server: {
    port: 5173,
    open: true,   // auto-opens browser on `npm run dev`
    // HTTPS is optional — needed for WebXR on real headsets
    // https: true,
  },

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },

  // Tell Vite that aframe uses global THREE — prevents tree-shaking issues
  optimizeDeps: {
    include: ['aframe'],
    esbuildOptions: {
      define: { global: 'globalThis' }
    }
  }
});
