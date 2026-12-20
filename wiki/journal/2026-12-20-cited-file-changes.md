---
title: "Distinguish cited file changes from catalog drift"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-20-distinguish-cited-file-changes-from-catalog-drift-7c0d62ad0d.md]
---

# Distinguish cited file changes from catalog drift

[Issue 637](https://github.com/JFusco/brain/issues/637) follows the
[shortlist rotation](2026-12-20-stale-review-rotation.md). A catalog revision
can move because of an unrelated file. The [curation comparison](../../scripts/lib/tree/curation/citations.mjs)
uses the file identities from the two locked catalogs to show changes for
the cited revision. Missing evidence keeps the original priority. Matching
files cannot settle a disagreement between sources or clear a review.
The [freshness check](../../scripts/lib/branch/guidance/freshness.mjs)
also separates qualified repository references from bare registry pins.
