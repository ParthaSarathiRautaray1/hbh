import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // No manualChunks: the heavy Three.js stack is reached only through the
    // lazy `import()` of <BiryaniScene/>, so Rollup naturally code-splits it
    // into its own async chunk and keeps the initial entry bundle small.
    chunkSizeWarningLimit: 1200,
  },
});
