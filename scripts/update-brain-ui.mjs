import assert from 'node:assert/strict';
import { appendFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { discover, labels } from './lib/branch/brain-ui/discovery.mjs';
import { consumer } from './lib/branch/brain-ui/github.mjs';
import { policy, authorized, lint } from './lib/branch/brain-ui/policy.mjs';
import { github, ensureIssue, publish } from './lib/branch/brain-ui/publication.mjs';
import { validate } from './lib/branch/brain-ui/validation.mjs';

const env = process.env;
const mode = process.argv[2] ?? '--dry-run';
function output(k, v) {
  if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, k + '=' + v + '\n');
}
function run() {
  assert.ok(['--dry-run', '--validate', '--issue', '--lint', '--publish'].includes(mode));
  const base = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  if (mode !== '--dry-run') {
    assert.equal(env.GITHUB_ACTIONS, 'true');
    assert.equal(env.GITHUB_REF, 'refs/heads/main');
    assert.equal(env.GITHUB_SHA, base);
    assert.equal(env.GITHUB_REPOSITORY, consumer);
  }
  const p = discover(github, base);
  if (p.status) {
    assert.ok(['--dry-run', '--validate'].includes(mode), 'Proposal no longer eligible');
    return p.status;
  }
  const ready = policy() && env.BRAIN_UI_OWNER_CLEARANCE === base;
  if (mode === '--dry-run') return 'Read-only proposal ' + p.tag;
  if (mode === '--validate') {
    delete env.GH_TOKEN;
    validate(p, ready);
    if (!ready) throw Error('No writes. Checklist or owner clearance missing.');
    output('digest', p.digest);
    output('tag', p.tag);
    output('allowed', authorized(env, p));
    return 'Validated ' + p.tag;
  }
  assert.ok(ready && authorized(env, p), 'Writer disabled');
  assert.equal(p.digest, env.VALIDATED_DIGEST, 'Changed proposal');

  if (mode === '--issue') {
    const id = ensureIssue(p, base, labels, github);
    output('issue', id);
    return 'Verified issue ' + id;
  }
  assert.equal(String(p.issue?.number), env.ISSUE_NUMBER);
  if (mode === '--lint') {
    delete env.GH_TOKEN;
    lint(p, p.issue.number);
    return 'Verified PR template';
  }
  return 'Verified PR ' + publish(p, base, p.issue.number, labels, github);
}
try {
  const message = run();
  console.log(message);
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, message + '\n');
} catch (error) {
  if (env.GITHUB_STEP_SUMMARY)
    appendFileSync(
      env.GITHUB_STEP_SUMMARY,
      'Update blocked. Check release, pin, ownership, checklist and validation evidence.\n',
    );
  throw error;
}
