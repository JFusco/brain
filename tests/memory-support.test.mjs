import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { pairedViewer, proposalEvidence } from './memory-pairing.test.mjs';

const project = 'a'.repeat(64);
const source = 'da3b2d0c-31c1-4c2e-96fe-27421b69f14f';
const related = '36ce8fe8-8984-459c-acba-cd3e6c4cacd7';
const parent = {
  source,
  version: 1,
  from: { label: 'Parent' },
  to: { label: 'Summary' },
  id: 'one',
};
const selected = { ...parent, to: { label: 'Problem' }, id: 'two' };
const edge = {
  ...parent,
  id: 'three',
  to: { label: 'Related', ref: { kind: 'outcome', id: related, version: 1 } },
};

for (const kind of ['proposal', 'lesson'])
  for (const mode of ['visible', 'late', 'unrelated', 'rejected'])
    test(kind + ' support after forgetting a related outcome · ' + mode, async t => {
      const removal = Promise.withResolvers(),
        review = Promise.withResolvers(),
        graph = Promise.withResolvers();
      let rows = [edge],
        prompts = 0;
      const view = pairedViewer(t, req => {
        switch (req.action) {
          case 'projects':
            return {
              data: [{ key: project, name: 'Example', capabilities: { outcomes: 1, reviewed: 1 } }],
            };
          case 'tasks':
            return { data: [] };
          case 'outcomes':
            return rows ? { data: { links: rows } } : graph.promise;
          case 'outcome_detail':
            return {
              data: {
                scope: { task: 'work' },
                agent: 'codex',
                lesson: false,
                canReviewLesson: true,
                proposal: { status: 'pending', section: 'state' },
              },
            };
          case 'forget_outcome':
            assert.equal(req.id, related);
            return removal.promise;
          case 'proposal_review':
          case 'lesson_review':
            assert.equal(req.id, source);
            return review.promise;
          case 'proposal_decide':
          case 'lesson_decide':
            return { status: 409 };
          default:
            assert.fail(req.action);
        }
      });
      await view.pair();
      await view.select('Choose a project', project);
      await view.click('Outcomes');
      await view.click('Inspect related outcome');
      view.all('Forget outcome').at(-1).click();
      await nextTurn();
      assert.equal(view.count('forget_outcome'), 1);
      rows = [parent, selected, edge];
      await view.click('Refresh');
      await view.get('Problem').parent.click();
      await nextTurn();
      const id = mode === 'unrelated' ? source : related;
      const isProposal = kind === 'proposal';
      const data = isProposal
        ? { ...proposalEvidence, sources: [{ source: id, version: 1 }] }
        : {
            version: 'b'.repeat(64),
            support: [{ id, version: 1 }],
            evidence: { revision: 'test', files: [] },
          };
      const label = isProposal ? 'Reject' : 'Dismiss';
      const open = view.click(isProposal ? 'Review proposal' : 'Review recurrence');
      await nextTurn();
      assert.equal(view.count(kind + '_review'), 1);
      let retained;
      if (mode !== 'late') {
        review.resolve({ data });
        await open;
        retained = view.get(label);
      }
      const before = view.count('outcomes');
      rows = undefined;
      removal.resolve(mode === 'rejected' ? { status: 409 } : { data: { forgotten: true } });
      await nextTurn();
      assert.equal(view.count('outcomes'), before + Number(mode !== 'rejected'));
      if (mode === 'late') {
        review.resolve({ data });
        await open;
      }
      const survives = mode === 'unrelated' || mode === 'rejected';
      assert.equal(!!view.find(label), survives);
      graph.resolve({ data: { links: [parent, selected] } });
      await nextTurn();
      assert.equal(!!view.find(label), survives);
      globalThis.window.confirm = () => {
        prompts++;
        return true;
      };
      if (retained) await retained.click();
      await nextTurn();
      assert.equal(view.count(kind + '_decide'), Number(survives));
      assert.equal(prompts, Number(survives && !isProposal));
      assert.equal(view.get('Problem').parent['aria-pressed'], 'true');
      assert.equal(view.get('Summary').parent['aria-pressed'], 'false');
    });
