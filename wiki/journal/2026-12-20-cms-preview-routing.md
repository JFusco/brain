---
title: "Review CMS routing and Contentful Preview"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-21-review-cms-routing-and-contentful-preview-79c9a8c861.md]
---

# Review CMS routing and Contentful Preview

[Issue 660](https://github.com/JFusco/brain/issues/660) covers [Choose Contentful delivery or Preview before copying examples](../../knowledge/cms/contentful/preview-api-surface.md) and [Choose CMS guidance by product and integration](../../knowledge/_unsorted/cms-guidance.md).

The current Contentful skill example still requests Sync on Preview. The live API reference excludes Sync, so the playbook separates draft queries from delivery synchronization. The routing note also names the scripts and files checked by the local Sitecore template filter. No CMS request, SDK installation or consuming project test ran.
