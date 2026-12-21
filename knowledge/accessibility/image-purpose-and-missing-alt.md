---
title: "Keep image purpose distinct from missing alternative text"
format: "playbook"
domain: "accessibility"
aliases: ["decorative images", "missing alt text", "localized image alternatives"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "HTML image rendering and CMS image migration review; purpose depends on placement, and production fallback policy requires a separate decision"
provenance: "w3c-accessibility@c2c7fa790e32156b38b445e98c5dbe7b96dccda9030b876ca7100d2c0874d6c8; W3C image and functional-image tutorials read 2026-11-12; proposed review practices; rechecked 2026-12-20"
status: "current"
versions: []
---

# Keep image purpose distinct from missing alternative text

## When to use this

Use when a CMS image model provides localized alternatives and an explicit decorative flag. Distinguish an absent optional image from a present image with incomplete accessibility data. The same image can serve a different purpose in another placement.

## What to do

1. **Documented:** [W3C's image tutorial](https://www.w3.org/WAI/tutorials/images/) calls for alternatives conveying an informative image's essential information, and `alt=""` for decorative images. A [functional image's alternative](https://www.w3.org/WAI/tutorials/images/functional/) conveys its action or destination. WAI’s linked-logo examples distinguish a logo that alone identifies the destination from one that repeats text in the same link. The redundant logo can have `alt=""`. Evaluate purpose in context; a filename, header position or array order does not establish it.
2. **Proposed:** confirm that the decorative flag fits the placement before using empty alt, including when stale descriptive text remains in the record. If that would leave an image-only control unnamed, flag the conflict for review. Otherwise require meaningful localized text for a present informative image during migration review. Missing text should remain a visible validation problem, not silently recategorize the image as decorative. A functional image needs an accessible name appropriate to its function; do not automatically reuse a visual description.
3. **Proposed:** omit optional media when it has no usable URL, subject to the component's content contract. Decide the production response to missing alternatives separately with the product's accessibility and availability requirements.
4. **Proposed:** reuse the actual application image view in disconnected fixtures. Cover multiple locales, explicit decoration with existing text, absent optional media and an informative image missing text. Check image loading, accessible alternatives and omitted output at relevant viewport sizes. Constrain fixture networking explicitly if the test is meant to be disconnected; a successful build alone does not establish that boundary.

## Author alternatives at the placement

**Documented, checked December 4 and December 20, 2026:** the [WAI decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) chooses an alternative from the image's purpose and surrounding content. Its [decorative-image guidance](https://www.w3.org/WAI/tutorials/images/decorative/) distinguishes empty `alt` from an omitted attribute. SitecoreAI's [Page builder image instructions](https://doc.sitecore.com/sai/en/users/sitecoreai/build-pages/adding-content-to-a-page/add-an-image-to-a-page.html) expose an **Image alt text** field on the selected Image element. That procedure covers components built with Content Editor, not the separate Componentsbuilder app; it does not establish every custom renderer's fallback behavior.

**Proposed CMS practice:** use asset-level text as an optional starting value. Let an editor choose meaningful placement text or explicit decoration where context changes the image's purpose. Do not force one asset description into every page, locale or image-only link. Keep editorial review of meaning and language separate from schema completeness.

**Proposed verification:** extend the fixtures above with authored informative text, explicit empty decorative alt, and the same logo with and without identifying link text. Check the resulting link name for both omission and repetition. Inspect rendered output after the real adapter's fallback and locale rules, then separately check published CMS output. A local fixture cannot prove that editor settings survive the connected delivery path.

## Evidence and limits

W3C documents purpose-based alternatives, not this CMS flag or exception policy.

Fixture assertions and automated image checks do not establish the editorial quality of real alternatives, screen-reader user experience, full WCAG conformance, design parity or connected CMS delivery. Proposed checks must be exercised in the receiving project before claiming those outcomes.

Keep context-dependent alternatives with their placement when meaning varies, as discussed in [Optimizely media placement](../cms/optimizely-saas/media-destination-and-placement.md) and [Contentstack asset ownership](../cms/contentstack/asset-ownership-and-reuse.md). For custom Image properties in SDK queries, see [Optimizely component contracts](../cms/optimizely-saas/sdk-component-contracts.md).
