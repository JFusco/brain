import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('the viewer consumes a complete offline Brain UI revision', () => {
  const root = new URL('../web/brain/', import.meta.url);
  const read = file => readFileSync(new URL('vendor/brain-ui/' + file, root));
  const pin = JSON.parse(read('manifest.json'));
  assert.equal(pin.repository, 'JFusco/brain-ui');
  assert.match(pin.commit, /^[a-f0-9]{40}$/);
  const files = ['button.css', 'index.css', 'patterns.css', 'tokens.css'];
  assert.deepEqual(
    pin.files.map(file => file.name),
    files,
  );
  for (const { name: file, sha256 } of pin.files)
    assert.equal(createHash('sha256').update(read(file)).digest('hex'), sha256, file);
  assert.match(
    readFileSync(new URL('style.css', root), 'utf8'),
    /@import '\.\/vendor\/brain-ui\/index\.css';/,
  );
});
