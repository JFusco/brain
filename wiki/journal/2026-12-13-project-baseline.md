---
issue: 'https://github.com/JFusco/brain/issues/560'
issues: ['https://github.com/JFusco/brain/issues/560']
topics: [private-view]
plans: [2026-12-13-inspect-private-project-baselines-a3d8f80b7d.md]
---
# Inspect private project baselines

The [private viewer](../topics/private-view.md) shows approved notes before task selection. Sections needing review show their source without their outdated text. Older companions remain usable.

The checkout guard recognizes only exact, private companion definitions tied to this checkout and approved runtime. The [viewer tests](../../tests/memory-baseline.test.mjs) exercise the report boundary.
