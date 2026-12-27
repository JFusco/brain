import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { branch, title, description, subject, body } from './policy.mjs';
import { consumer, read, pages, blob } from './github.mjs';
const bot = 'github-actions[bot]';
export const github = {
  get: path => read(consumer + '/' + path),
  list: path => pages(consumer + '/' + path),
  blob: id => blob(consumer, id),
  create(path, data) {
    return JSON.parse(
      execFileSync(
        'gh',
        ['api', 'repos/' + consumer + '/' + path, '--method', 'POST', '--input', '-'],
        { input: JSON.stringify(data) },
      ),
    );
  },
};
export function checkIssue(p, base, issue, labels) {
  assert.ok(issue.state === 'open' && issue.user.login === bot && !issue.assignees.length);
  assert.equal(issue.title, title(p));
  assert.equal(issue.body, description(p, base));
  assert.deepEqual(issue.labels.map(l => l.name).sort(), [...labels].sort());
  assert.ok(Number.isSafeInteger(issue.number) && issue.number > 0);
  return issue.number;
}
export function ensureIssue(p, base, labels, client) {
  const available = client.list('labels').map(l => l.name);
  assert.ok(labels.every(l => available.includes(l)));
  const issue =
    p.issue ?? client.create('issues', { title: title(p), body: description(p, base), labels });
  return checkIssue(p, base, client.get('issues/' + issue.number), labels);
}
export function checkCommit(p, base, head, client) {
  const result = client.get('commits/' + head);
  assert.equal(result.sha, head);
  assert.equal(result.author?.login, bot);
  assert.equal(result.commit.message, subject(p));
  assert.deepEqual(
    result.parents.map(parent => parent.sha),
    [base],
  );
  assert.equal(result.files.length, p.edits.size);
  const tree = client.get('git/trees/' + result.commit.tree.sha + '?recursive=1');
  assert.equal(tree.truncated, false);
  for (const path of p.edits.keys())
    assert.equal(tree.tree.find(t => t.path === path)?.mode, '100644');
  for (const f of result.files) {
    assert.equal(f.status, f.filename.startsWith('wiki/') ? 'added' : 'modified');
    assert.ok(p.edits.has(f.filename));
    assert.deepEqual(client.blob(f.sha), p.edits.get(f.filename));
  }
}
export function checkPull(p, id, head, pr) {
  assert.ok(
    pr.user.login === bot &&
      pr.state === 'open' &&
      pr.base.ref === 'main' &&
      pr.head.repo.full_name === consumer,
  );
  assert.equal(pr.head.ref, branch(p, id));
  assert.equal(pr.head.sha, head);
  assert.equal(pr.title, subject(p));
  assert.equal(pr.body, body(p, id));
  assert.equal(pr.draft, p.major, 'Unexpected PR draft status');
}
export function publish(p, base, id, labels, client) {
  function checkPublicationState() {
    assert.equal(client.get('git/ref/heads/main').object.sha, base, 'Base moved during run');
    const issue = client.get('issues/' + id);
    assert.equal(checkIssue(p, base, issue, labels), id, 'Unexpected issue number');
  }

  const ref = branch(p, id);
  const refs = client
    .list('git/matching-refs/heads/' + ref)
    .filter(r => r.ref === 'refs/heads/' + ref);
  assert.ok(refs.length <= 1);
  let head = refs[0]?.object.sha;
  if (!head) {
    const tree = [...p.edits].map(([path, bytes]) => ({
      path,
      mode: '100644',
      type: 'blob',
      content: new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes),
    }));
    const parent = client.get('git/commits/' + base);
    const created = client.create('git/trees', { base_tree: parent.tree.sha, tree });
    head = client.create('git/commits', {
      tree: created.sha,
      message: subject(p),
      parents: [base],
    }).sha;
    checkCommit(p, base, head, client);
    checkPublicationState();
    client.create('git/refs', { ref: 'refs/heads/' + ref, sha: head });
  }
  checkCommit(p, base, head, client);
  assert.equal(client.get('git/ref/heads/' + ref).object.sha, head);
  checkPublicationState();
  const pr = client.create('pulls', {
    head: ref,
    base: 'main',
    title: subject(p),
    body: body(p, id),
    draft: p.major,
  });
  const saved = client.get('pulls/' + pr.number);
  checkPull(p, id, head, saved);
  assert.equal(saved.base.sha, base, 'Saved PR base changed');
  return saved.number;
}
