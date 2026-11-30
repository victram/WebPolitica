import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// En producción se sirve desde GitHub Pages: https://victram.github.io/WebPolitica/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/WebPolitica/' : '/',
  plugins: [react()],
  server: { port: 5180 },
}));
