import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../../', import.meta.url);
const scopes = ['scripts/', 'web/brain/'];

function agreement(directory, name) {
  const path = new URL(directory + name, root);
  assert.ok(lstatSync(path).isFile(), directory + name);
  return readFileSync(path, 'utf8');
}

function importsAgreement(text) {
  const first = text
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .trim()
    .split(/\r?\n/)[0];
  return first.trim() === '@AGENTS.md';
}

function linksTo(guide, file) {
  const text = guide.replace(/<!--[\s\S]*?-->/g, ' ');
  return [...text.matchAll(/(?<!!)\[[^\]\n]+\]\(([^)\n]+)\)/g)].some(match => match[1] === file);
}

test('required routes need visible links to the local agreement', () => {
  const file = 'scripts/AGENTS.md';
  assert.ok(linksTo('[Scripts](scripts/AGENTS.md)', file));
  assert.ok(!linksTo('<!-- [Scripts](scripts/AGENTS.md) -->', file));
  assert.ok(!linksTo('See (scripts/AGENTS.md)', file));
  assert.throws(() => agreement('missing-scope/', 'AGENTS.md'), { code: 'ENOENT' });
});

test('the root and required scopes share rules through sibling Claude imports', () => {
  const guide = agreement('', 'AGENTS.md');
  for (const directory of ['', ...scopes]) {
    const file = directory + 'AGENTS.md';
    assert.ok(agreement(directory, 'AGENTS.md').trim(), file);
    assert.equal(
      lstatSync(new URL(directory + 'AGENTS.override.md', root), { throwIfNoEntry: false }),
      undefined,
      file,
    );
    assert.ok(importsAgreement(agreement(directory, 'CLAUDE.md')), directory + 'CLAUDE.md');
    if (directory) assert.ok(linksTo(guide, file), 'missing root link to ' + file);
  }
});

test('an example or a parent import cannot replace the sibling import', () => {
  assert.ok(importsAgreement('<!-- managed -->\n@AGENTS.md\n'));
  assert.ok(!importsAgreement('@AG<!-- split -->ENTS.md'));
  assert.ok(!importsAgreement(''));
  assert.ok(!importsAgreement('```\n@AGENTS.md\n```'));
  assert.ok(!importsAgreement('@../AGENTS.md'));
  assert.ok(!importsAgreement('<!--\n@AGENTS.md\n-->'));
});
