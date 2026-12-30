import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: __dirname,
  base: './',
  publicDir: false,
  plugins: [
    {
      name: 'strip-ad-copy-for-taptap',
      transform(code, id) {
        if (!id.endsWith('renderGameOver.ts')) return null;
        return code
          .replace(/rescueTimed:\s*(['"])[^'"]*\1/g, "rescueTimed: ''")
          .replace(/rescueClassic:\s*(['"])[^'"]*\1/g, "rescueClassic: ''");
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '..'),
      '@question-kit': path.resolve(__dirname, '../src/vendor/question-kit/src'),
    },
  },
  esbuild: {
    legalComments: 'none',
  },
  define: {
    __WX_CN_RELEASE__: 'false',
  },
  build: {
    target: 'es2022',
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const m = id.match(/\/question-kit\/src\/packs\/([^/.]+)/);
          return m ? `qpack-${m[1]}` : undefined;
        },
      },
    },
  },
});
