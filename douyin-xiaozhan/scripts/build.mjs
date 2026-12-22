#!/usr/bin/env node
// Bundles the shared BrainRush core bridge (douyin-xiaozhan/src/core.ts) into a
// single ESM file (douyin-xiaozhan/brainrush-core.js) consumed by shared.js and
// scenes/*.js. The Douyin container never sees TypeScript or repo paths outside
// douyin-xiaozhan/. Run: npm run build:dy (repository root).

import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const appRoot = resolve(scriptDir, '..');
const repoRoot = resolve(appRoot, '..');

const require = createRequire(import.meta.url);
const esbuild = require(require.resolve('esbuild', { paths: [appRoot, repoRoot] }));

const result = await esbuild.build({
  entryPoints: [join(appRoot, 'src/core.ts')],
  outfile: join(appRoot, 'brainrush-core.js'),
  bundle: true,
  charset: 'utf8',
  platform: 'neutral',
  mainFields: ['module', 'main'],
  conditions: ['import', 'module', 'default'],
  format: 'esm',
  target: 'es2020',
  minify: true,
  legalComments: 'none',
  alias: {
    '@question-kit/math': join(repoRoot, 'src/vendor/question-kit/src/math'),
    '@question-kit/core': join(repoRoot, 'src/vendor/question-kit/src/core'),
  },
  define: {
    'process.env.NODE_ENV': '"production"',
    __WX_CN_RELEASE__: 'false',
  },
});

if (result.errors.length > 0) {
  console.error(result.errors);
  process.exit(1);
}
console.log('built douyin-xiaozhan/brainrush-core.js');
