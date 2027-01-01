import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The build goes straight into the Android app's assets, so the whole app works offline.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: '../android/app/src/main/assets/web', emptyOutDir: true, chunkSizeWarningLimit: 1500 },
});
