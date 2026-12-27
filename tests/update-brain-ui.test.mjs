import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const root = '../scripts/lib/branch/brain-ui/';
const { pretty, sha, hashes, names, repo, verifyRelease } = await import(root + 'release.mjs');
const { installed, vendor, formatPin } = await import(root + 'vendor.mjs');
const { records, select } = await import(root + 'selection.mjs');
const { authorized, policy, body, branch, description, subject, title } = await import(
  root + 'policy.mjs'
);
const { checkCommit, checkIssue, checkPull, publish } = await import(root + 'publication.mjs');
const { consumer } = await import(root + 'github.mjs');
function fixture() {
  const pins = ['0.1.0', '0.3.0', '0.10.0', '1.0.0'].map((version, i) => {
    const commit = String(i + 1).repeat(40);
    const files = Object.fromEntries(names.map(n => [n, Buffer.from('/* ' + version + ' */\n')]));
    const bytes = Buffer.from(pretty({ repository: repo, version, commit, sha256: hashes(files) }));
    const tag_name = 'v' + version;
    const assets = [
      { id: i, state: 'uploaded', name: 'brain-ui-manifest.json', digest: 'sha256:' + sha(bytes) },
    ];
    return {
      files,
      bytes,
      commit,
      row: { tag_name, assets, immutable: true, draft: false, prerelease: false },
    };
  });
  return {
    pins,
    releases: () => pins.map(p => p.row).reverse(),
    tag: t => pins.find(p => p.row.tag_name === t).commit,
    files: id => pins.find(p => p.commit === id).files,
    asset: i => pins[i].bytes,
  };
}
const old = verifyRelease(fixture().pins[0].row, fixture());
const date = '2026-12-27';
const base = 'a'.repeat(40);
const head = 'b'.repeat(40);
const issueNumber = 5;
const bot = { login: 'github-actions[bot]' };
const labels = ['dependencies'];

function openIssue(p) {
  return {
    number: issueNumber,
    user: bot,
    state: 'open',
    title: title(p),
    body: description(p, base),
    assignees: [],
    labels: labels.map(name => ({ name })),
  };
}

function openPull(p, id = issueNumber) {
  return {
    number: 42,
    user: bot,
    state: 'open',
    base: { ref: 'main', sha: base },
    head: { ref: branch(p, id), sha: head, repo: { full_name: consumer } },
    title: subject(p),
    body: body(p, id),
    draft: p.major,
  };
}

