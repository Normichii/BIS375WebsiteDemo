import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' lets the built site run from any folder (e.g. GitHub Pages or a USB stick).
export default defineConfig({
  plugins: [react()],
  base: './',
});
