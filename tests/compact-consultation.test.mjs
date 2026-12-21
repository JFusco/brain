import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { ROOT, gitNotes, knowledgeNote } from './helpers.mjs';

test('compact CLI preserves committed evidence and ranking, and reports actual use with ordered retries', async t => {
  const { root, run, write, commit } = gitNotes(t);
  const sourceRevision = 'abcdef0123456789abcdef0123456789abcdef01';
  const pin = 'docs@' + sourceRevision;
  const note = (title, bytes) => {
    const text = knowledgeNote({
      body: '    Indented guidance.\n\n## Evidence and limits\n\nFixture evidence.',
    })
      .toString()
      .replace('title: Example', 'title: ' + title)
      .replace('docs@abcdef012345', pin);
    if (bytes === undefined) return text;
    const padding = bytes - Buffer.byteLength(text);
    return text.slice(0, -1) + 'é'.repeat(Math.floor(padding / 2)) + 'x'.repeat(padding % 2) + '\n';
  };
  const due = 'knowledge/tooling/due.md';
  const large = 'knowledge/tooling/large.md';
  const boundary = 'knowledge/tooling/boundary.md';
  const short = 'knowledge/tooling/short.md';
  const extra = 'knowledge/tooling/extra.md';
  const exact = note('Example B boundary', 8000);
  const oversized = note('Example A large', 8001);
  const small = note('Example C short');
  assert.equal(Buffer.byteLength(exact), 8000);
  assert.equal(Buffer.byteLength(oversized), 8001);
  assert.ok(exact.endsWith('\n') && oversized.endsWith('\n'));

  write('knowledge/INDEX.md', '# Test');
  write('knowledge/tooling/INDEX.md', '# Tooling');
  write(due, note('Example tooling due').replace('2999-01-01', '2000-01-01'));
  write(large, oversized);
  write(boundary, exact);
  write(short, small);
  write(extra, note('Example D extra'));
  write('brain.config.json', '{"domains":["tooling"]}');
  write('official/sources.json', '{"sources":[]}');
  write(
    'official/sources.lock.json',
    JSON.stringify({ sources: { docs: { revision: sourceRevision } } }),
  );
  const revision = commit();

  fs.mkdirSync(path.join(root, '.state'), { mode: 0o700 });
  for (const relative of [
    'scripts/brain.mjs',
    'scripts/wiki/lib/frontmatter.cjs',
    'scripts/wiki/lib/wiki-graph.cjs',
    'scripts/wiki/lib/common.cjs',
    'scripts/wiki/lib/github-refs.cjs',
  ])
    write(relative, fs.readFileSync(path.join(ROOT, relative)));
  fs.cpSync(path.join(ROOT, 'scripts/lib'), path.join(root, 'scripts/lib'), { recursive: true });
  const cli = (...args) =>
    JSON.parse(
      execFileSync(process.execPath, [path.join(root, 'scripts/brain.mjs'), ...args], {
        cwd: root,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      }),
    );
  const { eventsAfter } = await import(
    pathToFileURL(path.join(root, 'scripts/lib/branch/activity/events.mjs'))
  );
  const query = ['--query', 'example tooling', '--domain', 'tooling', '--versions', 'node@24'];
  const full = cli('route', ...query);
  const { session } = full;
  assert.ok(session && full.metricsRecorded);
  assert.equal(full.snapshot, revision);
  const compact = cli('route', '--compact', ...query, '--session', session);
  assert.ok(compact.metricsRecorded);
  assert.equal(compact.session, session);
  assert.equal(compact.snapshot, revision);
  assert.deepEqual(
    full.results.map(e => e.id),
    [due, large, boundary, short, extra],
  );
  assert.deepEqual(
    compact.results.map(e => e.id),
    full.results.map(e => e.id),
  );
  assert.deepEqual(
    compact.results.map(e => e.text),
    [undefined, undefined, exact, small, undefined],
  );
  assert.ok(full.results.every(e => !e.text && e.summary));
  assert.equal(compact.results[0].freshness.status, 'needs-revalidation');
  assert.equal(compact.results[1].freshness.status, 'current');
  assert.equal(compact.results[2].freshness.status, 'current');
  assert.ok(compact.results[2].text.includes(pin));
  assert.ok(compact.results[2].text.includes('\n    Indented guidance.'));
  assert.equal(compact.results[2].contentSha256, createHash('sha256').update(exact).digest('hex'));
  assert.deepEqual(
    compact.results.map(e => e.compatibility),
    full.results.map(e => e.compatibility),
  );
  assert.throws(() => cli('route', '--compact=false', ...query), /does not take a value/);

  run('commit', '--allow-empty', '-m', 'Advance fixture main');
  const older = cli('route', '--compact', ...query, '--session', session);
  assert.equal(older.snapshot, revision);
  assert.equal(older.session, session);
  assert.deepEqual(
    older.results.map(e => e.id),
    compact.results.map(e => e.id),
  );
  assert.ok(older.results.every(e => !('text' in e)));
  const delivered = await eventsAfter();
  assert.ok(delivered.some(e => e.type === 'returned' && e.node === boundary));
  assert.ok(delivered.every(e => !['read', 'cited', 'complete'].includes(e.type)));

  const read = { type: 'read', node: boundary, eventId: randomUUID() };
  const cited = { type: 'cited', node: boundary, eventId: randomUUID() };
  const complete = { type: 'complete', eventId: randomUUID() };
  const batch = [read, cited, complete];
  const reportBatch = (events, ...flags) =>
    cli('activity', 'batch', '--session', session, JSON.stringify(events), ...flags);
  assert.throws(() => reportBatch([read, { ...cited, node: 'other' }]), /outside/);
  assert.throws(() => reportBatch([complete, read]), /last/);
  assert.throws(() => reportBatch([read, { ...cited, origin: 'viewer' }]), /only/);
  assert.throws(() => reportBatch(batch, '--type', 'read'), /one JSON event array/);
  assert.throws(() => cli('activity', 'batch', '--session', session, '['), /JSON/);
  assert.deepEqual(await eventsAfter(), delivered);

  assert.deepEqual(
    cli(
      'activity',
      'report',
      '--session',
      session,
      '--type',
      'read',
      '--node',
      boundary,
      '--event-id',
      read.eventId,
    ),
    { recorded: true, eventId: read.eventId },
  );
  assert.throws(() => reportBatch([{ ...cited, eventId: read.eventId }, complete]), /already used/);
  assert.deepEqual(reportBatch(batch), [
    { recorded: false, duplicate: true },
    { recorded: true, eventId: cited.eventId },
    { recorded: true, eventId: complete.eventId },
  ]);
  const reported = await eventsAfter();
  assert.deepEqual(
    reportBatch(batch),
    batch.map(() => ({ recorded: false, duplicate: true })),
  );
  assert.deepEqual(await eventsAfter(), reported);
  assert.deepEqual(
    reported.slice(delivered.length).map(e => [e.session, e.snapshot, e.type, e.node]),
    [
      [session, revision, 'read', boundary],
      [session, revision, 'cited', boundary],
      [session, revision, 'complete', ''],
    ],
  );
});