function publicationFixture(p, { existingRef = true } = {}) {
  const saved = openPull(p);
  const issue = openIssue(p);
  const main = { object: { sha: base } };
  const ref = { ref: 'refs/heads/' + saved.head.ref, object: { sha: head } };
  const refPath = 'git/ref/heads/' + saved.head.ref;
  const tree = { sha: 'c'.repeat(40) };
  const files = [...p.edits.keys()].map((filename, i) => ({
    filename,
    status: filename.startsWith('wiki/') ? 'added' : 'modified',
    sha: String(i + 1).repeat(40),
  }));
  const blobs = new Map(files.map(f => [f.sha, p.edits.get(f.filename)]));
  const responses = new Map([
    ['issues/' + issueNumber, issue],
    ['git/ref/heads/main', main],
    ['git/commits/' + base, { tree }],
    ['pulls/' + saved.number, saved],
    [
      'commits/' + head,
      {
        sha: head,
        author: bot,
        parents: [{ sha: base }],
        commit: { message: subject(p), tree },
        files,
      },
    ],
    [
      'git/trees/' + tree.sha + '?recursive=1',
      { truncated: false, tree: files.map(f => ({ path: f.filename, mode: '100644' })) },
    ],
  ]);
  if (existingRef) responses.set(refPath, ref);
  const writes = [];
  const client = {
    list(path) {
      assert.equal(path, 'git/matching-refs/heads/' + saved.head.ref);
      return responses.has(refPath) ? [ref] : [];
    },
    get(path) {
      assert.ok(responses.has(path), 'Unexpected read ' + path);
      return responses.get(path);
    },
    blob: sha => blobs.get(sha),
    create(path, data) {
      writes.push({ path, data });
      if (path === 'git/trees') return tree;
      if (path === 'git/commits') return { sha: head };
      if (path === 'git/refs') {
        assert.deepEqual(data, { ref: ref.ref, sha: head });
        responses.set(refPath, ref);
        return ref;
      }
      assert.equal(path, 'pulls');
      return { number: saved.number };
    },
  };
  return { client, writes, files, blobs, main, saved, issue };
}
test('strict bytes, tag identity and installed pin', () => {
  const f = fixture(),
    row = f.pins[1].row;
  for (const override of [
    { tag: () => old.commit },
    { asset: () => Buffer.from('x') },
    { files: () => ({}) },
  ]) {
    assert.throws(() => verifyRelease(row, { ...f, ...override }));
  }
  assert.throws(() => select({ ...old, sha256: {} }, f, records([], []), date));
  assert.throws(() => select({ ...old, commit: 'f'.repeat(40) }, f, records([], []), date));
  assert.throws(() => verifyRelease({ ...row, immutable: false }, f));
  const incomplete = { ...row };
  delete incomplete.prerelease;
  assert.throws(() => verifyRelease(incomplete, f), /Ineligible release/);
  assert.throws(() => verifyRelease({ ...row, prerelease: null }, f), /Ineligible release/);
  assert.equal(formatPin(installed()), readFileSync(vendor + '/manifest.json', 'utf8'));
});
test('numeric ordering, host pin and journal scope', () => {
  const f = fixture();
  const p = select(old, f, records([], []), date);
  assert.equal(p.tag, 'v0.3.0');
  assert.deepEqual(
    [...p.edits.keys()],
    [...names, 'manifest.json']
      .map(n => vendor + '/' + n)
      .concat('wiki/journal/' + date + '-brain-ui-v0.3.0.md'),
  );
  assert.equal(
    p.edits.get(vendor + '/manifest.json').toString(),
    formatPin(verifyRelease(f.pins[1].row, f)),
  );
  const held = {
    title: 'Update Brain UI to v0.3.0',
    state: 'open',
    labels: [{ name: 'brain-ui-hold' }],
  };
  assert.throws(() => records([held], []));
  const s = records([held], [], () => true);
  assert.equal(select(old, f, s, date).tag, 'v0.10.0');
  s.held.add('v0.10.0');
  assert.equal(select(old, f, s, date).major, true);
  s.open = { head: { ref: 'codex/5-brain-ui-v0.3.0' } };
  assert.throws(() => select(old, f, s, date));
  f.pins[0].row.prerelease = true;
  assert.throws(() => select(old, f, records([], []), date), /withdrawn/);
  f.pins[0].row.prerelease = false;
  f.pins[1].row.prerelease = true;
  assert.equal(select(old, f, records([], []), date).tag, 'v0.10.0');
});
test('candidate commit must have one release identity and no withdrawal', () => {
  const f = fixture();
  const state = records([], []);
  const [, target, alias] = f.pins;
  assert.equal(select(old, f, state, date).commit, target.commit);

  alias.commit = target.commit;
  alias.bytes = Buffer.from(
    pretty({
      repository: repo,
      version: alias.row.tag_name.slice(1),
      commit: alias.commit,
      sha256: hashes(target.files),
    }),
  );
  alias.row.assets[0].digest = 'sha256:' + sha(alias.bytes);
  assert.throws(() => select(old, f, state, date), /Ambiguous target release commit/);

  alias.row.prerelease = true;
  assert.throws(() => select(old, f, state, date), /Target commit is withdrawn/);
});
test('current checklist blocks a routine update before writes', () => {
  const p = select(old, fixture(), records([], []), date);
  assert.equal(policy(), false);
  assert.throws(() =>
    execFileSync('node', ['scripts/validate_pr_body.cjs'], {
      input: body(p, 5),
      stdio: 'pipe',
      env: { ...process.env, PR_BODY: body(p, 5) },
    }),
  );
  const workflow = readFileSync('.github/workflows/update-brain-ui.yml', 'utf8');
  assert.equal(workflow.match(/needs\.validate\.outputs\.allowed == 'true'/g)?.length, 2);
  assert.doesNotMatch(workflow.split('  issue:')[0], /: write/);
  const env = {
    GITHUB_REPOSITORY: 'JFusco/brain',
    GITHUB_REF: 'refs/heads/main',
    GITHUB_EVENT_NAME: 'workflow_dispatch',
    PUBLISH: 'true',
  };
  assert.equal(authorized(env, p), false);
  const trial = { ...env, BRAIN_UI_UPDATE_WRITES: p.tag };
  assert.equal(authorized(trial, p), true);
  assert.equal(authorized({ ...trial, GITHUB_EVENT_NAME: 'schedule' }, p), false);
  assert.equal(authorized({ ...trial, GITHUB_REF: 'refs/heads/other' }, p), false);
  assert.equal(
    authorized({ ...trial, BRAIN_UI_UPDATE_WRITES: 'scheduled', PUBLISH: 'false' }, p),
    false,
  );
});

