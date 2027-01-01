---
title: "Clarify CMS imports and verification guidance"
date: "2027-01-01"
topics: [automatic-knowledge-maintenance]
plans: [2027-01-01-clarify-cms-imports-and-verification-guidance-7d467265a1.md]
---

# Clarify CMS imports and verification guidance

The [delivery plan](../plans/2027-01-01-clarify-cms-imports-and-verification-guidance-7d467265a1.md) records the scope of [issue 862](https://github.com/JFusco/brain/issues/862).

- [Contentstack import guidance](../../knowledge/cms/contentstack/asset-import-state.md#check-classic-asset-import-reruns-separately) distinguishes general backup-map advice from a pinned classic upload path. [Asset ownership](../../knowledge/cms/contentstack/asset-ownership-and-reuse.md) separates service limits and identifiers, and [delivery types](../../knowledge/cms/contentstack/schema-derived-delivery-types.md#preserve-the-selected-query-surface) records a documented SDK 5.x chaining limitation.
- [Storybook naming](../../knowledge/design-systems/storybook-story-names.md#add-a-comparison-gallery-when-it-helps-a-reader-choose), [hover and motion](../../knowledge/design-systems/hover-capture-method.md#verify-the-interaction-with-motion-enabled), and [browser gates](../../knowledge/tooling/storybook-browser-gates.md#establish-a-compatibility-baseline-before-changing-navigation) distinguish comparison examples, isolated interactions and upgrade baselines.
- [Shared instructions](../../knowledge/tooling/share-agent-guidance.md#make-governing-rules-discoverable-from-both-launch-directories), [Next.js managed rules](../../knowledge/nextjs/version-matched-docs.md#keep-package-guidance-outside-managed-rules) and [first-turn attribution](../../knowledge/tooling/hook-event-attribution.md#identify-the-first-submitted-turn) describe the evidence each client and workflow needs. The Claude and agent CLI references were rechecked.
- [Python import resolution](../../knowledge/tooling/python-package-import-resolution.md) explains why a regular package can shadow a same-named module on the same search path entry and how to check a staged move.

The [Contentstack folder limits conflict](../../knowledge/_unsorted/asset-organization-by-use.md#where-guidance-differs) and the classic rerun behavior remain due. This review used documentation and pinned source. It did not exercise a consuming CMS, browser suite, agent client or Python application.
