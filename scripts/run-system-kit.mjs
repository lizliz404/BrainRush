#!/usr/bin/env node
// Runs a sibling studio kit from _system/ even when this repo lives in an
// isolated worktree (where ../_system is not a sibling). Resolves
// GAME_SYSTEM_DIR, then parent/ancestor _system folders, then ~/dev/game/_system.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [kitRel, ...args] = process.argv.slice(2);
if (!kitRel) {
  console.error('Usage: node scripts/run-system-kit.mjs <kit>/<entry.mjs> [...args]');
  process.exit(2);
}

const candidates = [
  process.env.GAME_SYSTEM_DIR,
  path.resolve(root, '../_system'),
  path.resolve(root, '../../_system'),
  path.resolve(root, '../../../_system'),
  path.join(process.env.HOME || '', 'dev/game/_system'),
].filter(Boolean);

const systemDir = candidates.find((dir) => existsSync(path.join(dir, kitRel)));
if (!systemDir) {
  console.error(`Could not locate _system kit ${kitRel}. Set GAME_SYSTEM_DIR to the studio _system folder.`);
  process.exit(2);
}

const result = spawnSync(process.execPath, [path.join(systemDir, kitRel), ...args], {
  cwd: root,
  stdio: 'inherit',
});
process.exit(result.status ?? 1);
