import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// En producción se sirve desde GitHub Pages: https://victram.github.io/cronica-politica/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/cronica-politica/' : '/',
  plugins: [react()],
  server: { port: 5180 },
}));
