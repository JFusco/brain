---
title: "Clarify hydration storage scope"
topics: ["automatic-knowledge-maintenance"]
plans: ["2026-12-11-clarify-hydration-storage-scope-fd5d7620c1.md"]
---

# Clarify hydration storage scope

[Issue 546](https://github.com/JFusco/brain/issues/546) narrows the existing [React hydration note](../../knowledge/react/hydration-browser-storage.md). A post-mount read of stored state in an already server-rendered interface is a different decision from rendering an entire component only in the browser.

Current official useEffect, hydrateRoot, useState and version references support matching initial output, client-only Effects, initializer purity, development checks and two-pass rendering costs. The note retains React 19.3 applicability and makes the documented browser-only distinction visible at the action point. A dated correction records the earlier wording and its narrowed scope.

This records source review, not an application experiment. Other stale guidance remains flagged. Independent content review and the native publication/verification gates remain required for delivery.
