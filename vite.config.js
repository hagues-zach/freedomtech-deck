import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
// Minimal config — React plugin + relative base so the built site
// works whether it's served at a domain root or a subpath.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    // Source maps make it easy to debug built code in the browser.
    sourcemap: true,
  },
});
