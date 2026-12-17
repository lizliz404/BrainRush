import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const appRoot = resolve(scriptDir, '..');
const distDir = join(appRoot, 'dist');
const wechatConfig = JSON.parse(readFileSync(join(appRoot, 'wechat.config.json'), 'utf8'));

function parseFlagValue(args, flag) {
  const eq = args.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = args.indexOf(flag);
  if (idx >= 0 && idx + 1 < args.length) return args[idx + 1];
  return undefined;
}

function expandHome(p) {
  if (!p) return p;
  if (p === '~') return homedir();
  if (p.startsWith('~/')) return join(homedir(), p.slice(2));
  return p;
}

function parseEnvFile(contents) {
  const out = {};
  for (const rawLine of contents.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const sep = line.indexOf('=');
    if (sep <= 0) continue;
    const key = line.slice(0, sep).trim().replace(/^export\s+/, '');
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
    let val = line.slice(sep + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

const explicitEnvFile = (process.env.WX_ENV_FILE || '').trim();
const envCandidates = explicitEnvFile
  ? [expandHome(explicitEnvFile)]
  : [
      join(homedir(), '.agents/secrets/wechat-minigame-brainrush.env'),
      join(homedir(), '.agents/env/wechat-minigame-brainrush.env'),
      join(homedir(), '.agents/env/wechat-minigame-test.env'),
      join(homedir(), '.agents/secrets/wechat-minigame-test.env'),
    ];
const envPath = envCandidates.find((p) => existsSync(p)) || envCandidates[0];
const envDefaults = existsSync(envPath) ? parseEnvFile(readFileSync(envPath, 'utf8')) : {};
const explicitAppId = (process.env.WX_APPID || '').trim();
const fileAppId = (envDefaults.WX_APPID || '').trim();
const appIdOverridden = Boolean(explicitAppId && fileAppId && explicitAppId !== fileAppId);
const envVal = (k) => (process.env[k] !== undefined ? process.env[k] : envDefaults[k]);
const scopedEnvVal = (k) =>
  process.env[k] !== undefined ? process.env[k] : appIdOverridden ? undefined : envDefaults[k];

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const preview = args.includes('--preview');
const appTitle = String(wechatConfig.cnRequiredTitle || wechatConfig.title || '').trim();
const configVersion = String(wechatConfig.version || '').trim();
if (!configVersion) {
  console.error('upload failed: wechat.config.json must declare non-empty "version".');
  process.exit(1);
}
const appId = (envVal('WX_APPID') || '').trim();
const version = (parseFlagValue(args, '--version') || envVal('WX_VERSION') || configVersion).trim();
if (!version) {
  console.error('upload failed: version must not be empty.');
  process.exit(1);
}
const desc = (parseFlagValue(args, '--desc') || envVal('WX_DESC') || `${appTitle} v${version} CN release`).trim();
const qrcodeOut = parseFlagValue(args, '--qrcode-out') || envVal('WX_QRCODE_OUT');

const resolvedAppId = appId || (dryRun ? '<WX_APPID>' : '');
const defaultKeyPath = join(homedir(), '.agents/secrets', `wechat-private.${resolvedAppId}.key`);
const privateKeyPath = expandHome((scopedEnvVal('WX_PRIVATE_KEY_PATH') || defaultKeyPath).trim());
const inlinePrivateKey = scopedEnvVal('WX_PRIVATE_KEY') || '';
const rewardedAdId = (scopedEnvVal('WX_REWARDED_AD_ID') || '').trim();

if (!dryRun) {
  if (!appId || appId === 'touristappid') {
    console.error('upload failed: WX_APPID is required and must not be "touristappid".');
    process.exit(1);
  }
  if (!inlinePrivateKey && !existsSync(privateKeyPath)) {
    console.error(`upload failed: missing miniprogram-ci RSA private key at ${privateKeyPath}`);
    process.exit(1);
  }
}

const repoRoot = resolve(appRoot, '..');
const childEnv = {
  ...process.env,
  WX_RELEASE_CN: '1',
  WX_VERSION: version,
  ...(appId ? { WX_APPID: appId } : {}),
  ...(rewardedAdId ? { WX_REWARDED_AD_ID: rewardedAdId } : {}),
};

execFileSync(process.execPath, [join(scriptDir, 'build.mjs')], { cwd: appRoot, env: childEnv, stdio: 'inherit' });
execFileSync(process.execPath, [join(scriptDir, 'verify-wechat-purity.mjs'), '--release-cn'], {
  cwd: appRoot,
  env: childEnv,
  stdio: 'inherit',
});
execFileSync('npm', ['run', 'check'], { cwd: repoRoot, env: childEnv, stdio: 'inherit' });
execFileSync('npm', ['run', 'test:wechat'], { cwd: repoRoot, env: childEnv, stdio: 'inherit' });

const projectConfig = {
  appid: resolvedAppId,
  type: 'miniGame',
  projectPath: distDir,
  ...(inlinePrivateKey ? { privateKey: '<redacted>' } : { privateKeyPath }),
  ignores: ['node_modules/**/*'],
};

if (dryRun) {
  console.log(
    JSON.stringify(
      {
        dryRun: true,
        action: preview ? 'miniprogram-ci.preview' : 'miniprogram-ci.upload',
        releaseMode: 'WX_RELEASE_CN=1',
        appTitle,
        project: projectConfig,
        options: { version, desc, setting: { es6: false, minify: false } },
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

function loadMiniprogramCi() {
  const req = createRequire(import.meta.url);
  try {
    return req('miniprogram-ci');
  } catch {
    // Fall back to global miniprogram-ci or the copy bundled with @weadmin/minigame-helper
  }
  let globalRoot = '';
  try {
    globalRoot = execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim();
  } catch {
    // ignore if npm is unavailable
  }
  const searchPaths = globalRoot
    ? [globalRoot, join(globalRoot, '@weadmin/minigame-helper/node_modules')]
    : [];
  const resolved = req.resolve('miniprogram-ci', { paths: searchPaths });
  return req(resolved);
}

const ci = loadMiniprogramCi();
const project = new ci.Project({
  ...projectConfig,
  ...(inlinePrivateKey ? { privateKey: inlinePrivateKey } : { privateKeyPath }),
});
const result = preview
  ? await ci.preview({
      project,
      version,
      desc,
      setting: { es6: false, minify: false },
      ...(qrcodeOut ? { qrcodeFormat: 'image', qrcodeOutputDest: resolve(qrcodeOut) } : { qrcodeFormat: 'terminal' }),
    })
  : await ci.upload({
      project,
      version,
      desc,
      setting: { es6: false, minify: false },
    });

console.log('miniprogram-ci complete:', JSON.stringify(result));
