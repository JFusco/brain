---
topics: [project-memory-checkouts]
plans: [2026-12-21-describe-repository-permission-in-the-task-view-8cb741e1b6.md]
---

# Show what the repository permits

The task view used to say filtered events were on even when the only record was a checkpoint. [Issue 740](https://github.com/JFusco/brain/issues/740) separates repository permission, approval in the coding app and events received on the timeline.

Brain keeps the companion’s task description when available. Otherwise it shows whether the repository allows filtered events or checkpoints only. A missing or invalid flag leaves permission unknown.

The synthetic viewer test reproduced the misleading label. All 57 tests in `tests/memory-view.test.mjs` passed after the change. The viewer makes the same requests as before.
