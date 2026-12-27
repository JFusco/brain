import assert from 'node:assert/strict';
import { isDeepStrictEqual } from 'node:util';
import { loadAll } from 'js-yaml';
import { name } from './brain-ui.mjs';
const basePath = 'web/brain/';
// The Office separately verifies signed commits, issue linkage and merge eligibility.
export function checkProposal(pull, from, to, changed) {
  assert.equal(pull.user.login, 'pin-courier[bot]');
  assert.equal(pull.user.id, 351979519);
  assert.equal(pull.draft, false);
  assert.equal(pull.base.ref, 'main');
  assert.equal(pull.head.repo.full_name, pull.base.repo.full_name);
  assert.match(pull.head.ref, /^renovate\//);
  assert.ok(pull.title.includes(name), 'Missing package title');
  const note = 'Brain UI adoption from ' + from + ' to ' + to + '.';
  assert.equal(pull.body.split(note).length, 2, 'Expected one matching Brain UI adoption record');
  assert.deepEqual(changed, [basePath + 'package.json', basePath + 'pnpm-lock.yaml']);
}

// Compare every lock document, including pnpm's own tooling. Drop only
// the direct pin and its exact package and peer-resolved snapshot.
function remaining(text) {
  const documents = loadAll(text);
  const lock = documents.at(-1);
  const deps = lock.importers['.'].devDependencies;
  const { specifier, version } = deps[name];
  delete deps[name];
  delete lock.packages[name + '@' + specifier];
  delete lock.snapshots[name + '@' + version];
  return documents;
}

export function checkLockScope(before, after) {
  assert.ok(
    isDeepStrictEqual(remaining(before), remaining(after)),
    'Unrelated lockfile change in Brain UI proposal',
  );
}
