import assert from 'node:assert/strict';
import test from 'node:test';
import { curatedBlock, validateKnowledge } from '../scripts/lib/branch/guidance/knowledge.mjs';
import { guidanceState } from '../scripts/lib/branch/guidance/freshness.mjs';
import { knowledgeProblems } from '../scripts/lib/branch/check/knowledge-rules.mjs';
import { compareCitations } from '../scripts/lib/tree/curation/citations.mjs';
import { reviewWindow, sourcePriority } from '../scripts/lib/tree/curation/stale.mjs';

const note = fields =>
  `---\n${Object.entries(fields)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join('\n')}\n---\n\nBody.\n`;
const valid = {
  title: 'Cache tags',
  domain: 'nextjs',
  evidence_date: '2026-10-01',
  applicability: 'Next.js 16',
  provenance: 'nextjs-docs@0123456789abcdef',
};
const problems = (fields, id = 'knowledge/nextjs/cache-tags.md') =>
  validateKnowledge([{ id, bytes: Buffer.from(note(fields)) }]);

test('a complete note passes', () => {
  assert.deepEqual(problems(valid), []);
});

test('private workspace links cannot enter published knowledge', () => {
  const id = 'knowledge/nextjs/cache-tags.md';
  const bytes = Buffer.from(
    note(valid) + 'https://example.slack.com/archives/C12345678/p123456789',
  );
  assert.deepEqual(knowledgeProblems([{ id, bytes }]), [
    id + ': Slack workspace links are private provenance',
  ]);
});

test('notes require domain, evidence, applicability and provenance', () => {
  const { provenance, ...missing } = valid;
  assert.ok(provenance);
  assert.deepEqual(problems(missing), ['knowledge/nextjs/cache-tags.md: missing provenance']);
});

test('rejects invalid status, dates, versions and superseded targets', () => {
  assert.match(problems({ ...valid, status: 'draft' }).join(), /invalid guidance status/);
  assert.match(problems({ ...valid, review_after: '2026-02-30' }).join(), /invalid review_after/);
  assert.match(
    problems({ ...valid, versions: ['next@^16'] }).join(),
    /invalid package-version constraint/,
  );
  for (const target of ['', 'knowledge/nextjs/cache-tags.md', 'knowledge/../x.md']) {
    assert.match(
      problems({ ...valid, status: 'superseded', superseded_by: target }).join(),
      /superseded guidance requires a different knowledge page/,
    );
  }
});

test('hubs link only current notes in their own domain, sorted', () => {
  const page = (path, title, status) => ({
    path,
    raw: `title: ${title}${status ? `\nstatus: ${status}` : ''}`,
  });
  const block = curatedBlock('react', [
    page('knowledge/react/b.md', 'B [x]'),
    page('knowledge/react/a.md', 'A'),
    page('knowledge/react/old.md', 'Old', 'retired'),
    page('knowledge/react/INDEX.md', 'Hub'),
    page('knowledge/nextjs/c.md', 'C'),
  ]);
  assert.equal(
    block,
    '<!-- brain:curated:start -->\n- [A](a.md)\n- [B x](b.md)\n<!-- brain:curated:end -->',
  );
  assert.match(curatedBlock('react', []), /No curated notes yet\./);
});

test('freshness flags changed or missing cited sources and elapsed review dates', () => {
  const raw = (provenance, reviewAfter) =>
    `status: current\nprovenance: ${provenance}\nreview_after: ${reviewAfter}`;
  const active = { sources: { docs: { revision: 'abcdef0123456789' } } };
  assert.equal(guidanceState(raw('docs@abcdef012345', '2999-01-01'), active).status, 'current');
  const changed = guidanceState(raw('docs@ffffff012345', '2999-01-01'), active);
  assert.deepEqual(
    changed.reasons.map(r => r.kind),
    ['source-changed'],
  );
  const gone = guidanceState(
    raw('owner/types-generator@abcdef012345; gone@abcdef012345', '2000-01-01'),
    active,
  );
  assert.equal(gone.reasons[0].source, 'gone');
  assert.deepEqual(
    gone.reasons.map(r => r.kind),
    ['source-unavailable', 'review-due'],
  );
  const resolved = guidanceState(
    'status: current\nprovenance: gone@abcdef012345\nreviewed_at: 2999-01-01',
    active,
  );
  assert.deepEqual(
    resolved.reasons.map(r => r.kind),
    ['source-unavailable'],
  );
  assert.equal(guidanceState('status: retired', active).status, 'retired');
});

test('a matching file lowers shortlist priority only with complete evidence for every changed source', () => {
  const url = (revision, path) => 'https://github.com/org/guide/blob/' + revision + '/' + path;
  const catalog = revision => ({
    revision,
    skills: [{ url: url(revision, 'SKILL.md'), gitBlobSha: 'a'.repeat(40) }],
    docs: [{ url: url(revision, 'preview.md'), gitBlobSha: 'b'.repeat(40) }],
    pages: [],
  });
  const before = catalog('1'.repeat(40));
  const after = catalog('2'.repeat(40));
  const body = '[Guide](' + before.skills[0].url + ') [API](' + before.docs[0].url + '#sync)';
  const change = () => ({
    kind: 'source-changed',
    citedFiles: compareCitations(body, before, after),
  });
  const same = change();
  assert.equal(sourcePriority({ reasons: [same] }, true), false);
  assert.equal(sourcePriority({ reasons: [same] }, false), true);
  assert.equal(sourcePriority({ reasons: [same, { kind: 'source-changed' }] }, true), true);

  assert.equal(sourcePriority({ reasons: [same, { kind: 'source-unavailable' }] }, true), true);
  assert.equal(
    compareCitations(body + ' [Other](' + url('main', 'other.md') + ')', before, after),
    undefined,
  );

  after.docs[0].gitBlobSha = 'c'.repeat(40);
  const edited = change();
  assert.deepEqual(
    edited.citedFiles.filter(file => file.changed).map(file => file.path),
    ['preview.md'],
  );
  assert.equal(sourcePriority({ reasons: [edited] }, true), true);
  after.docs = [];
  assert.equal(change().citedFiles, undefined);
  assert.equal(sourcePriority({ reasons: [change()] }, true), true);
});

test('nightly shortlists cover a stable backlog even when source changes fill the limit', () => {
  const changed = Array.from({ length: 7 }, (_, i) => 'changed-' + i);
  const overdue = ['due-1', 'due-2', 'due-3', 'due-4'];
  const pages = [...changed, ...overdue];
  const completed = {};
  const seen = new Set();
  for (let i = 0; i < 3; i++) {
    const batch = reviewWindow(pages, 4, completed);
    assert.equal(batch.length, 4);
    assert.equal(new Set(batch).size, 4);
    assert.ok(batch.some(page => overdue.includes(page)));
    batch.forEach(page => seen.add(page));
    completed[i] = { trigger: 'scheduled-agent', phase: 'completed' };
  }
  assert.deepEqual(seen, new Set(pages));
});

test('only a completed scheduled run advances the shortlist', () => {
  const pages = ['one', 'two', 'three', 'four'];
  const history = {
    retry: { trigger: 'scheduled-agent', phase: 'failed' },
    manual: { trigger: 'manual', phase: 'completed' },
  };
  assert.deepEqual(reviewWindow(pages, 2, history), reviewWindow(pages, 2, {}));
  history.next = { trigger: 'scheduled-agent', phase: 'completed' };
  assert.deepEqual(reviewWindow(pages, 2, history), ['two', 'four']);
  assert.deepEqual(reviewWindow(pages, 4, history), pages);
});
