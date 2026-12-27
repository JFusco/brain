import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { names, repo } from './release.mjs';
export const consumer = 'JFusco/brain';
const request = (endpoint, ...options) =>
  execFileSync('gh', ['api', 'repos/' + endpoint, ...options], { maxBuffer: 32 * 1024 * 1024 });
export function pages(endpoint) {
  return JSON.parse(
    request(
      endpoint + (endpoint.includes('?') ? '&' : '?') + 'per_page=100',
      '--paginate',
      '--slurp',
    ),
  ).flat();
}
export const read = endpoint => JSON.parse(request(endpoint));
function regular(entry) {
  assert.ok(entry?.type === 'blob' && entry.mode === '100644');
  return entry;
}
export function blob(project, id) {
  assert.match(id, /^[0-9a-f]{40}$/);
  const data = read(project + '/git/blobs/' + id);
  assert.ok(data.encoding === 'base64' && data.sha === id);
  const bytes = Buffer.from(data.content, 'base64');
  assert.equal(bytes.length, data.size);
  return bytes;
}
export const upstream = {
  releases: () => pages(repo + '/releases'),
  asset: id => request(repo + '/releases/assets/' + id, '-H', 'Accept: application/octet-stream'),
  tag(tag) {
    const ref = read(repo + '/git/ref/tags/' + tag);
    assert.equal(ref.ref, 'refs/tags/' + tag);
    const obj =
      ref.object.type === 'tag' ? read(repo + '/git/tags/' + ref.object.sha).object : ref.object;
    assert.equal(obj.type, 'commit');
    return obj.sha;
  },
  files(commit) {
    const tree = read(repo + '/git/trees/' + commit + '?recursive=1');
    assert.equal(tree.truncated, false);
    const src = tree.tree.filter(t => t.path.startsWith('src/'));
    assert.deepEqual(
      src.map(t => regular(t).path),
      names.map(n => 'src/' + n),
    );
    return Object.fromEntries(src.map(t => [t.path.slice(4), blob(repo, t.sha)]));
  },
};
