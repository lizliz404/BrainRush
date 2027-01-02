import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const root = process.cwd();
const playRushDir = path.join(root, 'dist', 'play', 'rush');
const assetsDir = path.join(playRushDir, 'assets');

const MAX_INITIAL_BYTES = 88 * 1024; // 88 KB raw budget (lazy audioCore + deferred JetBrains Mono)
const MAX_SHELL_FILE_LINES = 600;

const failures: string[] = [];
const receipts: string[] = [];

function fail(msg: string) {
  failures.push(msg);
}

function pass(msg: string) {
  receipts.push(msg);
}

function walkSourceFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walkSourceFiles(full));
    else if (/\.(ts|tsx|js|mjs)$/.test(entry) && !entry.endsWith('.d.ts')) out.push(full);
  }
  return out.sort();
}

// 1. Forbidden reintroduced legacy / divergent files
const forbiddenPaths = [
  'data/cloze.ts',
  'wechat-minigame/src/wx-word-pack.ts',
  'App.tsx',
  'components',
];
for (const rel of forbiddenPaths) {
  if (existsSync(path.join(root, rel))) {
    fail(`forbidden legacy path reintroduced: ${rel}`);
  }
}
if (!failures.length) {
  pass('legacy guard ok: data/cloze.ts, wx-word-pack.ts, App.tsx, components/ absent');
}

// 2. Modularity gate: <= 600 lines for every file in src/rush-shell/, src/canvas-kit/, wechat-minigame/src/
const auditedDirs = ['src/rush-shell', 'src/canvas-kit', 'wechat-minigame/src'];
let maxObservedLines = 0;
let maxObservedFile = '';
let auditedCount = 0;
for (const relDir of auditedDirs) {
  const files = walkSourceFiles(path.join(root, relDir));
  for (const full of files) {
    auditedCount += 1;
    const lines = readFileSync(full, 'utf8').split('\n').length;
    const rel = path.relative(root, full);
    if (lines > maxObservedLines) {
      maxObservedLines = lines;
      maxObservedFile = rel;
    }
    if (lines > MAX_SHELL_FILE_LINES) {
      fail(`${rel} has ${lines} lines (cap: ${MAX_SHELL_FILE_LINES})`);
    }
  }
}
pass(`file-size gate ok: ${auditedCount} files checked (max ${maxObservedLines} lines in ${maxObservedFile}, cap ${MAX_SHELL_FILE_LINES})`);

