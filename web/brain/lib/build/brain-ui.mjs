import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { isAbsolute, join } from 'node:path';
import { loadAll } from 'js-yaml';

export const name = '@jfusco/brain-ui';
const css = ['button.css', 'index.css', 'patterns.css', 'tokens.css'];
const files = [
  'CHANGELOG.md',
  'LICENSE',
  'README.md',
  'package.json',
  ...css.map(file => 'src/' + file),
];
const digest = bytes => createHash('sha512').update(bytes).digest('base64');

export function locked(manifest, lockText) {
  const version = JSON.parse(manifest).devDependencies[name];
  assert.match(version, /^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/);
  const lock = loadAll(lockText).at(-1);
  const pin = lock.importers['.'].devDependencies[name];
  assert.equal(pin.specifier, version);
  assert.equal(pin.version.split('(')[0], version);
  const resolution = lock.packages[name + '@' + version].resolution;
  const { integrity } = resolution;
  assert.deepEqual(resolution, { integrity });
  assert.match(integrity, /^sha512-[A-Za-z0-9+/]{86}==$/);
  const key = Buffer.from(integrity.slice(7), 'base64').toString('hex');
  return {
    version,
    integrity,
    archive: join(homedir(), '.cache', 'brain-ui', key + '.tgz'),
  };
}

export function pinAt(root) {
  return locked(
    readFileSync(join(root, 'package.json')),
    readFileSync(join(root, 'pnpm-lock.yaml'), 'utf8'),
  );
}

// No extraction to disk. Authenticate the entire archive before invoking tar.
export function archiveFiles(pin, input) {
  assert.equal('sha512-' + digest(input), pin.integrity, 'Brain UI archive integrity mismatch');
  const tar = (...args) => execFileSync('tar', args, { input });
  const lines = flag => tar(flag, '-').toString().trimEnd().split('\n');
  const members = lines('-tzf').sort();
  assert.equal(members.length, new Set(members).size, 'Duplicate archive entry');
  for (const member of members)
    assert.match(
      member,
      /^package\/(?:src\/[a-z0-9-]+\.css|LICENSE|README\.md|CHANGELOG\.md|package\.json)$/,
    );
  assert.ok(
    lines('-tvzf').every(line => line.startsWith('-')),
    'Expected regular files',
  );
  return Object.fromEntries(members.map(member => [member.slice(8), tar('-xOzf', '-', member)]));
}

// Earlier releases may have a different CSS inventory. The build requires today's exact contract.
export function unpack(pin, input) {
  const data = archiveFiles(pin, input);
  assert.deepEqual(Object.keys(data), files);
  const pkg = JSON.parse(data['package.json']);
  assert.equal(pkg.name, name);
  assert.equal(pkg.version, pin.version);
  assert.equal(pkg.license, 'MIT');
  assert.match(data.LICENSE.toString(), /^MIT License\r?\n/);
  assert.deepEqual(
    pkg.exports,
    Object.fromEntries(
      css.map(file => [file === 'index.css' ? '.' : './' + file, './src/' + file]),
    ),
  );
  for (const key of [
    'scripts',
    'dependencies',
    'optionalDependencies',
    'bundledDependencies',
    'bin',
  ])
    assert.ok(!(key in pkg), 'Unexpected package field ' + key);
  return data;
}

export function checkedStyles(root, archive = process.env.BRAIN_UI_TARBALL) {
  const pin = pinAt(root);
  const path = archive ?? pin.archive;
  assert.ok(isAbsolute(path), 'Expected an absolute archive path');
  let bytes;
  try {
    bytes = readFileSync(path);
  } catch (error) {
    if (error.code === 'ENOENT')
      throw Error(
        'Missing Brain UI archive. Run pnpm run styles:prepare or provide BRAIN_UI_TARBALL.',
        { cause: error },
      );
    throw error;
  }
  const data = unpack(pin, bytes);
  // pnpm links the package itself. No links are allowed inside it.
  const dir = realpathSync(join(root, 'node_modules', name));
  assert.deepEqual(readdirSync(dir).sort(), [
    'CHANGELOG.md',
    'LICENSE',
    'README.md',
    'package.json',
    'src',
  ]);
  assert.ok(lstatSync(join(dir, 'src')).isDirectory(), 'Expected a source directory');
  assert.deepEqual(readdirSync(join(dir, 'src')).sort(), css);
  for (const file of files) {
    const target = join(dir, file);
    assert.ok(lstatSync(target).isFile(), 'Expected regular file ' + file);
    assert.ok(data[file].equals(readFileSync(target)), 'Changed Brain UI file ' + file);
  }
  return data;
}
