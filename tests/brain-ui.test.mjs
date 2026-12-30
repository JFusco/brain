import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

// Nightly knowledge checkouts run the root suite without viewer dependencies.
test('the viewer imports its exact development pin before application styles', () => {
  const read = file => readFileSync('web/brain/' + file, 'utf8');
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.devDependencies['@jfusco/brain-ui'], /^\d+\.\d+\.\d+$/);
  const imports = [...read('style.css').matchAll(/@import ['"]([^'"]+)['"]/g)].map(
    match => match[1],
  );
  assert.deepEqual(imports.slice(0, 3), [
    'tailwindcss/theme.css',
    '@jfusco/brain-ui',
    './tokens/colors.css',
  ]);
  assert.equal(imports.filter(source => source === '@jfusco/brain-ui').length, 1);
});
