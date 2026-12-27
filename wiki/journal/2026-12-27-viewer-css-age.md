---
date: 2026-12-27
topics: [visual-brain]
plans: [2026-12-27-accept-fresh-shared-css-in-the-viewer-8769bc133f.md]
issue: 'https://github.com/JFusco/brain/issues/795'
issues: ['https://github.com/JFusco/brain/issues/795']
---

# Allow fresh shared CSS in the viewer

The previous exception covered only the initial release. A fresh frozen
install now succeeds for the named package while an unrelated fresh package
still fails. The installed pin and lockfile are unchanged. Earlier proposals
depend on a separate shared preset change after both consumers are ready.

See the [issue](https://github.com/JFusco/brain/issues/795), [plan](../plans/2026-12-27-accept-fresh-shared-css-in-the-viewer-8769bc133f.md),
[policy](../../web/brain/pnpm-workspace.yaml), [checks](../../tests/tooling/brain-ui.test.mjs)
and [decision](../topics/visual-brain.md).
