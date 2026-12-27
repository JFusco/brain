import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export function compare(file, before = Buffer.alloc(0), after = Buffer.alloc(0)) {
  if (before.equals(after)) return;
  const dir = mkdtempSync(join(tmpdir(), 'brain-ui-'));
  try {
    for (const [path, bytes] of [
      ['before', before],
      ['after', after],
    ])
      writeFileSync(join(dir, path), bytes);
    try {
      execFileSync('git', ['diff', '--no-index', '--no-ext-diff', '--text', 'before', 'after'], {
        cwd: dir,
      });
    } catch (error) {
      if (error.status !== 1) throw error;
      console.log('Review ' + file);
      for (const line of error.stdout.toString().split('\n'))
        console.log(' | ' + JSON.stringify(line));
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// First adoption has no registry predecessor. Read the previous sources from Git only.
export function reviewInitial(read, data) {
  for (const [file, content] of Object.entries(data)) {
    if (!file.startsWith('src/')) continue;
    const before = Buffer.from(read('vendor/brain-ui/' + file.slice(4)));
    compare(file, before, content);
    if (!before.equals(content)) throw Error('Initial adoption changed ' + file);
  }
  console.log('All four prior CSS sources match the package.');
  compare('CHANGELOG.md', undefined, data['CHANGELOG.md']);
}
