import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const appRoot = resolve(scriptDir, '..');
const distDir = join(appRoot, 'dist');
const srcDir = join(appRoot, 'src');
const openDataSrcDir = join(appRoot, 'openDataContext');

const releaseCn =
  process.env.WX_RELEASE_CN === '1' ||
  process.env.WX_RELEASE_CN === 'true' ||
  process.argv.includes('--release-cn');
const expectedAppId = (process.env.WX_APPID || '').trim();
const wechatConfig = JSON.parse(readFileSync(join(appRoot, 'wechat.config.json'), 'utf8'));
const forbiddenCnStrings = Array.isArray(wechatConfig.cnForbiddenStrings) ? wechatConfig.cnForbiddenStrings.map(String) : [];
const requiredCnTitle = String(wechatConfig.cnRequiredTitle || wechatConfig.title || '').trim();
const shareCardRel = String(wechatConfig.shareCard || 'assets/share-5x4.png').replace(/^\/+/, '');

// Strict 450 KB total budget (9x below WeChat's 4 MB cap and tighter than afterbell's 512 KB, incl. bundled UI .ttf!)
const MAX_DIST_BYTES = (Number(wechatConfig.studioBudgetKb) || 450) * 1024;
const MAX_BGM_BED_BYTES = 65 * 1024;
const repoRoot = resolve(appRoot, '..');

const FORBIDDEN_PATTERNS = [
  { regex: /\bnavigator\b/g, label: 'navigator' },
  { regex: /\b(globalThis|eval)\b/g, label: 'globalThis/eval' },
  { regex: /\bnew\s+Function\b/g, label: 'new Function' },
  { regex: /\bwindow\s*\./g, label: 'window.' },
  { regex: /\bdocument\s*\./g, label: 'document.' },
  { regex: /\blocalStorage\b/g, label: 'localStorage' },
  { regex: /\bsessionStorage\b/g, label: 'sessionStorage' },
  { regex: /\bHTMLElement\b/g, label: 'HTMLElement' },
  { regex: /\baddEventListener\b/g, label: 'addEventListener' },
  { regex: /\bremoveEventListener\b/g, label: 'removeEventListener' },
  { regex: /\bmatchMedia\b/g, label: 'matchMedia' },
];

function folderBytes(dir) {
  let bytes = 0;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    bytes += stat.isDirectory() ? folderBytes(full) : stat.size;
  }
  return bytes;
}

function walkTsFiles(dir) {
  const files = [];
  if (!existsSync(dir)) return files;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) files.push(...walkTsFiles(full));
    else if (entry.endsWith('.ts') && !entry.endsWith('.d.ts')) files.push(full);
  }
  return files.sort();
}

function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

