---
title: "Plan migrated asset folders by editorial use"
domain: "_unsorted"
aliases: []
evidence_date: "2026-12-13"
reviewed_at: "2026-12-13"
status: "current"
versions: []
applicability: "Proposed CMS media and DAM organization policy; adapt to Optimizely CMS SaaS, CMP and Contentstack capabilities; no implementation acceptance"
provenance: "optimizely-cms-saas-docs@6a05595c6fc6ffb7d0543ca469f350ba3435ad6a19fab194a5b2584c40cd20e3; contentstack-docs@5b745ba812d9b1b7e442865692e4dcaf586cd15805d24ffb1535b95c4b84f1c3; official organization and folder pages read 2026-12-13; Adobe Experience League AEM Assets guidance dated 2025-09-24; authored policy proposal"
---

# Plan migrated asset folders by editorial use

## When to use this

Use this when a migration would otherwise copy legacy paths or leave a flat asset dump. Agree on editorial ownership and access before choosing names or containers.

## What to do

1. **Proposed:** ask editors which assets they maintain together and which must be reusable across sections. Choose folder names and depth that fit the destination’s access model and existing editorial conventions.
2. **Proposed:** map files to folders by editorial use and retain one canonical binary identity. Review ambiguous assignments with editors. Use supported tags or fields for attributes that apply across folders.
3. **Proposed:** use readable source-derived names or editor-reviewed text, with deterministic short-hash suffixes for every member of a collision group. Keep full hashes in import identity rather than opaque editor titles. Avoid unreviewed dates, status words or personal names in stable folder paths. Do not blindly mirror legacy media URLs, duplicate locale-invariant binaries by language, or reorganize live folders without assessing references.
4. **Proposed:** compute assignments over the captured corpus before expansion and compare them with the pilot. Newly captured usage can move a file from a section to shared scope; review this change explicitly rather than silently moving production assets.
5. **Documented boundaries:** [Optimizely organization guidance](https://docs.optimizely.com/cms-saas/docs/best-practices-for-organizing-assets) prioritizes existing organizational standards, simple folders, readable names and global versus local reuse. Its [folder guide](https://docs.optimizely.com/cms-saas/docs/folders) says media/shared blocks share a tree, folders lack language versions, local folders inherit content rights, and external links/indexing may break on moves. Copying page content does not copy an image from its local folder into the destination page’s local folder; a cached image can conceal the broken link. **Proposed:** verify copied-page asset references independently before treating a page copy as complete. **Proposed:** confirm CMS subfolder creation and chosen availability in the target API before planning writes; an observed root folder does not prove subfolder creation support.
6. **Documented boundaries:** Contentstack's [folder limits](https://www.contentstack.com/docs/headless-cms/limitations-on-asset-folders) list up to 10,000 folders per stack and five nesting levels, and direct customers to support for increases. **Proposed:** confirm any approved increase before planning a larger tree; these published limits do not prove an account-specific allowance. **Documented guidance:** [Adobe AEM guidance](https://experienceleague.adobe.com/en/perspectives/folder-structure-best-practices-for-aem-assets) instead favors governance-led, metadata-assisted organization and warns against ad-hoc project folders. CMS media folders and CMP folders are separate systems; verify CMP editor visibility rather than assuming CMS rights carry over.

## Evidence and limits

The placement, naming and collision-handling procedures are proposed practices requiring destination-specific validation. The AEM article discusses 500–1,000 assets per folder as performance guidance and explicitly associates the 1,000-asset recommendation with AEM 6.5; AEM as a Cloud Service has higher limits. Do not turn that guidance into a cross-CMS ceiling or an account entitlement. Existing governance may choose a different stable taxonomy. CMP depth and uniqueness rules, CMS SaaS subfolder writes, Contentstack folder-name characters and target access mappings require project validation. See [Contentstack ownership](../cms/contentstack/asset-ownership-and-reuse.md), [Contentstack import state](../cms/contentstack/asset-import-state.md) and [Optimizely media](../cms/optimizely-saas/media-destination-and-placement.md).

**Revalidated October 23, 2026:** Current Optimizely organization and folder pages still prioritize existing standards, reuse/access scope, descriptive names and a shared media/block tree without language variants. The index title changes do not establish behavior. Folder placement depends on destination capabilities and editorial ownership.

**Revalidated October 26, 2026:** The Contentstack folder page still states 10,000 folders and five nesting levels; Optimizely organization and folder guidance still distinguish governance, reuse and the shared block/media tree. The separate AEM context and unverified target-write/access limits are unchanged; no CMS operation ran.

**Revalidated December 13, 2026:** All four linked organization/folder references were re-read. Contentstack support may review limit increases; Optimizely local-folder copy behavior requires explicit reference validation; AEM capacity guidance retains its product/version limits. The proposal does not establish target API writes, editor access or performance acceptance.
