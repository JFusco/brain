---
title: "Remove the optional wiki viewer"
topics: [wiki-navigation]
plans: ["2026-10-20-remove-the-wiki-viewer-edb371cc2c.md"]
---

# Remove the optional wiki viewer

Removed Sigma, bundled Graphology assets, browser-only routing and the viewer server. Preserved wiki collection, generated graph data, weighted CLI routing and integrity validation. This keeps project history separate from the new knowledge visualization.

Evidence: https://github.com/JFusco/brain/issues/97. Validation is recorded in the delivery PR.
