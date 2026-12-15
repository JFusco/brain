---
issue: 'https://github.com/JFusco/brain/issues/570'
issues: ['https://github.com/JFusco/brain/issues/570']
topics: [private-view]
plans: [2026-12-14-explore-private-outcomes-in-the-paired-viewer-f76e5adc28.md]
---
# Review private outcomes in Brain

The [paired viewer](../../web/brain/ui/memory/workspace.js) lets a person review app permissions, inspect source evidence and accept a particular continuation. The [communication map](../../web/brain/ui/memory/flow-map.js) illustrates direction without implying that an agent used the information. Office results remain separate from both private learning and published guidance.

The [paired proxy](../../scripts/lib/tree/visual/server/memory.mjs) restricts actions and parameters. The fixture walkthrough exercises selection, filtering, motion controls, hiding results and disconnecting. Live provider delivery remains a separate check.

The second review found that forgetting a supporting outcome could leave a decision open in another inspector. [Evidence subscriptions](../../web/brain/ui/memory/review-support.js) now close affected reviews and discard late responses. The graph keeps an unrelated selection by relationship ID. [Paired tests](../../tests/memory-support.test.mjs) exercise both review types, including rejected deletions and independent edits.

The follow-up review found that delayed corrections could leave the previous source on the graph. [Selection tests](../../tests/memory-stale.test.mjs) now verify that the viewer removes stale labels, references and related history while keeping unrelated drafts. [Office connection tests](../../tests/memory-office.test.mjs) also reject a changed repository or checkout under the same approval.

The initial [Office review](../../tests/memory-office.test.mjs) records the issue reference returned for the chosen project, checkout and task. The first status response must match that reference before the viewer can load results. The [lesson controls](../../web/brain/ui/memory/outcome-review.js) also distinguish an available review from the approval of one specific fix.
