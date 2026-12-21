---
title: "Review Optimizely media and block ownership"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-21-review-optimizely-media-and-block-ownership-c60c5feff3.md]
---

# Review Optimizely media and block ownership

[Issue 650](https://github.com/JFusco/brain/issues/650) covers [Choose Optimizely media destination and placement text](../../knowledge/cms/optimizely-saas/media-destination-and-placement.md) and [Share repeated CMS content by editorial ownership](../../knowledge/cms/optimizely-saas/shared-content-editorial-ownership.md).

The picker checks assets against Graph. The SDK helper favors DAM alt text over a fallback, so placement overrides still need explicit handling. The shared block workaround requires a compatible content area. Folder visibility alone cannot establish whether a rich-text placement supports a shared block. No connected CMS write or rendering check was performed.
