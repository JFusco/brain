import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { readFileSync, lstatSync } from 'node:fs';
import { materialize } from './vendor.mjs';
import { lint } from './policy.mjs';
const git = (...args) => execFileSync('git', args, { maxBuffer: 32 * 1024 * 1024 });
export function validate(p, canLint) {
  assert.equal(git('status', '--porcelain').length, 0, 'Dirty checkout');
  materialize(p.edits);
  git('add', '--', ...p.edits.keys());
  const wanted = [...p.edits.keys()].sort();
  function inspect() {
    const changed = git('diff', '--cached', '--name-only', '-z')
      .toString()
      .split('\0')
      .filter(Boolean);
    assert.deepEqual(changed.sort(), wanted);
    assert.equal(git('diff', '--name-only').length, 0);
    assert.equal(git('ls-files', '-o', '--exclude-standard').length, 0);
    for (const [file, bytes] of p.edits) {
      assert.ok(lstatSync(file).isFile());
      assert.deepEqual(readFileSync(file), bytes);
      assert.deepEqual(git('show', ':' + file), bytes);
    }
  }
  inspect();
  execFileSync('node', ['scripts/brain.mjs', 'check', '--staged'], { stdio: 'inherit' });
  execFileSync('pnpm', ['run', 'verify:ci'], { stdio: 'inherit' });
  inspect();
  if (canLint) lint(p, p.issue?.number ?? 1);
}
