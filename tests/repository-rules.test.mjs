import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';
import { repositoryProblems } from '../scripts/lib/branch/check/repository-rules.mjs';
import { temporary } from './helpers.mjs';

function privateWorktree(t) {
  const root = temporary(t);
  fs.mkdirSync(path.join(root, '.state'), { mode: 0o700 });
  fs.mkdirSync(path.join(root, 'inbox'), { mode: 0o700 });
  fs.writeFileSync(path.join(root, 'brain.config.local.json'), '{}\n', { mode: 0o600 });
  for (const name of ['.state', 'inbox']) fs.chmodSync(path.join(root, name), 0o700);
  fs.chmodSync(path.join(root, 'brain.config.local.json'), 0o600);
  return root;
}

test('owner-only private storage copied into a worktree passes', t => {
  assert.deepEqual(repositoryProblems(privateWorktree(t)), []);
});

test('group or other access to each private path is rejected with its required mode', t => {
  for (const [name, broad, mode] of [
    ['.state', 0o750, '0700'],
    ['inbox', 0o705, '0700'],
    ['brain.config.local.json', 0o640, '0600'],
    ['brain.config.local.json', 0o604, '0600'],
  ]) {
    const root = privateWorktree(t);
    fs.chmodSync(path.join(root, name), broad);
    assert.deepEqual(
      repositoryProblems(root),
      [`Private storage permissions are too broad: ${name} must be ${mode}`],
      `${name} ${broad.toString(8)}`,
    );
  }
});

test('tool settings are rejected at the root and in nested folders, even with mixed case', t => {
  for (const dir of ['.agents', '.codex', '.claude', '.cursor', '.grok', 'nested/.CodeX']) {
    const root = privateWorktree(t);
    fs.mkdirSync(path.join(root, dir), { recursive: true });
    assert.deepEqual(repositoryProblems(root), ['Brain contains a tool-discovered directory'], dir);
  }
});

test('discovery links are rejected by name without following their targets', t => {
  const root = privateWorktree(t);
  const external = temporary(t);
  fs.mkdirSync(path.join(external, '.grok'));
  fs.symlinkSync(external, path.join(root, 'ordinary'));
  assert.deepEqual(repositoryProblems(root), []);
  fs.symlinkSync(external, path.join(root, '.CoDeX'));
  fs.mkdirSync(path.join(root, 'nested'));
  fs.symlinkSync('absent', path.join(root, 'nested', '.claude'));
  assert.deepEqual(
    repositoryProblems(root),
    Array(2).fill('Brain contains a tool-discovered directory'),
  );
});

test('force-staging ignored agent settings fails the staged privacy check', t => {
  const root = privateWorktree(t);
  const file = '.codex/hooks.json';
  fs.mkdirSync(path.join(root, '.codex'));
  fs.writeFileSync(path.join(root, file), '{}');
  fs.writeFileSync(path.join(root, '.gitignore'), '/.codex/\n');
  execFileSync('git', ['init', '--quiet'], { cwd: root });
  execFileSync('git', ['add', '--force', file], { cwd: root });
  const staged = execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      [
        "import {stagedEntries} from './scripts/lib/branch/check/entries.mjs';",
        'const issues=[];const files=stagedEntries(issues);console.log(JSON.stringify([issues,files.length]));',
      ].join(''),
    ],
    {
      encoding: 'utf8',
      env: { PATH: process.env.PATH, GIT_DIR: path.join(root, '.git'), GIT_WORK_TREE: root },
    },
  );
  assert.deepEqual(JSON.parse(staged), [['Tool discovery files cannot be staged'], 0]);
});
