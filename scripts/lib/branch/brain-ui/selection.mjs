import assert from 'node:assert/strict';
import { compare, stable, verifyRelease, pretty, sha } from './release.mjs';
import { consumer } from './github.mjs';
import { branch } from './policy.mjs';
import { proposal, fingerprint } from './vendor.mjs';
const baseline = '8f7353f3b277005413ec4d5f7bce09192fe9fd91';
const bot = 'github-actions[bot]';
const proposalOpening =
  /^Adopt reviewed CSS from [0-9a-f]{40} through an independent review\.(?:\r?\n|$)/;
export function records(issues, pulls, verifiedHold = () => false) {
  const pending = pulls.filter(
    p => p.state === 'open' && /^codex\/\d+-brain-ui-v/.test(p.head.ref),
  );
  assert.ok(pending.length <= 1, 'Competing proposals');
  const held = new Set(),
    active = new Map(),
    conflicts = new Set(),
    merged = new Set(),
    mergedRefs = new Set();
  for (const p of pulls) {
    const match = /^codex\/(\d+)-brain-ui-(v[\d.]+)$/.exec(p.head.ref);
    if (!match) continue;
    const sameRepoMain = p.head.repo?.full_name === consumer && p.base.ref === 'main';
    if (p.state === 'closed' && (!sameRepoMain || !stable.test(match[2]))) continue;
    assert.ok(
      stable.test(match[2]) && sameRepoMain && (p.state === 'closed' || p.user.login === bot),
      'Unexpected PR owner',
    );
    if (p.state === 'closed') {
      if (p.merged_at) {
        merged.add(match[2]);
        mergedRefs.add(p.head.ref);
      } else {
        held.add(match[2]);
      }
    }
  }
  for (const issue of issues) {
    if (issue.pull_request) continue;
    const byBot = issue.user?.login === bot;
    const tag = issue.title?.replace(/^Update Brain UI to /, '');
    if (!stable.test(tag) || tag === issue.title) {
      assert.ok(!byBot || !proposalOpening.test(issue.body), 'Malformed update issue title');
      continue;
    }
    if (byBot)
      assert.deepEqual(
        issue.body?.match(/^Release:.*$/gm),
        ['Release: ' + tag],
        'Update issue release tag mismatch',
      );
    if (held.has(tag) && issue.state === 'closed') continue;
    const labels = issue.labels.map(l => l.name);
    if (labels.includes('brain-ui-hold')) {
      assert.ok(issue.state === 'open', 'Resolve closed hold explicitly');
      assert.ok(verifiedHold(issue), 'Unconfirmed hold authority');
      held.add(tag);
      continue;
    }
    if (issue.state === 'closed' && issue.state_reason === 'completed') {
      if (mergedRefs.has(branch({ tag }, issue.number))) continue;
      if (byBot) held.add(tag);
      else conflicts.add(tag);
      continue;
    }
    assert.ok(!active.has(tag) && byBot && issue.state === 'open', 'Conflicting update issue');
    assert.ok(
      !issue.assignees.length && !labels.some(n => /block|hold/i.test(n)),
      'Update is held or assigned',
    );
    active.set(tag, issue);
  }
  return { held, active, conflicts, merged, open: pending[0] };
}
export function select(old, client, state, today) {
  const rows = client
    .releases()
    .filter(r => stable.test(r.tag_name) && !r.draft)
    .sort((a, b) => compare(a.tag_name, b.tag_name));
  const tags = rows.map(r => r.tag_name);
  assert.equal(new Set(tags).size, tags.length, 'Ambiguous releases');
  let previous = old.commit === baseline ? 'v0.2.0' : null;
  if (previous)
    assert.equal(
      sha(pretty(old.sha256)),
      '62efab7439cc54611d540721e6c6c6e2920c49789ea641133623b4848da58661',
      'Baseline drift',
    );
  const candidates = [];
  const releaseTags = new Map([[baseline, new Set(['v0.2.0'])]]);
  const withdrawn = new Set();
  for (const row of rows) {
    const tag = row.tag_name;
    if (row.prerelease === true) {
      const commit = client.tag(tag);
      if (commit === old.commit) throw Error('Installed pin withdrawn. Stop for owner recovery.');
      withdrawn.add(commit);
      continue;
    }
    const next = verifyRelease(row, client);
    if (!releaseTags.has(next.commit)) releaseTags.set(next.commit, new Set());
    releaseTags.get(next.commit).add(tag);
    if (tag === 'v0.2.0') assert.equal(next.commit, baseline, 'Baseline conflict');
    if (next.commit === old.commit) {
      assert.ok(!previous || previous === tag, 'Ambiguous installed version');
      assert.deepEqual(next.sha256, old.sha256);
      previous = tag;
    }
    candidates.push(next);
  }
  assert.ok(previous, 'Unknown installed release');
  const skipped = [];
  const activeTags = [...state.active.keys()].filter(tag => !state.held.has(tag));
  for (const next of candidates) {
    const tag = next.tag;
    if (compare(tag, previous) <= 0 || pretty(old.sha256) === pretty(next.sha256)) continue;
    if (state.held.has(tag)) {
      skipped.push(tag);
      continue;
    }
    assert.ok(!withdrawn.has(next.commit), 'Target commit is withdrawn');
    assert.equal(releaseTags.get(next.commit).size, 1, 'Ambiguous target release commit');
    assert.ok(!state.merged.has(tag), 'Update was previously merged');
    assert.ok(!state.conflicts.has(tag), 'Conflicting completed update issue');
    assert.ok(
      activeTags.every(activeTag => activeTag === tag),
      'Open update issue no longer eligible',
    );
    const issue = state.active.get(tag);
    const date = issue?.body?.match(/^Proposal date: (\d{4}-\d\d-\d\d)$/m)?.[1] ?? today;
    const edits = proposal(old, next, date);
    const major = tag.split('.')[0] !== previous.split('.')[0];
    const digest = sha(
      pretty({
        previous,
        commit: old.commit,
        tag,
        target: next.commit,
        date,
        files: fingerprint(edits),
        skipped,
      }),
    );
    if (state.open)
      assert.equal(
        state.open.head.ref,
        'codex/' + issue?.number + '-brain-ui-' + tag,
        'Open PR no longer eligible',
      );
    return { tag, previous, date, edits, digest, major, issue, skipped, commit: next.commit };
  }
  assert.ok(!state.open, 'Open PR withdrawn, held or superseded');
  assert.equal(activeTags.length, 0, 'Open update issue no longer eligible');
  return { skipped };
}
