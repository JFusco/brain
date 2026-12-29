---
title: "Choose Optimizely media destination and placement text"
domain: "cms/optimizely-saas"
aliases: []
evidence_date: "2026-12-28"
reviewed_at: "2026-12-28"
status: "current"
versions: []
applicability: "CMS SaaS and CMP integration planning; SDK documentation at the cited commit; hosted versions and consuming application behavior unverified"
provenance: "optimizely-sdk@446cfe9a4c386f879cc61efe99a52a2a8553362d; optimizely-cms-saas-docs@fc05620e77c68bf931646256f6e470984f538ac8f3cd574be2ea4ba3f6bc2cd9; prior optimizely-cms-saas-docs revision 7c7338f6e661f13cddf64aa2af9a754c099c76c859c9634a7a4cf4c4ea85ff1c; previous CMS index 6a05595c6fc6ffb7d0543ca469f350ba3435ad6a19fab194a5b2584c40cd20e3; official picker, rendition, REST and SDK guidance checked 2026-12-21; previous SDK 90ba04cfb89be124c34e6598b3a5ff0989b36f2b; previous CMS index ae548b9dfcc952b0ce044cc0331517c2155d9a8da61cacb1b11285231415ac9e; official pages read 2026-10-22; proposed procedures; pinned SDK, REST page example, picker and rendition guidance rechecked 2026-12-28"
---

# Choose Optimizely media destination and placement text

## When to use this

Use this before importing images into CMS media or CMP DAM, especially when the same binary appears in several languages or placements.

## What to do

1. **Proposed:** choose the destination explicitly per project, normally one path for the migration. Confirm entitlement, credentials, folder scope and frontend support before mapping references. A CMS media default is a proposed project choice, not a vendor rule; existing mixed sites still need both rendering paths.
2. **Documented:** the [pinned SDK DAM guide](https://github.com/episerver/content-js-sdk/blob/446cfe9a4c386f879cc61efe99a52a2a8553362d/docs/guides/dam-assets.md) distinguishes DAM references with an `item` of type `cmp_PublicImageAsset`, `cmp_PublicVideoAsset` or `cmp_PublicRawFileAsset` from CMS media references with `item: null` and `url.default`. Disabling `fragment.dam` leaves `item` unpopulated. These delivery shapes do not define the REST write contract. **Proposed:** check the query configuration before inferring origin from an empty `item`.
3. **Documented:** the [REST creation example](https://docs.optimizely.com/cms-saas/docs/create-content-and-a-page-using-the-api) places `key`, `contentType` and `container` on the item and wraps example properties as `{ "value": ... }` under `initialVersion.properties`. It demonstrates a page, not a complete media-upload procedure.
4. **Proposed:** deduplicate binaries with a stable source hash, retain destination identity, and reuse one media record across locales where the target supports it. Confirm invariant-media and reference payload behavior separately before relying on them.
5. **Proposed:** model localized, context-dependent alt text beside the consuming image reference. Check an explicit placement override before the SDK helper, preserving an intentionally empty decorative override rather than using a truthiness fallback. The pinned guide documents `getAlt` as DAM `AltText`, then supplied fallback, then empty string; a fallback argument alone does not override DAM text.
6. **Documented:** the [DAM picker](https://docs.optimizely.com/cms-saas/docs/dam-assets) does not support placing a DAM asset directly in a Content Area. Optimizely recommends a shared block with a Content Reference property. The picker guide also documents typed Content References. Assigning a specific item type restricts which assets can be selected and makes that type available directly in the Graph property schema. The picker checks the selected asset against Optimizely Graph and does not apply a missing asset. Renditions must already exist in DAM. [Renditions](https://docs.optimizely.com/cms-saas/docs/manage-assets-with-dam) apply to images and videos, not raw files. A rendition coexists with the original. A new version replaces the source used by content. **Proposed:** for a placement-specific crop, select a rendition and verify the chosen image in the consuming page.

## Evidence and limits

Non-empty asset-level localized alt persistence, Graph exposure of CMS media alt, CMP metadata translation and upload limits remain unverified. Before implementation, check a bounded target readback and the consuming renderer. See [CMP upload boundaries](cmp-upload-and-reconciliation.md) and the [proposed organization policy](../../_unsorted/asset-organization-by-use.md).

**Revalidated October 23, 2026:** The current CMS REST page example, DAM picker and rendition guidance were re-read. Property value wrappers in the page example, Content Area block workaround and existing image/video renditions remain supported; these pages do not validate media reference formats or localized-alt persistence. Existing pinned SDK evidence is unchanged.

**Revalidated October 26, 2026:** The [previously linked DAM guide](https://github.com/episerver/content-js-sdk/blob/d85caa8a0dce2291204417dd8ec9bc4f95963fdd/docs/guides/dam-assets.md) still distinguishes populated CMP asset items from CMS media item:null and url.default, and getAlt still selects DAM AltText before a supplied fallback. Live REST page wrappers, Content Area block workaround and image/video-only renditions were rechecked. Media reference formats, localized-alt persistence and target compatibility remain unverified.

## Corrections

**2026-12-21:** Qualified the CMS and DAM distinction in step 2. The pinned SDK DAM guide documents how disabling the DAM fragment omits asset details. An empty `item` alone cannot establish CMS origin. This concerns delivery queries only.
