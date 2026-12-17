import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';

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
const configVersion = String(wechatConfig.version || '').trim();
if (!configVersion) throw new Error('wechat.config.json must declare non-empty "version"');
const appVersion = (process.env.WX_VERSION || configVersion).trim();
if (!appVersion) throw new Error('WX_VERSION must not be empty');
const parsedSampleRate = Number(process.env.WX_TELEMETRY_SAMPLE_RATE ?? '0.15');
const telemetrySampleRate = Math.max(0, Math.min(1, Number.isFinite(parsedSampleRate) ? parsedSampleRate : 0.15));

const require = createRequire(import.meta.url);
const esbuild = require(require.resolve('esbuild', { paths: [appRoot, repoRoot] }));

const POS_LABELS = ['', 'n', 'v', 'adj', 'adv', 'phr', 'prep', 'pron', 'conj', 'num', 'art', 'aux', 'int'];
const POS_MAP = Object.fromEntries(POS_LABELS.map((v, i) => [v, i]));
const CEFR_MAP = { A1: 0, A2: 1, B1: 2 };

function packVocabJoint(tsv1, tsv2) {
  const l1 = tsv1.trim().split('\n');
  const l2 = tsv2.trim().split('\n');
  const en = [];
  const zh = [];
  const meta = [];
  for (const line of [...l1, ...l2]) {
    const [e, z, p, c, g] = line.split('\t');
    en.push(e);
    zh.push(z);
    meta.push(((POS_MAP[p] || 0) << 4) | ((CEFR_MAP[c] ?? 1) << 2) | (Number(g) || 2));
  }
  const enBuf = Buffer.from(`${en.join('\n')}\0`, 'latin1');
  const zhBuf = Buffer.from(zh.join('\n'), 'utf16le');
  const hdr = Buffer.allocUnsafe(6);
  hdr.writeUInt16LE(l1.length, 0);
  hdr.writeUInt32LE(zhBuf.length, 2);
  return Buffer.concat([hdr, enBuf, zhBuf, Buffer.from(meta)]);
}

