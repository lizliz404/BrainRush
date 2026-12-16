import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const vendoredKitRoot = path.resolve(__dirname, 'src/vendor/question-kit/src');
const localSotRoot = path.resolve(__dirname, '../_system/question-kit/src');
const useLocalSot = process.env.QUESTION_KIT_DEV === '1' && fs.existsSync(localSotRoot);
const kitRoot = useLocalSot ? localSotRoot : vendoredKitRoot;

function webLazyMathPlugin(): Plugin {
  const mathAutoPath = path.resolve(__dirname, 'services/mathCoreAuto.ts');
  const mathImplPath = path.resolve(__dirname, 'services/mathCoreImpl.ts');
  const mathBridgePath = path.resolve(__dirname, 'services/mathCoreBridge.ts');
  const renderGameplayPath = path.resolve(__dirname, 'src/rush-shell/renderGameplay.ts');
  return {
    name: 'brainrush-web-lazy-math',
    load(id) {
      if (id === mathAutoPath) {
        return `
import { registerMathCore } from ${JSON.stringify(mathBridgePath)};
registerMathCore({
  l: (q, wavePhase) => ({ text: q.prompt.text, answer: q.answer.canonical, options: q.options ? q.options.map((o) => o.value) : [q.answer.canonical], skillTag: q.skills.primary, wavePhase }),
  g: () => ({
    id: 'boot', subject: 'math', kind: 'math.arithmetic', responseMode: 'choice', gradeBand: 'G1-3', cost: 2,
    prompt: { text: '2 + 3 = ?' }, answer: { canonical: '5', display: '5' },
    options: ['5', '4', '6', '7'].map((v) => ({ value: v, display: v, isCorrect: v === '5' })),
    skills: { primary: 'op:add_sub', secondary: [] },
    costBreakdown: { total: 2, digitLoad: 1, operationLoad: 0.5, carryLoad: 0, borrowLoad: 0, tableLoad: 0, inverseLoad: 0, remainderLoad: 0, signedLoad: 0, multiStepLoad: 0, decimalLoad: 0, fractionLoad: 0, percentLoad: 0, algebraLoad: 0 },
  }),
  m: (text, answer) => ({ text, answer, options: [answer, '1', '2', '3'] }),
});
void import(${JSON.stringify(mathImplPath)}).then((m) => registerMathCore(m.CORE_MATH_ENGINE));
`;
      }
      return null;
    },
    transform(code, id) {
      if (id === renderGameplayPath) {
        return {
          code: `import { CORE_MATH_ENGINE as __qkMathCore } from ${JSON.stringify(mathImplPath)};\nimport { registerMathCore as __regMathCore } from ${JSON.stringify(mathBridgePath)};\n__regMathCore(__qkMathCore);\n${code}`,
          map: null,
        };
      }
      return null;
    },
  };
}

export default defineConfig({
  base: '/play/rush/',
  plugins: [webLazyMathPlugin()],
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