test('closed and competing proposals preserve release history', () => {
  const f = fixture();
  const p = select(old, f, records([], []), date);
  const completed = { ...openIssue(p), state: 'closed', state_reason: 'completed' };
  const pull = openPull(p);
  const closed = { ...pull, state: 'closed', merged_at: null };
  const merged = { ...closed, merged_at: date + 'T00:00:00Z' };

  assert.equal(select(old, f, records([completed], []), date).tag, 'v0.10.0');
  assert.equal(select(old, f, records([], [closed]), date).tag, 'v0.10.0');
  const updated = verifyRelease(f.pins[1].row, f);
  const newer = select(updated, f, records([], []), date);
  const competing = { ...openPull(newer, issueNumber + 1), number: 43 };
  assert.throws(() => records([], [pull, competing]), /Competing proposals/);

  const wrongIssue = { ...merged, head: { ...merged.head, ref: branch(p, issueNumber + 1) } };
  const wrongTag = { ...merged, head: { ...merged.head, ref: branch(newer, issueNumber) } };
  for (const other of [wrongIssue, wrongTag]) {
    assert.ok(records([completed], [other]).held.has(p.tag));
  }

  const state = records([completed], [merged]);
  assert.equal(state.held.has(p.tag), false);
  assert.throws(() => select(old, f, state, date), /previously merged/);
  assert.equal(select(updated, f, state, date).tag, 'v0.10.0');

  const manual = { ...openPull(p, 800), user: { login: 'contributor' } };
  const mergedManually = { ...manual, state: 'closed', merged_at: merged.merged_at };
  const manualHistory = records([], [mergedManually]);
  assert.ok(manualHistory.merged.has(p.tag));
  assert.equal(select(updated, f, manualHistory, date).tag, 'v0.10.0');
  const heldManually = { ...manual, state: 'closed', merged_at: null };
  assert.equal(select(old, f, records([], [heldManually]), date).tag, 'v0.10.0');

  const fork = { ...pull, head: { ...pull.head, repo: { full_name: 'contributor/brain' } } };
  const otherBase = { ...pull, base: { ...pull.base, ref: 'other' } };
  const partial = { ...pull, head: { ...pull.head, ref: 'codex/800-brain-ui-v0.3' } };
  for (const unrelated of [fork, otherBase, partial]) {
    const history = records(
      [],
      [
        { ...unrelated, state: 'closed', merged_at: null },
        { ...unrelated, state: 'closed', merged_at: merged.merged_at },
      ],
    );
    assert.equal(history.held.size, 0);
    assert.equal(history.merged.size, 0);
  }
  for (const unexpected of [manual, fork, partial]) {
    assert.throws(() => records([], [unexpected]), /Unexpected PR owner/);
  }
});

test('a completed issue from another author blocks a duplicate proposal', () => {
  const f = fixture();
  const p = select(old, f, records([], []), date);
  const completed = {
    ...openIssue(p),
    user: { login: 'contributor' },
    state: 'closed',
    state_reason: 'completed',
  };
  const state = records([completed], []);
  assert.throws(() => select(old, f, state, date), /Conflicting completed update issue/);
  const updated = verifyRelease(f.pins[1].row, f);
  assert.equal(select(updated, f, state, date).tag, 'v0.10.0');
});

