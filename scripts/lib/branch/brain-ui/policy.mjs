import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { consumer } from './github.mjs';
import { pretty, repo, sha } from './release.mjs';
const coverage =
  'Tests and documentation were updated, or the PR identifies applicable existing coverage and explains why no changes are needed.';
const journal = 'Wiki records are updated for substantive work.';
const checks = [
  'Scope matches the linked issue.',
  coverage,
  journal,
  'No secrets, generated local artifacts, or unrelated changes are included.',
  '`pnpm run verify:ci` passes.',
];
export function policy(template = readFileSync('.github/pull_request_template.md', 'utf8')) {
  const items = template
    .split(/\r?\n/)
    .filter(line => line.startsWith('- [ ] '))
    .map(line => line.slice(6));
  return JSON.stringify(items) === JSON.stringify(checks);
}
export function authorized(env, plan) {
  const {
    GITHUB_REF: ref,
    GITHUB_REPOSITORY: name,
    BRAIN_UI_UPDATE_WRITES: mode,
    GITHUB_EVENT_NAME: event,
  } = env;
  const manual = event === 'workflow_dispatch' && env.PUBLISH === 'true';
  return Boolean(
    plan.tag &&
    ref === 'refs/heads/main' &&
    name === consumer &&
    ((mode === 'scheduled' && (manual || event === 'schedule')) || (manual && mode === plan.tag)),
  );
}
export const subject = p => 'chore(ui): update brain ui to ' + p.tag;
export const branch = (p, id) => 'codex/' + id + '-brain-ui-' + p.tag;
export const title = p => 'Update Brain UI to ' + p.tag;
export function description(p, base) {
  return [
    'Adopt reviewed CSS from ' + p.commit + ' through an independent review.',
    'Release: ' + p.tag,
    'Proposal date: ' + p.date,
    'Base: ' + base,
    'Proposal: ' + sha(pretty({ base, candidate: p.digest })),
    'Skipped versions: ' + (p.skipped.join(', ') || 'none'),
  ].join('\n');
}
export function body(p, id) {
  assert.ok(Number.isSafeInteger(id) && id > 0);
  const url = 'https://github.com/' + repo;
  const changelog = url + '/blob/' + p.commit + '/CHANGELOG.md';
  return [
    '## Summary',
    'Adopt [Brain UI ' +
      p.tag +
      '](' +
      url +
      '/releases/tag/' +
      p.tag +
      ') from ' +
      p.previous +
      '.',
    '## Linked issue',
    'Closes #' + id,
    '## Changes',
    'Update only the reviewed CSS pin and its permitted records. ' +
      (p.major
        ? 'This is a major release. Review host compatibility before marking the draft ready.'
        : 'No host interface changes are required.'),
    'The same delivery includes the validated journal entry.',
    '## Verification',
    'Pre-PR pnpm run verify:ci passed for the candidate. ' +
      (p.major
        ? ''
        : 'Existing vendor integrity tests and viewer:build cover the unchanged integration. ') +
      'The [changelog](' +
      changelog +
      ') documents the revision. Hosted checks and review remain pending.',
    '## Risk and rollback',
    '- Risk: Shared controls can change layout or focus.\n- Rollback: Hold this version and revert the reviewed pin.',
    '## Checklist',
    checks.map(c => '- [x] ' + c).join('\n'),
  ].join('\n\n');
}
export function lint(p, id) {
  for (const [script, input] of [
    ['lint:commit', subject(p)],
    ['lint:pr', body(p, id)],
  ]) {
    execFileSync('pnpm', ['run', '--silent', script], {
      input: input + '\n',
      env: { ...process.env, PR_BODY: body(p, id) },
    });
  }
}
