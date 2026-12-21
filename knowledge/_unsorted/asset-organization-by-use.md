---
title: "Plan migrated asset folders by editorial use"
domain: "_unsorted"
aliases: []
evidence_date: "2026-12-21"
reviewed_at: "2026-12-21"
review_after: "2026-12-14"
status: "current"
versions: []
applicability: "Proposed CMS media and DAM organization policy; adapt to Optimizely CMS SaaS, CMP and Contentstack capabilities; no implementation acceptance"
provenance: "optimizely-cms-saas-docs@7c7338f6e661f13cddf64aa2af9a754c099c76c859c9634a7a4cf4c4ea85ff1c; previous CMS index 6a05595c6fc6ffb7d0543ca469f350ba3435ad6a19fab194a5b2584c40cd20e3; contentstack-docs@a9723d3e48877ff69356a4c1d756f529a821627cdc0e7ee28e026b4d239347dc; official organization, folder and CMA pages read 2026-12-14; official Optimizely DAM sharing guide read 2026-12-21; this guide is outside registered catalog coverage; Adobe Experience League AEM Assets guidance dated 2025-09-24; authored policy proposal; rechecked 2026-12-21; historical revisions contentstack-docs 43423f692d63a1bb074c69acb489b5b609280e9db57e1e09503c38e02df1cd50"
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
6. **Documented boundaries:** Contentstack's [folder limits](https://www.contentstack.com/docs/headless-cms/limitations-on-asset-folders) list up to 10,000 folders per stack and five nesting levels, but the [CMA folder reference](https://www.contentstack.com/docs/developers/apis/content-management-api/assets#create-a-folder) says 300 folders. **Proposed:** resolve this documentation conflict for the intended stack and API workflow before relying on either total; confirm any approved increase with support. See the decision boundary below. **Documented guidance:** [Adobe AEM guidance](https://experienceleague.adobe.com/en/perspectives/folder-structure-best-practices-for-aem-assets) recommends organizing folders around governance (permissions, metadata profiles and workflows) and using search, metadata and tags for discovery. New [Optimizely DAM library folders](https://docs.optimizely.com/digital-asset-management/docs/share-folders-and-assets) are private by default. Subfolders inherit view and edit permissions from the parent. **Proposed:** verify editor access in CMP separately from CMS rights.

## Evidence and limits

The placement, naming and collision-handling procedures are proposed practices requiring destination-specific validation. The AEM article discusses 500–1,000 assets per folder as performance guidance and explicitly associates the 1,000-asset recommendation with AEM 6.5; AEM as a Cloud Service has higher limits. Do not turn that guidance into a cross-CMS ceiling or an account entitlement. Existing governance may choose a different stable taxonomy. CMP depth and uniqueness rules, CMS SaaS subfolder writes, Contentstack folder-name characters and target access mappings require project validation. See [Contentstack ownership](../cms/contentstack/asset-ownership-and-reuse.md), [Contentstack import state](../cms/contentstack/asset-import-state.md) and [Optimizely media](../cms/optimizely-saas/media-destination-and-placement.md).

**Revalidated October 23, 2026:** Current Optimizely organization and folder pages still prioritize existing standards, reuse/access scope, descriptive names and a shared media/block tree without language variants. The index title changes do not establish behavior. Folder placement depends on destination capabilities and editorial ownership.

**Revalidated October 26, 2026:** The Contentstack folder page still states 10,000 folders and five nesting levels; Optimizely organization and folder guidance still distinguish governance, reuse and the shared block/media tree. The separate AEM context and unverified target-write/access limits are unchanged; no CMS operation ran.

**Revalidated December 13, 2026:** All four linked organization/folder references were re-read. Contentstack support may review limit increases; Optimizely local-folder copy behavior requires explicit reference validation; AEM capacity guidance retains its product/version limits. The proposal does not establish target API writes, editor access or performance acceptance.


## Where guidance differs

**Documentation conflict, checked December 14, 2026:** the stack folder-limits page states 10,000 folders per stack, while the CMA create-folder and update/move-folder sections state a maximum of 300. Both state five nesting levels. The sources do not explain the difference; do not assume it is a UI/API distinction, choose the larger number as an entitlement, or treat the smaller number as a verified universal limit.

**Rechecked December 21, 2026:** Both totals still appear in the linked Contentstack pages. The CMA also excludes moving a folder under itself or a descendant. **Proposed:** count existing and planned folders separately from the number of assets. Check the resulting depth of each moved subtree and rule out cycles even if capacity has been confirmed. The linked Optimizely and Adobe guidance still addresses reuse, access and organization within those respective products.

**Proposed:** record the planned folder count and intended operation, then obtain current vendor confirmation of the applicable stack/API limit before capacity-dependent writes. Keep an approved increase as separate evidence. No account check or boundary test was performed. This note remains due for review until that conflict has an evidenced resolution.

## Corrections

**2026-12-14:** Narrowed the earlier capacity guidance, which cited only the 10,000-folder page. The additional official CMA reference states 300 folders for create/update operations, so the current advice now discloses the conflict instead of implying one settled total. Optimizely organization/folder guidance and the dated AEM guidance were also re-read; their separate product and version limits remain. The existing folder-governance proposal is unchanged.

**2026-12-20:** Replaced "warns against ad-hoc project folders" in step 6 to express the guidance in Adobe's September 24, 2025 AEM article directly. The rechecked passage prioritizes governance over browsing, identifying permissions, metadata profiles and workflows as folder organization criteria and search, metadata and tags as discovery tools.
