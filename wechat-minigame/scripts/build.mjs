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
const wechatConfig = JSON.parse(readFileSync(join(appRoot, 'wechat.config.json'), 'utf8'));
const appTitle = String(wechatConfig.cnRequiredTitle || wechatConfig.title || '').trim();
if (!appTitle) throw new Error('wechat.config.json must declare canonical title/cnRequiredTitle');
const appId = (process.env.WX_APPID || '').trim();
const rewardedAdId = (process.env.WX_REWARDED_AD_ID || '').trim();
const appVersion = (process.env.WX_VERSION || '1.0.1').trim() || '1.0.1';
const parsedSampleRate = Number(process.env.WX_TELEMETRY_SAMPLE_RATE ?? '0.15');
const telemetrySampleRate = Math.max(0, Math.min(1, Number.isFinite(parsedSampleRate) ? parsedSampleRate : 0.15));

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
    __WX_APP_VERSION__: JSON.stringify(appVersion),
    __WX_TELEMETRY_SAMPLE_RATE__: String(telemetrySampleRate),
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
const bgmBedSrc = join(repoRoot, 'src/assets/bgm-bed.mp3');
const bgmFeverSrc = join(repoRoot, 'src/assets/bgm-fever.mp3');
const shareCardRel = String(wechatConfig.shareCard || 'assets/share-5x4.png').replace(/^\/+/, '');
const shareSrc = join(appRoot, shareCardRel);
const licenseSrc = join(appRoot, 'assets/THIRD-PARTY-LICENSES.txt');

for (const reqPath of [rosterSrc, shareSrc, licenseSrc]) {
  if (!existsSync(reqPath)) {
    throw new Error(`Missing required WeChat Mini-Game asset: ${reqPath}`);
  }
}

cpSync(rosterSrc, join(assetsOutDir, 'pixel-roster.png'));
if (existsSync(bgmBedSrc)) cpSync(bgmBedSrc, join(assetsOutDir, 'bgm-bed.mp3'));
if (existsSync(bgmFeverSrc)) cpSync(bgmFeverSrc, join(assetsOutDir, 'bgm-fever.mp3'));
cpSync(shareSrc, join(distDir, shareCardRel));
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