test('retitling a bot issue cannot move its release hold', () => {
  const f = fixture();
  const p = select(old, f, records([], []), date);
  const issue = openIssue(p);
  const completed = { ...issue, state: 'closed', state_reason: 'completed' };
  const held = { ...issue, labels: [...issue.labels, { name: 'brain-ui-hold' }] };
  for (const original of [completed, held]) {
    const state = records([original], [], () => true);
    assert.equal(select(old, f, state, date).tag, 'v0.10.0');
    const renamed = { ...original, title: 'Update Brain UI to v0.10.0' };
    assert.throws(() => records([renamed], [], () => true), /Update issue release tag mismatch/);
  }
});

test('only an eligible open proposal issue can be resumed', () => {
  const f = fixture();
  const p = select(old, f, records([], []), date);
  const issue = openIssue(p);
  assert.equal(select(old, f, records([issue], []), date).issue, issue);
  for (const changedTitle of [issue.title + ' (paused)', undefined]) {
    assert.throws(
      () => records([{ ...issue, title: changedTitle }], []),
      /Malformed update issue title/,
    );
  }
  const unrelated = { ...issue, title: 'Update documentation', body: 'Refresh the examples.' };
  assert.equal(select(old, f, records([unrelated], []), date).issue, undefined);

  const state = records([issue], []);
  f.pins[1].row.prerelease = true;
  assert.throws(() => select(old, f, state, date), /Open update issue no longer eligible/);
  const closed = { ...openPull(p), state: 'closed', merged_at: null };
  assert.equal(select(old, f, records([issue], [closed]), date).tag, 'v0.10.0');
  const withoutNewer = { ...f, releases: () => f.pins.slice(0, 2).map(pin => pin.row) };
  assert.throws(
    () => select(old, withoutNewer, state, date),
    /Open update issue no longer eligible/,
  );
});

test('major drafts require host review and matching saved draft status', () => {
  const f = fixture();
  const routine = select(old, f, records([], []), date);
  const major = select(verifyRelease(f.pins[2].row, f), f, records([], []), date);
  assert.equal(major.tag, 'v1.0.0');
  const majorBody = body(major, issueNumber);
  assert.match(majorBody, /Review host compatibility before marking the draft ready/);
  assert.doesNotMatch(majorBody, /No host interface changes are required/);
  assert.doesNotMatch(majorBody, /the unchanged integration/);
  const routineBody = body(routine, issueNumber);
  assert.match(routineBody, /No host interface changes are required\./);
  assert.match(
    routineBody,
    /Existing vendor integrity tests and viewer:build cover the unchanged integration\./,
  );

  const draft = openPull(major);
  const ready = openPull(routine);
  checkPull(major, issueNumber, head, draft);
  checkPull(routine, issueNumber, head, ready);
  assert.throws(
    () => checkPull(major, issueNumber, head, { ...draft, draft: false }),
    /Unexpected PR draft status/,
  );
  delete draft.draft;
  assert.throws(() => checkPull(major, issueNumber, head, draft), /Unexpected PR draft status/);
  assert.throws(
    () => checkPull(routine, issueNumber, head, { ...ready, draft: true }),
    /Unexpected PR draft status/,
  );
});

test('publication creates a major draft and checks main before and after creation', () => {
  const f = fixture();
  const p = select(verifyRelease(f.pins[2].row, f), f, records([], []), date);
  const expectedWrite = {
    path: 'pulls',
    data: {
      head: branch(p, issueNumber),
      base: 'main',
      title: subject(p),
      body: body(p, issueNumber),
      draft: true,
    },
  };
  for (const existingRef of [true, false]) {
    const success = publicationFixture(p, { existingRef });
    assert.equal(publish(p, base, issueNumber, labels, success.client), success.saved.number);
    assert.deepEqual(success.writes.at(-1), expectedWrite);
    assert.deepEqual(
      success.writes.map(w => w.path),
      existingRef ? ['pulls'] : ['git/trees', 'git/commits', 'git/refs', 'pulls'],
    );

    const moved = publicationFixture(p, { existingRef });
    moved.main.object.sha = 'd'.repeat(40);
    assert.throws(
      () => publish(p, base, issueNumber, labels, moved.client),
      /Base moved during run/,
    );
    assert.deepEqual(
      moved.writes.map(w => w.path),
      existingRef ? [] : ['git/trees', 'git/commits'],
    );
  }

  const changed = publicationFixture(p);
  changed.saved.base.sha = 'd'.repeat(40);
  assert.throws(
    () => publish(p, base, issueNumber, labels, changed.client),
    /Saved PR base changed/,
  );
  assert.deepEqual(changed.writes, [expectedWrite]);
});

