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
  css: {
    preprocessorOptions: {
      scss: {
        // variables globales disponibles en todos los .scss
        additionalData: `@use "/src/sass/abstracts/_variables.scss" as *;`
      }
    }
  }
});