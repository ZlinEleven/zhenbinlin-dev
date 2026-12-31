import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// scripts/build.js sets BUILD_TIME so the browser and prerender bundles agree on it.
const buildTime = process.env.BUILD_TIME ?? new Date().toISOString();

export default defineConfig({
  plugins: [react()],
  base: '/',
  define: {
    __BUILD_TIME__: JSON.stringify(buildTime),
  },
  build: {
    outDir: 'dist',
  },
});