test('publication checks for issue changes before creating a ref and before opening a PR', () => {
  const p = select(old, fixture(), records([], []), date);
  const hold = { name: 'brain-ui-hold' };
  for (const change of [
    { labels: [...openIssue(p).labels, hold] },
    { state: 'closed' },
    { body: description({ ...p, digest: 'f'.repeat(64) }, base) },
    { number: issueNumber + 1 },
  ]) {
    const { client, issue, writes } = publicationFixture(p);
    Object.assign(issue, change);
    assert.throws(() => publish(p, base, issueNumber, labels, client), { code: 'ERR_ASSERTION' });
    assert.deepEqual(writes, []);
  }

  const closed = publicationFixture(p, { existingRef: false });
  closed.issue.state = 'closed';
  assert.throws(() => publish(p, base, issueNumber, labels, closed.client), {
    code: 'ERR_ASSERTION',
  });
  assert.deepEqual(
    closed.writes.map(w => w.path),
    ['git/trees', 'git/commits'],
  );

  const held = publicationFixture(p, { existingRef: false });
  const create = held.client.create;
  held.client.create = (path, data) => {
    const result = create(path, data);
    if (path === 'git/refs') held.issue.labels.push(hold);
    return result;
  };
  assert.throws(() => publish(p, base, issueNumber, labels, held.client), {
    code: 'ERR_ASSERTION',
    actual: ['brain-ui-hold', 'dependencies'],
    expected: labels,
  });
  assert.deepEqual(
    held.writes.map(w => w.path),
    ['git/trees', 'git/commits', 'git/refs'],
  );
});

test('the saved proposal digest binds the original base', () => {
  const p = select(old, fixture(), records([], []), date);
  const issue = openIssue(p);
  assert.equal(checkIssue(p, base, issue, labels), issueNumber);

  const movedBase = 'd'.repeat(40);
  const edited = { ...issue, body: issue.body.replace('Base: ' + base, 'Base: ' + movedBase) };
  assert.throws(() => checkIssue(p, movedBase, edited, labels), {
    code: 'ERR_ASSERTION',
    actual: edited.body,
    expected: description(p, movedBase),
  });
});

test('publication rejects stale issues and altered commit contents', () => {
  const p = select(old, fixture(), records([], []), date);
  const issue = openIssue(p);
  assert.equal(checkIssue(p, base, issue, labels), issueNumber);
  const staleBody = description({ ...p, digest: 'f'.repeat(64) }, base);
  assert.throws(() => checkIssue(p, base, { ...issue, body: staleBody }, labels), {
    code: 'ERR_ASSERTION',
    actual: staleBody,
    expected: issue.body,
  });

  const { client, files, blobs } = publicationFixture(p);
  checkCommit(p, base, head, client);
  const file = files[0];
  const originalBytes = blobs.get(file.sha);
  const alteredBytes = Buffer.from('altered');
  blobs.set(file.sha, alteredBytes);
  assert.throws(() => checkCommit(p, base, head, client), {
    code: 'ERR_ASSERTION',
    actual: alteredBytes,
    expected: originalBytes,
  });
  blobs.set(file.sha, originalBytes);
  files.push({ filename: 'unexpected.css', status: 'modified', sha: 'e'.repeat(40) });
  assert.throws(() => checkCommit(p, base, head, client), {
    code: 'ERR_ASSERTION',
    actual: files.length,
    expected: p.edits.size,
  });
});
