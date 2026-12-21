---
title: "Review Optimizely Graph and SDK contracts"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-21-review-optimizely-graph-and-sdk-contracts-e69553e65c.md]
---

# Review Optimizely Graph and SDK contracts

[Issue 652](https://github.com/JFusco/brain/issues/652) covers [Check Graph client compatibility and shared contracts](../../knowledge/cms/optimizely-saas/graph-contract-compatibility.md) and [Use Optimizely SDK component and validation contracts](../../knowledge/cms/optimizely-saas/sdk-component-contracts.md).

CMS administrators add properties before applying a contract. The pinned SDK documents how local fields and later contracts override inherited definitions. It declares 3.2.0-beta.0. Component matching and strict validation still need separate checks for missing views and absent authored values. No installed application, hosted schema or rendering test was involved.
