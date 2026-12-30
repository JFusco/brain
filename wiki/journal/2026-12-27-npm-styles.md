---
date: 2026-12-27
topics: [visual-brain]
plans: [2026-12-27-adopt-the-published-viewer-styles-24f991276f.md]
issue: 'https://github.com/JFusco/brain/issues/792'
---

# Adopt the published viewer styles

[Issue 792](https://github.com/JFusco/brain/issues/792) replaces the copied styles and disabled proposal
workflow with an exact npm development dependency. The public archive
matched the [approved record](https://github.com/JFusco/brain-ui/blob/2fc3574bfd1e292bd4a723b34f21ec66fcab411c/releases/0.2.0.json).
The generated CSS matched the prior build. Synthetic keyboard, hover and
disabled states matched at two widths with normal, forced-color and
reduced-motion settings. The [tests](../../tests/tooling/brain-ui.test.mjs) cover rejection of
changed or unapproved inputs. Update proposals require separate activation.

See the [plan](../plans/2026-12-27-adopt-the-published-viewer-styles-24f991276f.md) and [review procedure](../topics/visual-brain.md#review-shared-viewer-css-updates).
