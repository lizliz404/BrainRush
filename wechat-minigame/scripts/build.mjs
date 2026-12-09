import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const appRoot = resolve(scriptDir, '..');
const repoRoot = resolve(appRoot, '..');
const distDir = join(appRoot, 'dist');
const openDataOutDir = join(distDir, 'openDataContext');
const assetsOutDir = join(distDir, 'assets');

const releaseCn = process.env.WX_RELEASE_CN === '1' || process.env.WX_RELEASE_CN === 'true';
const appTitle = (process.env.WX_APP_TITLE || '头脑冲刺').trim() || '头脑冲刺';
const appId = (process.env.WX_APPID || '').trim();
const rewardedAdId = (process.env.WX_REWARDED_AD_ID || '').trim();

const require = createRequire(import.meta.url);
const esbuild = require(require.resolve('esbuild', { paths: [appRoot, repoRoot] }));

function totalBytes(dir) {
  let bytes = 0;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    bytes += stat.isDirectory() ? totalBytes(full) : stat.size;
  }
  return bytes;
}

rmSync(distDir, { recursive: true, force: true });
mkdirSync(openDataOutDir, { recursive: true });
mkdirSync(assetsOutDir, { recursive: true });

// 1. Bundle main game runtime (Zero-DOM pure Canvas 2D sharing src/game/*)
await esbuild.build({
  entryPoints: [join(appRoot, 'src/main.ts')],
  outfile: join(distDir, 'game.js'),
  bundle: true,
  charset: 'utf8',
  platform: 'neutral',
  mainFields: ['module', 'main'],
  conditions: ['import', 'module', 'default'],
  format: 'cjs',
  target: 'es2019',
  minify: true,
  legalComments: 'none',
  define: {
    'process.env.NODE_ENV': '"production"',
    __WX_CN_RELEASE__: releaseCn ? 'true' : 'false',
    __WX_APP_TITLE__: JSON.stringify(appTitle),
    __WX_REWARDED_AD_ID__: JSON.stringify(rewardedAdId),
  },
});

// 2. Bundle Zero-Server Open Data Context (Friend & Group Leaderboard + Surpass Friend card)
await esbuild.build({
  entryPoints: [join(appRoot, 'openDataContext/index.ts')],
  outfile: join(openDataOutDir, 'index.js'),
  bundle: true,
  charset: 'utf8',
  platform: 'neutral',
  format: 'cjs',
  target: 'es2019',
  minify: true,
  legalComments: 'none',
});

// 3. Copy configs & verified assets
cpSync(join(appRoot, 'template/game.json'), join(distDir, 'game.json'));
const projectConfig = JSON.parse(readFileSync(join(appRoot, 'template/project.config.json'), 'utf8'));
if (appId) projectConfig.appid = appId;
writeFileSync(join(distDir, 'project.config.json'), `${JSON.stringify(projectConfig, null, 2)}\n`);

const rosterSrc = join(repoRoot, 'src/assets/pixel-roster.png');
const shareSrc = join(appRoot, 'assets/share-5x4.png');
const licenseSrc = join(appRoot, 'assets/THIRD-PARTY-LICENSES.txt');

for (const reqPath of [rosterSrc, shareSrc, licenseSrc]) {
  if (!existsSync(reqPath)) {
    throw new Error(`Missing required WeChat Mini-Game asset: ${reqPath}`);
  }
}

cpSync(rosterSrc, join(assetsOutDir, 'pixel-roster.png'));
cpSync(shareSrc, join(assetsOutDir, 'share-5x4.png'));
cpSync(licenseSrc, join(distDir, 'THIRD-PARTY-LICENSES.txt'));

const gameJsBytes = statSync(join(distDir, 'game.js')).size;
const openDataBytes = statSync(join(openDataOutDir, 'index.js')).size;
const distBytes = totalBytes(distDir);
const modeLabel = releaseCn ? `cn-release (${appTitle})` : `dev (${appTitle})`;

console.log(
  `built brainrush wechat-minigame [${modeLabel}, appid=${projectConfig.appid}] -> ` +
    `dist/game.js ${(gameJsBytes / 1024).toFixed(1)} KB, ` +
    `openDataContext/index.js ${(openDataBytes / 1024).toFixed(1)} KB, ` +
    `total dist/ ${(distBytes / 1024).toFixed(1)} KB`,
);
