---
title: "Scheduled review for automatic lesson submissions"
date: "2026-12-26"
topics: ["automatic-knowledge-maintenance"]
plans: ["2026-12-26-scheduled-review-for-automatic-lesson-submissions-b910c0e2b0.md"]
---

# Scheduled review for automatic lesson submissions

[Issue 783](https://github.com/JFusco/brain/issues/783) gives explicitly enrolled producers a path into the private review queue. The [scheduled selection](../../docs/automatic-capture.md#scheduled-review) reserves at most four of twelve daily slots for automatic captures. Retries preserve the original selection. Withheld records cannot monopolize the active queue.

Signed submission establishes permission to deliver a proposal. The nightly author accounts for each automatic read privately. Preparation, push and guarded merge verify that used items are current and authorized. The independent reviewer sees only public material. Acceptance needs the completed knowledge publication and the matching private evidence. An interrupted merge retains its original claim for reconciliation.

[Selection and recovery tests](../../tests/nightly-captures.test.mjs) and [intake tests](../../tests/automatic-capture.test.mjs) use synthetic records. The [implementation plan](../plans/2026-12-26-scheduled-review-for-automatic-lesson-submissions-b910c0e2b0.md) leaves dispatch and enrollment unchanged.
