---
title: "Recheck published reference contracts"
date: "2026-12-29"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-29-revalidate-guidance-on-claude-schema-limits-and-current-reference-contra-aeac8d229e.md]
---

# Recheck published reference contracts

[Issue 834](https://github.com/JFusco/brain/issues/834) follows the reference refresh in [PR 833](https://github.com/JFusco/brain/pull/833). The [delivery plan](../plans/2026-12-29-revalidate-guidance-on-claude-schema-limits-and-current-reference-contra-aeac8d229e.md) records the bounded review and publication requirements.

The [Opus 5.5 note](../../knowledge/tooling/opus-structured-judgment.md) links Anthropic’s model-specific structured-output rules, including the combined schema limits, enum casing and optional-property order. The general rules describe different behavior for later models. Schema limits and the operating system's CLI argument budget govern different parts of the request. The note keeps its scope on existing direct Messages integrations.

The [vision guidance](../../knowledge/tooling/vision-input-contract.md) now points to the actual padding rule and the tool-specific screenshot limits. The OpenAI, CMS and defensive review notes record the current sources for their existing applicability. No API call, site migration, security exercise or editor acceptance was part of this documentation review.

The [Contentstack folder guidance](../../knowledge/_unsorted/asset-organization-by-use.md#where-guidance-differs) explains the unresolved difference between the stack folder-limit page and the Content Management API reference. Confirm the limit for the intended stack and operation before planning capacity-dependent writes.
