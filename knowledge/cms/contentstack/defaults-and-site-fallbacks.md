---
title: "Separate CMS defaults from site rendering fallbacks"
format: "note"
domain: "cms/contentstack"
aliases: ["stack-specific defaults", "empty field fallback", "shared content model defaults"]
evidence_date: "2026-12-28"
applicability: "Contentstack headless CMS defaults and proposed application fallbacks for shared schemas across sites"
provenance: "contentstack-docs@2ff591997e6180fe18c23eb516e42a142288bf804a8338d19ab0f0777f7c82d9; prior contentstack-docs revision a9723d3e48877ff69356a4c1d756f529a821627cdc0e7ee28e026b4d239347dc; prior Contentstack index 48c0691b708c6f774789d98cae134a11fad04b1ae5947b74bcf0de03714c58ea; Default Value reference reviewed 2026-11-23 and rechecked 2026-12-20; sanitized application configuration proposal; official creation-time Default Value guidance rechecked 2026-12-28"
status: "current"
versions: []
reviewed_at: "2026-12-28"
---

# Separate CMS defaults from site rendering fallbacks

## When to use this

Use this when sites reuse a content model but need different presentation defaults. First decide whether authors need a stored initial value in the CMS or consumers need an effective value at rendering time.

## What to do

**Documented:** Contentstack's [Default Value property](https://www.contentstack.com/docs/headless-cms/default-value) supplies an editable initial field value when a new entry is created. Changing the configured default affects new entries; existing entries keep their values.

**Proposed practice:** when a shared schema should remain identical and the difference is presentation policy, consider a site-specific fallback in the application.

1. Select the site configuration explicitly; do not infer it from an unrelated entry.
2. Decide whether an omitted field and a deliberately cleared field mean the same thing. Check whether the delivered data distinguishes those states. For example, if the delivered data distinguishes those states and clearing an image caption is meant to suppress it, apply the site's fallback caption only when the field is absent. Preserve meaningful authored values, including `false` and `0`, instead of using a blanket truthiness fallback.
3. Document the effective fallback and apply the same policy to relevant preview and delivery consumers. Verify those consumers with authored, missing and intentionally empty values.
4. If the value must be stored or visible as a CMS prefill, address that requirement separately. A rendering fallback neither writes entries nor changes the native field default.

## Evidence and limits

The vendor reference establishes creation-time defaults and the effect of later default changes. Site configuration, emptiness rules and consumer consistency are proposals, not native Contentstack guarantees. No custom-field SDK property, automatic backfill, stack-aware prefill or deployed implementation is asserted.

See [editor guidance from field definitions](editor-guidance-from-field-definitions.md) for keeping defaults, placeholders, validation and instructions distinct. Changing a rendering policy may alter output for existing empty entries even though their stored data is unchanged; review that behavior before adoption.