function createQkitWxPackPlugin() {
  const primPath = resolve(repoRoot, 'src/vendor/question-kit/src/packs/vocab-primary.ts');
  const midPath = resolve(repoRoot, 'src/vendor/question-kit/src/packs/vocab-middle.ts');
  const readPackData = (filePath) => {
    const src = readFileSync(filePath, 'utf8');
    const id = src.match(/id:\s*'([^']+)'/)?.[1] ?? 'vocab';
    const version = src.match(/version:\s*'([^']+)'/)?.[1] ?? '1.0.0';
    const data = src.match(/data:\s*`([\s\S]*)`/)?.[1] ?? '';
    return { id, version, data };
  };
  const p1 = readPackData(primPath);
  const p2 = readPackData(midPath);
  const compressed = deflateRawSync(packVocabJoint(p1.data, p2.data), { level: 9 });
  writeFileSync(join(assetsOutDir, 'vocab.bin'), compressed);

  return {
    name: 'qkit-wx-pack-compress',
    setup(build) {
      build.onResolve({ filter: /^qkit-wx-packs-runtime$/ }, () => ({
        path: 'qkit-wx-packs-runtime',
        namespace: 'qkit-wx-packs',
      }));
      build.onLoad({ filter: /.*/, namespace: 'qkit-wx-packs' }, () => ({
        contents: `
const POS = ${JSON.stringify(POS_LABELS)};
const CEFR = ['A1', 'A2', 'B1'];

function inflateRaw(src) {
  let pos = 0, bitBuf = 0, bitCnt = 0;
  const bits = (n) => {
    while (bitCnt < n) { bitBuf |= (src[pos++] || 0) << bitCnt; bitCnt += 8; }
    const v = bitBuf & ((1 << n) - 1);
    bitBuf >>>= n; bitCnt -= n;
    return v;
  };
  const buildTree = (lens, count) => {
    const bl = new Array(16).fill(0), next = new Array(16).fill(0);
    for (let i = 0; i < count; i++) bl[lens[i]]++;
    bl[0] = 0;
    let code = 0;
    for (let b = 1; b <= 15; b++) { code = (code + bl[b - 1]) << 1; next[b] = code; }
    const map = new Map();
    for (let i = 0; i < count; i++) {
      const l = lens[i];
      if (l) map.set((l << 16) | next[l]++, i);
    }
    return map;
  };
  const decodeSym = (map) => {
    let c = 0;
    for (let l = 1; l <= 15; l++) {
      c = (c << 1) | bits(1);
      const sym = map.get((l << 16) | c);
      if (sym !== undefined) return sym;
    }
    throw new Error('huff');
  };
  const fixLit = new Uint8Array(288);
  for (let i = 0; i < 288; i++) fixLit[i] = i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8;
  const FIX_L = buildTree(fixLit, 288), FIX_D = buildTree(new Uint8Array(32).fill(5), 32);
  const CL = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
  const LB = [3], LE = [0], DB = [1], DE = [0];
  for (let i = 1; i < 29; i++) { const e = i < 8 ? 0 : (i - 4) >> 2; LE[i] = e > 5 ? 0 : e; LB[i] = i === 28 ? 258 : LB[i - 1] + (1 << LE[i - 1]); }
  for (let i = 1; i < 30; i++) { DE[i] = i < 4 ? 0 : (i - 2) >> 1; DB[i] = DB[i - 1] + (1 << DE[i - 1]); }
  const out = [];
  let bfinal = 0;
  do {
    bfinal = bits(1);
    const btype = bits(2);
    if (btype === 0) {
      bitBuf = 0; bitCnt = 0;
      const len = src[pos++] | (src[pos++] << 8);
      pos += 2;
      for (let i = 0; i < len; i++) out.push(src[pos++]);
    } else {
      let lt = FIX_L, dt = FIX_D;
      if (btype === 2) {
        const hlit = bits(5) + 257, hdist = bits(5) + 1, hclen = bits(4) + 4;
        const cl = new Uint8Array(19);
        for (let i = 0; i < hclen; i++) cl[CL[i]] = bits(3);
        const ct = buildTree(cl, 19);
        const lens = new Uint8Array(hlit + hdist);
        for (let i = 0; i < hlit + hdist; ) {
          const s = decodeSym(ct);
          if (s < 16) lens[i++] = s;
          else {
            const rep = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7);
            const v = s === 16 ? lens[i - 1] : 0;
            for (let r = 0; r < rep; r++) lens[i++] = v;
          }
        }
        lt = buildTree(lens.subarray(0, hlit), hlit);
        dt = buildTree(lens.subarray(hlit), hdist);
      }
      for (;;) {
        const s = decodeSym(lt);
        if (s === 256) break;
        if (s < 256) out.push(s);
        else {
          const li = s - 257;
          const len = LB[li] + (LE[li] ? bits(LE[li]) : 0);
          const di = decodeSym(dt);
          const dist = DB[di] + (DE[di] ? bits(DE[di]) : 0);
          for (let k = 0; k < len; k++) out.push(out[out.length - dist]);
        }
      }
    }
  } while (!bfinal);
  return new Uint8Array(out);
}

let decoded = null;
export function getPackData(idx) {
  if (!decoded) {
    const raw = inflateRaw(new Uint8Array(wx.getFileSystemManager().readFileSync('assets/vocab.bin')));
    const n1 = raw[0] | (raw[1] << 8);
    const zhBytes = raw[2] | (raw[3] << 8) | (raw[4] << 16) | (raw[5] << 24);
    let z1 = 6, enStr = '';
    while (z1 < raw.length && raw[z1] !== 0) enStr += String.fromCharCode(raw[z1++]);
    let zhStr = '';
    const zhStart = z1 + 1, zhEnd = zhStart + zhBytes;
    for (let i = zhStart; i < zhEnd; i += 2) zhStr += String.fromCharCode(raw[i] | (raw[i + 1] << 8));
    const en = enStr.split('\\n'), zh = zhStr.split('\\n'), lines = new Array(en.length);
    for (let i = 0; i < en.length; i++) {
      const m = raw[zhEnd + i];
      lines[i] = en[i] + '\\t' + zh[i] + '\\t' + POS[m >> 4] + '\\t' + CEFR[(m >> 2) & 3] + '\\t' + (m & 3);
    }
    decoded = [lines.slice(0, n1).join('\\n'), lines.slice(n1).join('\\n')];
  }
  return decoded[idx];
}
`,
        loader: 'js',
      }));
      build.onLoad({ filter: /question-kit\/src\/packs\/vocab-primary\.ts$/ }, () => ({
        contents: `import { getPackData } from 'qkit-wx-packs-runtime'; export const PACK = { id: '${p1.id}', version: '${p1.version}', format: 'tsv', get data() { return getPackData(0); } };`,
        loader: 'js',
      }));
      build.onLoad({ filter: /question-kit\/src\/packs\/vocab-middle\.ts$/ }, () => ({
        contents: `import { getPackData } from 'qkit-wx-packs-runtime'; export const PACK = { id: '${p2.id}', version: '${p2.version}', format: 'tsv', get data() { return getPackData(1); } };`,
        loader: 'js',
      }));
      build.onLoad({ filter: /services\/mathService\.ts$/ }, () => ({
        contents: `import { Difficulty, NumberRangeMode, OperationFocus } from './types';
import { getMathDifficultyShape, getTargetMathCostBand } from './services/mathCoreBridge';
import { generateCoreMathQuestion, generateMathDistractorsForMistake, toLegacyMathQuestion } from './services/mathCoreImpl';
export { getMathDifficultyShape, getTargetMathCostBand, toLegacyMathQuestion, generateCoreMathQuestion, generateMathDistractorsForMistake };
const D = { operationFocus: OperationFocus.RANDOM, numberRange: NumberRangeMode.RANDOM, allowRemainder: false, allowNegative: false };
export const generateQuestion = (s, d = Difficulty.NORMAL, t = D, r = Math.random, e) => toLegacyMathQuestion(generateCoreMathQuestion(s, d, t, r, e), e ? e.wavePhase : undefined);`,
        resolveDir: repoRoot,
        loader: 'js',
      }));
    },
  };
}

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
  plugins: [createQkitWxPackPlugin()],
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
const uiFontSrc = join(repoRoot, 'src/assets/fonts/alimama-shuheiti-ui.ttf');
const bgmBedSrc = join(repoRoot, 'src/assets/bgm-bed.mp3');
const shareCardRel = String(wechatConfig.shareCard || 'assets/share-5x4.png').replace(/^\/+/, '');
const shareSrc = join(appRoot, shareCardRel);
const licenseSrc = join(appRoot, 'assets/THIRD-PARTY-LICENSES.txt');

for (const reqPath of [rosterSrc, uiFontSrc, shareSrc, licenseSrc]) {
  if (!existsSync(reqPath)) {
    throw new Error(`Missing required WeChat Mini-Game asset: ${reqPath}`);
  }
}

cpSync(rosterSrc, join(assetsOutDir, 'pixel-roster.png'));
cpSync(uiFontSrc, join(assetsOutDir, 'alimama-shuheiti-ui.ttf'));
if (existsSync(bgmBedSrc)) cpSync(bgmBedSrc, join(assetsOutDir, 'bgm-bed.mp3'));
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
