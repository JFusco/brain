---
topics: [private-view]
plans: [2026-12-17-brain-viewer-motion-and-dismissal-44db545b7e.md]
---

# Viewer motion and dismissal

Short actions use a shared ease-out curve so a tab change or camera reversal responds immediately. [Motion](../../web/brain/model/motion.js) drives finite effects and provides the frame clock for the Three.js scene. CSS handles control transitions. The galaxy pauses behind Project Memory, and the private panel becomes inert before its exit finishes. Reopening cancels its pending cleanup.

The [overlay controls](../../web/brain/ui/overlays.js) dismiss results, playbooks, activity, pending teachings, briefs and node details. Closing results with Escape or the close button preserves the query and filters. Dismissing a [private confirmation](../../web/brain/ui/confirm.js) cancels the request.

[Domain coverage](../../web/brain/ui/domains.js) shares the search domain picker’s selection. Selecting a row zooms to the cluster. The [domain tests](../../tests/viewer-domain.test.mjs) check that live counts preserve the focused row. Dragging keeps the selection. Clicking the graph background clears node and domain focus and returns to the full galaxy.

The [style guide](../../web/brain/styleguide.html) renders shared controls and resolved theme values from the viewer build. The [stylesheet](../../web/brain/style.css) imports Tailwind utilities and separate color, typography, spacing and shape files. [Timing tokens](../../web/brain/tokens/motion.js) feed both Motion and CSS. Panels slide from their edge. Dialogs fade and scale. Native disclosure controls animate height and chevron rotation. The stagger stops after eight items so long lists stay responsive.

The [motion tests](../../tests/memory-motion.test.mjs) cover reversal and reduced motion. The [dismissal tests](../../tests/viewer-dismissal.test.mjs) cover outside focus and canceled confirmations. Desktop and narrow-viewport browser checks used synthetic data.

See the [private viewer boundary](../topics/private-view.md).
