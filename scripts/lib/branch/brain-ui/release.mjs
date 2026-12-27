import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
export const repo = 'JFusco/brain-ui';
export const names = ['button.css', 'index.css', 'patterns.css', 'tokens.css'];
export const sha = bytes => createHash('sha256').update(bytes).digest('hex');
export const stable = /^v(0|[1-9]\d*)(\.(0|[1-9]\d*)){2}$/;
export const pretty = value => JSON.stringify(value, null, 2) + '\n';
export function compare(a, b) {
  const x = a.slice(1).split('.').map(BigInt),
    y = b.slice(1).split('.').map(BigInt);
  const i = x.findIndex((n, j) => n !== y[j]);
  return i < 0 ? 0 : x[i] < y[i] ? -1 : 1;
}
export function hashes(files) {
  assert.deepEqual(Object.keys(files).sort(), names);
  return Object.fromEntries(names.map(name => [name, sha(files[name])]));
}
export function verifyRelease(release, client) {
  const { tag_name: tag, assets } = release;
  assert.ok(
    stable.test(tag) &&
      release.immutable === true &&
      release.draft === false &&
      release.prerelease === false,
    'Ineligible release',
  );
  assert.equal(assets.length, 1);
  const [a] = assets;
  assert.ok(
    a.name === 'brain-ui-manifest.json' && a.state === 'uploaded' && Number.isSafeInteger(a.id),
  );
  const bytes = client.asset(a.id);
  assert.equal(a.digest, 'sha256:' + sha(bytes), 'Asset digest mismatch');
  const commit = client.tag(tag);
  assert.match(commit, /^[a-f0-9]{40}$/);
  const files = client.files(commit);
  const pin = { repository: repo, version: tag.slice(1), commit, sha256: hashes(files) };
  // Exact serialized form also rejects duplicate JSON keys and unexpected fields.
  assert.ok(bytes.equals(Buffer.from(pretty(pin))), 'Release manifest or source mismatch');
  return { tag, files, ...pin };
}