// 3. Initial Web JS+CSS bundle budget (<= 95 KB raw), decoupled RushSimulation, 1-RTT menu, & zero React runtime leak
const indexHtmlPath = path.join(playRushDir, 'index.html');
if (!existsSync(indexHtmlPath) || !existsSync(assetsDir)) {
  fail('dist/play/rush/ build output missing (run vite build before verify:arch)');
} else {
  const html = readFileSync(indexHtmlPath, 'utf8');
  const scriptSrcs = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+\.js)["']/gi)].map((m) => m[1]);
  const cssHrefs = [...html.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*\bhref=["']([^"']+\.css)["']/gi)].map((m) => m[1]);
  const initialRefs = [...scriptSrcs, ...cssHrefs].filter((ref) => ref.includes('/play/rush/assets/'));

  if (initialRefs.length === 0) {
    fail('dist/play/rush/index.html references no /play/rush/assets/ initial JS/CSS files');
  } else {
    let rawTotal = 0;
    let gzipTotal = 0;
    const parts: string[] = [];
    for (const ref of initialRefs) {
      const fileName = path.basename(ref);
      const full = path.join(assetsDir, fileName);
      if (!existsSync(full)) {
        fail(`missing initial asset referenced by index.html: ${fileName}`);
        continue;
      }
      const buf = readFileSync(full);
      const gz = gzipSync(buf).length;
      rawTotal += buf.length;
      gzipTotal += gz;
      parts.push(`${fileName}=${(buf.length / 1024).toFixed(2)}KB`);
    }
    if (rawTotal > MAX_INITIAL_BYTES) {
      fail(
        `dist/play/rush/ initial JS+CSS ${(rawTotal / 1024).toFixed(2)} KB exceeds ${(MAX_INITIAL_BYTES / 1024).toFixed(0)} KB cap (${parts.join(', ')})`,
      );
    } else {
      pass(
        `web initial JS+CSS ok: ${(rawTotal / 1024).toFixed(2)} KB raw (${rawTotal} B) / ${(gzipTotal / 1024).toFixed(2)} KB gzip (${gzipTotal} B) <= ${(MAX_INITIAL_BYTES / 1024).toFixed(0)} KB [${parts.join(', ')}]`,
      );
    }

    // Assert RushSimulation / mathService / mastery are NOT pulled into the Web initial entry chunk
    const entryLeakPatterns = [
      { re: /rescueGrant\s*\([^)]*\)\s*\{/, label: 'RushSimulation class body' },
      { re: /handleArenaTap\s*\([^)]*\)\s*\{/, label: 'RushSimulation.handleArenaTap body' },
      { re: /brainRushMastery_v1/, label: 'mastery.ts' },
      { re: /generateMathQuestion/, label: 'mathService.ts' },
      { re: /bedLoopMusicalSec/, label: 'audioCore.ts (must stay in deferred audioCore chunk)' },
    ];
    for (const ref of scriptSrcs.filter((r) => r.includes('/play/rush/assets/'))) {
      const fileName = path.basename(ref);
      const full = path.join(assetsDir, fileName);
      if (!existsSync(full)) continue;
      const code = readFileSync(full, 'utf8');
      for (const { re, label } of entryLeakPatterns) {
        if (re.test(code)) {
          fail(`dist/play/rush/assets/${fileName} leaks ${label} into Frame-0 Web entry chunk`);
        }
      }
    }
    const simChunkExists = readdirSync(assetsDir).some((f) => /^simulation-.*\.js$/i.test(f));
    if (!simChunkExists) {
      fail('expected deferred simulation-*.js chunk in dist/play/rush/assets/ (RushSimulation must stay out of entry)');
    }
    const audioChunkExists = readdirSync(assetsDir).some((f) => /^audioCore-.*\.js$/i.test(f));
    if (!audioChunkExists) {
      fail('expected deferred audioCore-*.js chunk in dist/play/rush/assets/ (ProceduralAudioCore must stay out of entry)');
    }
    pass('decoupled simulation & audio gate ok: RushSimulation, mathService, mastery, and audioCore absent from Web entry chunk');
  }

  // Zero React / ReactDOM leak in ANY dist/play/rush/assets/*.js chunk & 1-RTT menu check
  const reactLeakPatterns = [
    { re: /Symbol\.for\(["']react\.(?:element|transitional\.element|portal)["']\)/, label: 'React element symbol' },
    { re: /react-dom|react\/jsx-runtime|__REACT_DEVTOOLS_GLOBAL_HOOK__/, label: 'react-dom / jsx-runtime' },
    { re: /\bcreateRoot\b[\s\S]{0,60}\bhydrateRoot\b/, label: 'react-dom/client' },
  ];
  const jsFiles = readdirSync(assetsDir).filter((f) => f.endsWith('.js'));
  for (const f of jsFiles) {
    if (/^(?:stage3d|renderDock)-.*\.js$/i.test(f)) {
      fail(`dist/play/rush/assets/${f} must be bundled in entry chunk for 1-RTT Frame-0 menu boot`);
    }
    const code = readFileSync(path.join(assetsDir, f), 'utf8');
    for (const { re, label } of reactLeakPatterns) {
      if (re.test(code)) {
        fail(`dist/play/rush/assets/${f} leaks React runtime (${label})`);
      }
    }
  }
  pass(`zero-react & 1-RTT menu gate ok: ${jsFiles.length} JS chunks scanned in dist/play/rush/assets/`);
}

console.log('\nArchitecture Gate Receipts');
for (const r of receipts) console.log(`✓ ${r}`);

if (failures.length > 0) {
  console.error(`\nArchitecture gates FAILED (${failures.length} issue(s)):`);
  for (const f of failures) console.error(`✗ ${f}`);
  process.exit(1);
}
console.log('\nPASS: all Brain Rush architecture gates satisfied.');
