import { defineConfig } from 'vite';

export default defineConfig({
  base: './',          // útil si despliegas en subcarpeta
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist'
  },
});
