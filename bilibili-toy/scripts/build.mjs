import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const appRoot = resolve(scriptDir, '..');
const repoRoot = resolve(appRoot, '..');
const distDir = join(appRoot, 'dist');

rmSync(distDir, { recursive: true, force: true });
execFileSync('npx', ['vite', 'build', '--config', join(appRoot, 'vite.config.ts')], {
  cwd: repoRoot,
  stdio: 'inherit',
});
console.log(`BrainRush bilibili-toy build ok: ${distDir}`);
