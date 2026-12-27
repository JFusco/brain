import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { records, select } from './selection.mjs';
import { checkCommit, checkIssue, checkPull } from './publication.mjs';
import { upstream } from './github.mjs';
import { installed, vendor } from './vendor.mjs';
export const labels = ['dependencies'];
const git = (...args) => execFileSync('git', args).toString().trim();
export function discover(client, base) {
  const pulls = client.list('pulls?state=all');
  const issues = client.list('issues?state=all');
  const state = records(issues, pulls, issue => {
    const events = client.list('issues/' + issue.number + '/events');
    const event = events.findLast(
      e => e.label?.name === 'brain-ui-hold' && ['labeled', 'unlabeled'].includes(e.event),
    );
    return event?.event === 'labeled' && event.actor?.login === 'JFusco';
  });
  const plan = select(installed(), upstream, state, new Date().toISOString().slice(0, 10));
  for (const tag of plan.skipped) console.log('Skipped held version', tag);
  if (!plan.tag) return { status: 'Current' };
  const { issue, tag, digest } = plan;
  const original = issue?.body?.match(/^Base: ([0-9a-f]{40})$/m)?.[1] ?? base;
  if (issue) checkIssue(plan, original, issue, labels);
  assert.equal(client.get('git/ref/heads/main').object.sha, base, 'Base moved during run');
  if (state.open) {
    const head = state.open.head.sha;
    git('merge-base', '--is-ancestor', original, base);
    const paths = [vendor, ...[...plan.edits.keys()].filter(k => k.startsWith('wiki/'))];
    git('diff', '--exit-code', original, base, '--', ...paths);
    checkPull(plan, issue.number, head, state.open);
    checkCommit(plan, original, head, client);
    return {
      status:
        'Eligible open PR ' +
        state.open.number +
        ' head ' +
        head +
        ' original ' +
        original +
        ' current ' +
        base,
    };
  }
  assert.equal(original, base, 'Interrupted proposal base changed');
  console.log('Selected', tag, digest, 'base', base);
  return plan;
}
