---
title: "Clarify CMS reference boundaries"
date: "2026-12-30"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-30-publish-cms-reference-clarifications-30904d8a2e.md]
---

# Clarify CMS reference boundaries

The [delivery plan](../plans/2026-12-30-publish-cms-reference-clarifications-30904d8a2e.md) documents the scope of [issue 843](https://github.com/JFusco/brain/issues/843). The changes extend three existing notes.

- [Contentstack import state](../../knowledge/cms/contentstack/asset-import-state.md#verify-asset-mappings-before-importing-entries) explains when entries read the asset UID map and what to check when assets are imported later.
- [Optimizely Graph contracts](../../knowledge/cms/optimizely-saas/graph-contract-compatibility.md) distinguishes SDK property replacement from the separate effect of a hosted schema update.
- [Launch capacity](../../knowledge/cms/contentstack/launch-capacity-scope.md#match-bandwidth-measurements-to-the-allowance) puts edge traffic metrics and origin bandwidth allowance figures in their documented scopes.

The notes link the relevant vendor references and limit the recommendations to the evidence they provide. The review did not exercise an import, a hosted schema mutation or a Launch deployment.
