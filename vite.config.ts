import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

const vendoredKitRoot = path.resolve(__dirname, 'src/vendor/question-kit/src');
const localSotRoot = path.resolve(__dirname, '../_system/question-kit/src');
const useLocalSot = process.env.QUESTION_KIT_DEV === '1' && fs.existsSync(localSotRoot);
const kitRoot = useLocalSot ? localSotRoot : vendoredKitRoot;

export default defineConfig({
  base: '/play/rush/',
  server: {
    port: 3000,
    host: '0.0.0.0',
    fs: {
      allow: useLocalSot ? [__dirname, localSotRoot] : [__dirname],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
      '@question-kit': kitRoot,
    },
  },
  esbuild: {
    legalComments: 'none',
  },
  define: {
    __WX_CN_RELEASE__: 'false',
  },
  build: {
    outDir: 'dist/play/rush',
    copyPublicDir: false,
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
