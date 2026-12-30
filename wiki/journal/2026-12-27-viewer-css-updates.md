---
date: 2026-12-27
topics: [visual-brain]
plans: [2026-12-27-review-shared-viewer-css-updates-7e3edef91c.md]
---

# Review shared viewer CSS updates

Keep the existing offline CSS loader and manifest shape. Discovery compares trusted releases to the installed bytes, respects holds and reports changes without enabling writes. Include one fixed journal entry in the reviewed pin change. Do not update other wiki pages in an automatic proposal.

See the [plan](../plans/2026-12-27-review-shared-viewer-css-updates-7e3edef91c.md), [implementation](https://github.com/JFusco/brain/blob/4a79c2459be3e9de3d651b6f5e2d2f3f55b4d3b2/scripts/update-brain-ui.mjs),
[tests](https://github.com/JFusco/brain/blob/4a79c2459be3e9de3d651b6f5e2d2f3f55b4d3b2/tests/update-brain-ui.test.mjs) and [decision](../topics/visual-brain.md).
The [delivery issue](https://github.com/JFusco/brain/issues/789) covers tooling only. No live rollout was performed.

The [npm migration](2026-12-27-npm-styles.md) retired this workflow.
