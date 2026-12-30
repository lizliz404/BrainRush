import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const appRoot = resolve(scriptDir, '..');
const repoRoot = resolve(appRoot, '..');
const distDir = join(appRoot, 'dist');
const linkFile = join(distDir, '.taptap-play.json');
const savedLink = existsSync(linkFile) ? readFileSync(linkFile) : null;

rmSync(distDir, { recursive: true, force: true });
execFileSync('npx', ['vite', 'build', '--config', join(appRoot, 'vite.config.ts')], {
  cwd: repoRoot,
  stdio: 'inherit',
});
if (savedLink) writeFileSync(linkFile, savedLink);

const localesOut = join(distDir, 'locales');
mkdirSync(localesOut, { recursive: true });
copyFileSync(join(appRoot, 'game.json'), join(distDir, 'game.json'));
copyFileSync(join(appRoot, 'cover.webp'), join(distDir, 'cover.webp'));
copyFileSync(join(appRoot, 'xd-i18n.js'), join(distDir, 'xd-i18n.js'));
copyFileSync(join(appRoot, 'locales', 'zh-CN.json'), join(localesOut, 'zh-CN.json'));
copyFileSync(join(appRoot, 'locales', 'en.json'), join(localesOut, 'en.json'));
console.log(`BrainRush taptap-play build ok: ${distDir}`);