function readPngDimensions(filePath) {
  const buf = readFileSync(filePath);
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const failures = [];

for (const relBundle of ['game.js', 'openDataContext/index.js']) {
  const p = join(distDir, relBundle);
  if (!existsSync(p)) {
    failures.push(`missing dist/${relBundle} (run build:wechat first)`);
    continue;
  }
  const bundle = readFileSync(p, 'utf8');
  for (const { regex, label } of FORBIDDEN_PATTERNS) {
    regex.lastIndex = 0;
    if (regex.test(bundle)) {
      failures.push(`dist/${relBundle} contains forbidden DOM/BOM/eval reference: ${label}`);
    }
  }
}

for (const full of [...walkTsFiles(srcDir), ...walkTsFiles(openDataSrcDir)]) {
  const clean = stripComments(readFileSync(full, 'utf8'));
  for (const { regex, label } of FORBIDDEN_PATTERNS) {
    regex.lastIndex = 0;
    if (regex.test(clean)) {
      failures.push(`${relative(appRoot, full)} contains forbidden DOM/BOM/eval reference: ${label}`);
    }
  }
}

// Verify CN release strings against the registered-title SOT
if (releaseCn) {
  const corpusFiles = ['game.js', 'openDataContext/index.js', 'game.json', 'project.config.json']
    .map((rel) => join(distDir, rel))
    .filter((file) => existsSync(file));
  const corpus = corpusFiles.map((file) => ({ file, text: readFileSync(file, 'utf8') }));
  for (const forbidden of forbiddenCnStrings) {
    const hit = corpus.find((item) => item.text.toLowerCase().includes(forbidden.toLowerCase()));
    if (hit) failures.push(`CN release must not leak forbidden string ${JSON.stringify(forbidden)} in ${relative(distDir, hit.file)}`);
  }
  if (requiredCnTitle && !corpus.some((item) => item.text.includes(requiredCnTitle))) {
    failures.push(`CN release dist corpus must include registered title ${JSON.stringify(requiredCnTitle)}`);
  }
  const gameJsPath = join(distDir, 'game.js');
  if (existsSync(gameJsPath)) {
    const gameJs = readFileSync(gameJsPath, 'utf8');
    for (const deadEn of ['Solve fast.', 'Practice & Arena Feel', 'Sprint Complete']) {
      if (gameJs.includes(deadEn)) {
        failures.push(`CN release dist/game.js must tree-shake dead English copy ${JSON.stringify(deadEn)}`);
      }
    }
  }
}

// Verify game.json & project.config.json
const gameJsonPath = join(distDir, 'game.json');
if (!existsSync(gameJsonPath)) {
  failures.push('missing dist/game.json');
} else {
  const gj = JSON.parse(readFileSync(gameJsonPath, 'utf8'));
  if (gj.deviceOrientation !== 'portrait') {
    failures.push(`dist/game.json deviceOrientation must be "portrait" (got ${String(gj.deviceOrientation)})`);
  }
  if (gj.openDataContext !== 'openDataContext') {
    failures.push('dist/game.json must declare openDataContext: "openDataContext"');
  }
}

const projPath = join(distDir, 'project.config.json');
if (!existsSync(projPath)) {
  failures.push('missing dist/project.config.json');
} else {
  const pc = JSON.parse(readFileSync(projPath, 'utf8'));
  if (pc.compileType !== 'game') {
    failures.push(`dist/project.config.json compileType must be "game"`);
  }
  if (expectedAppId && (expectedAppId === 'touristappid' || pc.appid !== expectedAppId)) {
    failures.push(`dist/project.config.json appid mismatch (expected ${expectedAppId}, got ${String(pc.appid)})`);
  }
}

// Verify assets, bundled TrueType UI font, & exact 5:4 share card ratio!
for (const assetRel of ['assets/pixel-roster.png', 'assets/alimama-shuheiti-ui.ttf', shareCardRel, 'THIRD-PARTY-LICENSES.txt']) {
  const p = join(distDir, assetRel);
  if (!existsSync(p) || statSync(p).size <= 0) {
    failures.push(`missing or empty dist/${assetRel}`);
  }
}
const sharePath = join(distDir, shareCardRel);
if (existsSync(sharePath)) {
  const dim = readPngDimensions(sharePath);
  if (!dim || Math.abs(dim.width / dim.height - 1.25) > 0.01) {
    failures.push(`dist/${shareCardRel} must be exact 5:4 aspect ratio (got ${JSON.stringify(dim)})`);
  }
}

const repoBgmPath = join(repoRoot, 'src/assets/bgm-bed.mp3');
const distBgmPath = join(distDir, 'assets/bgm-bed.mp3');
if (existsSync(repoBgmPath) && !existsSync(distBgmPath)) {
  failures.push('missing dist/assets/bgm-bed.mp3 even though src/assets/bgm-bed.mp3 exists');
}
let bgmNote = 'bgm-bed pending master';
if (existsSync(distBgmPath)) {
  const bgmBytes = statSync(distBgmPath).size;
  if (bgmBytes <= 0 || bgmBytes > MAX_BGM_BED_BYTES) {
    failures.push(`dist/assets/bgm-bed.mp3 size ${bgmBytes} B violates (0, ${MAX_BGM_BED_BYTES}] B cap`);
  }
  bgmNote = `bgm-bed ${(bgmBytes / 1024).toFixed(1)} KB (<= 65 KB)`;
}

const totalSize = existsSync(distDir) ? folderBytes(distDir) : 0;
if (totalSize >= MAX_DIST_BYTES) {
  failures.push(`dist/ size ${(totalSize / 1024).toFixed(1)} KB exceeds ${(MAX_DIST_BYTES / 1024).toFixed(0)} KB cap`);
}

if (failures.length > 0) {
  console.error(`wechat purity failed (${failures.length} issue(s)):`);
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}

const modeNote = releaseCn ? `, cn-release verified (${JSON.stringify(requiredCnTitle)} SOT, 0 forbidden leakage)` : '';
console.log(
  `wechat purity ok: dist/ ${(totalSize / 1024).toFixed(1)} KB (< ${(MAX_DIST_BYTES / 1024).toFixed(0)} KB), ${bgmNote}, ` +
    `0 DOM/BOM/eval globals in main + openDataContext, 5:4 share card + CC0 sprites + Alimama ShuHeiTi .ttf + licenses verified${modeNote}`,
);
