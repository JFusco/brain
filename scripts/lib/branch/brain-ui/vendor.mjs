import { lstatSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { hashes, names, pretty, repo, sha } from './release.mjs';
export const vendor = 'web/brain/vendor/brain-ui';
const path = name => vendor + '/' + name;
export function formatPin({ commit, sha256 }) {
  return pretty({
    repository: repo,
    commit,
    files: names.map(name => ({ name, sha256: sha256[name] })),
  });
}
function checkPath(file, newFile = false) {
  let parent = '.';
  for (const part of file.split('/').slice(0, -1)) {
    parent += '/' + part;
    assert.ok(lstatSync(parent).isDirectory(), 'Unsafe parent');
  }
  const stat = lstatSync(file, { throwIfNoEntry: false });
  assert.ok(
    newFile ? !stat : stat?.isFile() && stat.nlink === 1 && !(stat.mode & 0o111),
    'Unsafe file or journal collision',
  );
}
export function installed() {
  const paths = [...names, 'manifest.json'];
  for (const name of paths) checkPath(path(name));
  assert.deepEqual(readdirSync(vendor).sort(), paths.sort());
  const files = Object.fromEntries(names.map(n => [n, readFileSync(path(n))]));
  const raw = readFileSync(path('manifest.json'), 'utf8');
  const { commit } = JSON.parse(raw);
  assert.match(commit, /^[a-f0-9]{40}$/);
  const pin = { commit, sha256: hashes(files) };
  assert.equal(raw, formatPin(pin), 'Unexpected vendor drift');
  return pin;
}
export function proposal(old, next, date) {
  const { commit, sha256, files, tag } = next;
  assert.deepEqual(hashes(files), sha256);
  const edits = new Map();
  for (const name of names)
    if (old.sha256[name] !== sha256[name]) edits.set(path(name), files[name]);
  assert.ok(edits.size, 'Unchanged CSS');
  edits.set(path('manifest.json'), Buffer.from(formatPin({ commit, sha256 })));
  assert.match(date, /^\d{4}-\d\d-\d\d$/);
  const journal = 'wiki/journal/' + date + '-brain-ui-' + tag + '.md';
  const lines = [
    '---',
    'date: ' + date,
    'topics: [visual-brain]',
    '---',
    '',
    '# Update Brain UI to ' + tag,
    '',
    'Use the reviewed shared controls in the offline viewer.',
    '',
    'Previous commit `' + old.commit + '`',
    '',
    'Proposed commit `' + commit + '`',
    '',
    '[Reviewed release](https://github.com/JFusco/brain-ui/releases/tag/' + tag + ')',
    '',
    'Verified source SHA-256 digests',
    '',
    ...names.map(n => '- `' + n + '` `' + sha256[n] + '`'),
    '',
  ];
  edits.set(journal, Buffer.from(lines.join('\n')));
  return edits;
}
export function fingerprint(edits) {
  return sha(JSON.stringify([...edits].map(([file, bytes]) => [file, sha(bytes)])));
}
export function materialize(edits) {
  for (const file of edits.keys()) checkPath(file, file.startsWith('wiki/'));
  for (const [file, bytes] of edits)
    writeFileSync(file, bytes, { flag: file.startsWith('wiki/') ? 'wx' : 'w' });
}
