import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/play/rush/',
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  esbuild: {
    legalComments: 'none',
  },
  build: {
    outDir: 'dist/play/rush',
    copyPublicDir: false,
  },
});
