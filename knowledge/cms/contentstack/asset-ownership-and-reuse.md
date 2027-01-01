---
title: "Organize Contentstack assets by ownership and reuse"
domain: "cms/contentstack"
aliases: ["asset folders", "asset metadata", "editorial asset library"]
evidence_date: "2027-01-01"
reviewed_at: "2027-01-01"
status: "current"
versions: []
applicability: "Editorial asset-library planning; distinguish stack assets from the separately enabled Assets service"
provenance: "contentstack-docs@2ff591997e6180fe18c23eb516e42a142288bf804a8338d19ab0f0777f7c82d9; prior Contentstack index 43423f692d63a1bb074c69acb489b5b609280e9db57e1e09503c38e02df1cd50; linked official pages re-read 2026-12-14 and 2026-12-20; proposed practices, no bulk runtime validation; 2027-01-01 review of stack and separate Assets service references, deletion, placement, metadata and URL identity"
---

# Organize Contentstack assets by ownership and reuse

## When to use this

Use this before a large import or when editors cannot reliably find, maintain or reuse existing assets. Confirm which asset service and capabilities the account actually has.

## What to do

1. **Proposed:** use shallow, stable folders for ownership and stewardship, with descriptive filenames/titles and a controlled vocabulary for discovery. Agree with editors on useful owner, department, topic, campaign, language, copyright, credit, expiration and review fields; implement only fields the enabled service supports. A hierarchy such as shared brand, departments and campaigns is illustrative, not a vendor mandate.
2. **Documented:** [stack assets](https://www.contentstack.com/docs/headless-cms/about-assets) can be reused across entries and have branch-specific behavior. **Proposed:** keep one authoritative home for the same reusable file, retaining source identity and destination UID during import rather than duplicating it for every placement.
3. **Documented:** the [stack asset deletion guide](https://www.contentstack.com/docs/headless-cms/delete-an-asset) says deletion removes the asset from the stack and affects entries and environments where it is used. **Proposed:** define replacement/review ownership and inspect references before deletion.
4. **Proposed:** keep context-dependent alt text, captions and decorative status with the placement when meaning changes. Keep source and rights information at asset level. Preserve a master and evaluate supported delivery transformations; use separate editorial crops where composition changes. These are modeling proposals requiring target CMS/frontend validation.
5. **Proposed:** adopt native folders, tags, fields, references and importer mappings incrementally; require a demonstrated gap before custom organization tooling. Establish replacement/versioning and retirement responsibilities with editors.
6. **Proposed:** ask editors whether they can find the asset, determine permitted use and reuse it confidently. This review does not establish accessibility compliance or legal rights.

## Evidence and limits

**Documented.** [Getting Started with Assets](https://www.contentstack.com/docs/assets/getting-started-with-assets) describes spaces, metadata and links to multiple CMS stacks for the newer Assets service. Workspaces support experiments within a space. Use separate spaces for separate websites or brands. Contentstack does not support substituting workspaces for spaces.

**Proposed.** Where the Assets service is enabled and editors need one library across sites, check which stacks can link to the shared space before duplicating files. Do not infer Assets-service entitlements, cross-stack linking or metadata field support from ordinary stack assets. Verify entitlement and field support for the service in use.

**Documented, checked December 14 and 20, 2026.** The guide illustrates a sample taxonomy. Its support note lists only single-line, number and group fields and describes the remaining illustrated types as forthcoming. **Proposed:** check supported types before designing rights, expiry or locale metadata; an example field is not evidence that its type is available.

The initial review was October 21. The December 20, 2026 review rechecked the linked asset references, including the field support note and both services’ limits. No account entitlement, production taxonomy, editor acceptance or asset delivery was exercised. The proposed folder depth, vocabulary and placement/master strategy extend documented mechanisms; they are not vendor requirements. For transfer state and UID mapping, see [native import guidance](asset-import-state.md).

**Proposal boundary:** the vocabulary is a set of candidates for editor review, not a required schema or a claim that every field type is available. The master-file/crop and placement-text decisions are proposed modeling choices.

## Plan capacity before expansion

**Documented:** [stack asset limits](https://www.contentstack.com/docs/headless-cms/asset-limitations) currently list 10,000 assets per stack, 100 MB per API upload and 700 MB through the UI; restricted filename characters are replaced with underscores. The [separate Assets service limits](https://www.contentstack.com/docs/assets/assets-limitations) list 500,000 assets per workspace and 1.5 GB per asset for that service. These are documented defaults, not account entitlement proof. **Proposed:** count distinct intended binaries after identity review before expansion; request a limit review or narrow scope rather than assuming every image URL is a unique file. Keep stack assets and the newer service separate. For a concrete, adaptable folder proposal and product-specific limits, see [organization by editorial use](../../_unsorted/asset-organization-by-use.md). These pages were checked October 22; no account limits or folder behavior were exercised.

## Verify native placement separately from labels

**Documented:** the [CMA asset reference](https://www.contentstack.com/docs/developers/apis/content-management-api/assets) supports nested folder `parent_uid`, multipart `asset[parent_uid]`, returned asset identity/filename/size/parent fields and folder retrieval with an optional UID/name path. **Proposed:** retain the intended parent UIDs, then independently retrieve each resulting parent-child relationship and asset metadata in the intended branch. Compare filename and size with the input record; size alone does not prove byte equality. A familiar folder label or screenshot cannot prove native parentage. Use editor inspection as complementary visibility evidence for the specific signed-in role.

**Revalidated October 26, 2026:** Stack asset reuse, JSON RTE library behavior, the separate Assets service, stack/service capacity limits and CMA parent/branch metadata were checked against the current official pages. The documented limits remain defaults rather than account entitlement proof; ownership, placement text and native-readback procedures remain proposed. No native write, pilot reproduction or editor acceptance ran.

## Preflight names when exact filenames matter

**Documented, checked November 7, 2026:** the [stack asset limits](https://www.contentstack.com/docs/headless-cms/asset-limitations) say restricted filename/URL characters are replaced with underscores. The [separate Assets service limits](https://www.contentstack.com/docs/assets/assets-limitations) explicitly list whitespace (`\s`) alongside `# % ^ + \ / ? * : | " ' < > { } = ,`; the stack page renders its whitespace entry ambiguously. Do not silently transfer the newer service's exact whitespace behavior to an untested stack.

**Proposed:** when preserving source names is required, flag restricted punctuation and whitespace for a naming decision before upload. Keep the original name in the private mapping and compare the independently retrieved stored filename with the approved name. A mismatch after upload is an existing destination effect to reconcile, not evidence that nothing was created. A fixture that merely echoes the submitted name cannot validate server-side normalization. Treat title metadata separately; a title match does not prove filename preservation, and these pages do not establish unrestricted titles.

The [stack asset URL structure](https://www.contentstack.com/docs/headless-cms/understanding-asset-url) includes stack, asset and file identifiers as well as the filename. On replacement, the asset UID stays stable and the file UID changes. For a URL intended to stay stable across replacements, check the documented permanent-URL option and its applicability. **Proposed:** do not add a filename hash solely to supply URL identity already carried by those IDs; keep any separately required collision or naming policy explicit. No upload or whitespace-normalization test was run. Earlier sections retain their own evidence dates; this addition does not revalidate the whole note.


**Revalidated December 14, 2026:** The linked stack overview, JSON RTE guide, Assets getting-started guide, stack/service limits, CMA asset reference and asset URL guide were re-read. They support reuse, deletion-reference risk, service separation, parent/branch readback and the existing naming limits. The support note above narrows what can be inferred from the illustrated metadata model. No upload, account entitlement, naming-normalization or editor acceptance was exercised. For folder capacity, use the [documented conflict and confirmation procedure](../../_unsorted/asset-organization-by-use.md#where-guidance-differs); this review does not settle that separate limit.

## Corrections

**2026-12-14:** Made the current field-support restriction explicit beside the Assets service guidance. The earlier instruction to verify field support remains, but the getting-started guide's examples must not be interpreted as a list of available types. This is a documentation clarification, not a verified account configuration.

**2027-01-01** — The stack limits page and Assets limits page are cited independently for their respective services. The stack deletion guidance now uses the vendor’s current dedicated article, and the asset URL reference clarifies the stable asset UID and changing file UID on replacement. Account entitlements, URL behavior in a target application and editorial access were not exercised.
