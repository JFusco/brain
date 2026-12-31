---
title: "Inspect SitecoreAI content models before REST updates"
format: "playbook"
domain: "cms/sitecore-ai"
aliases: ["Content Types API", "Components API", "Content Items API", "REST PUT removes fields", "automation client"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
status: "current"
versions: []
applicability: "SitecoreAI v1 Components, Content Types and Content Items REST APIs as published on 2026-12-06, plus the Authoring and Management GraphQL API; confirm the current OpenAPI contract and target environment before connected use"
provenance: "sitecoreai-docs@89dd7e6d16a5292cc7669cad46a302bac56894cc898355657cc311706555f2ee; all three v1 OpenAPI bundles (unchanged hashes), credential guidance and Authoring API examples checked 2026-12-20; previous index bb9cdff351bb6be5d201eadb1cd524f623a5e6074657450b2e90473e8d8f1280; official v1 OpenAPI bundles and linked authoring/credential pages rechecked 2026-12-06 (components-api sha256 2866d125fbd4, content-types-api sha256 faf2793dd8f7, content-items-api sha256 0e42ebe6e4ad); OpenAPI host is not registered; proposed checks, no connected CMS check; Content Items v1 update descriptions and standard-values readback relationship checked 2026-12-31; prior API review dates retained"
---

# Inspect SitecoreAI content models before REST updates

## When to use this

Use this when a tool or migration reads or changes SitecoreAI content types, components or content items through the v1 REST APIs. It also applies when choosing between REST checks and the Authoring and Management GraphQL API for template provisioning. The documented facts below come from the v1 OpenAPI contracts. The workflow is proposed practice and was not run against a connected environment during curation.

## What to do

### Know what each REST update replaces

**Documented:** the [Content Types](https://api-docs.sitecore.com/sai/content-types-api), [Components](https://api-docs.sitecore.com/sai/components-api) and [Content Items](https://api-docs.sitecore.com/sai/content-items-api) v1 APIs share the server `https://edge-platform.sitecorecloud.io/authoring` and bearer authentication. Their full-replacement operations differ from `PATCH`:

| Operation | Documented effect |
| --- | --- |
| Content type `PUT` | Updates the whole content type; existing fields not provided in the request are removed |
| Content item `PUT` | Fully replaces the item; fields omitted from the request are cleared |
| Content item `PATCH` | Changes only the properties and fields present in the request body |
| Component draft `PUT` | Replaces all user-editable fields, with null values resetting optional fields to defaults; the entire Variants collection is replaced, removing variants not in the request, and rendering parameters and settings are each replaced entirely |
| Component draft `PATCH` | Variants are added or replaced by name: omitting `variants` or sending `null` leaves them unchanged, a non-empty array preserves unlisted variants, and an empty array `[]` removes all variants |

Content type and component `PATCH` operations are described only as updates, with no merge behavior stated. The [component draft schema](https://api-docs.sitecore.com/_bundle/sai/components-api/index.json?download=) for `PATCH` states no merge behavior for properties other than variants.

**Proposed:** never send a `PUT` built from a partial model, a filtered read or a planned subset of fields. An add-only or incremental tool should not use full-replacement routes at all. Where an update is required, prefer the documented partial operations and read the resource back. Never send `variants: []` in a component-draft `PATCH` unless removing every variant is intended. For content type and component `PATCH`, and for draft properties other than variants, confirm the merge behavior in a non-production environment before relying on it.

### Start with bounded read-only inspection

**Documented:** the [Content Types list operation](https://api-docs.sitecore.com/_bundle/sai/content-types-api/index.json?download=) accepts one or more `id` query parameters; `search` and `id` are mutually exclusive, and when `id` is supplied only the first 50 IDs are processed and pagination is disabled. An explicit `id` also disables the `rootItemId` hierarchy filter and ignores the `x-sc-continuation` header. For paginated requests, `ContentModelsList.next` is the continuation token. Most content type operations, including retrieve, `PUT` and `PATCH`, describe `environmentId` as defaulting to `main`, with only `main` currently supported; the list operation states no default. The Components API exposes component details, metadata, drafts, activation and the sites where a component is allowed (`GET /api/v1/components/{componentId}/sites`). The Content Items API includes hierarchy, validation and translation operations.

**Proposed:** inspect the specific IDs a reviewed plan names rather than searching by name. Split an ID-filtered content-type lookup into requests of at most 50 IDs and account for every requested ID; pagination cannot recover IDs ignored beyond that limit. Compare each response's identity with the requested ID. If the inspection is limited to a subtree, check membership separately before relying on an ID lookup. For content types, filter the list by `rootItemId` and omit `id`. Match the requested ID across pages, passing each `next` token in `x-sc-continuation` with the same filter. Only conclude the item is outside the subtree after checking all pages. If a read fails or the inspection budget runs out, report membership as unverified. Report expected-versus-actual differences in fields, field sources, datasource bindings or allowed sites as findings for review. Treat request failures, identity mismatches, malformed responses and a 404 for an item expected to exist as failed checks. Report new targets that the plan creates later as not inspected; they are not passes.

### Select the content item's language and version explicitly

**Documented:** the [Content Items v1 OpenAPI contract](https://api-docs.sitecore.com/_bundle/sai/content-items-api/index.json?download=) defines `language` and `version` query parameters for `PUT` and `PATCH`. Omitted language selects `en`; omitted version updates the latest version in the selected language. The `PUT` description says a `language` property in the body is accepted but ignored.

**Proposed:** bind each update and its readback to the intended item, environment, language and version. Put selectors in the query parameters, not a legacy body field. Resolve an omitted-version choice deliberately before dispatch; do not treat success against the default language or latest version as proof that the intended variant changed.

**Proposed.** If a planned field is cleared or reset, check the effective value during readback. The REST contract describes how an update treats omitted fields. The template's standard values and Reset Blank setting can affect what the editor sees afterward. Use the [standard-values readback procedure](import-readback-against-native-state.md#read-effective-standard-values-not-only-field-definitions) before deciding whether the change met the plan.

### Confirm credentials and environment first

**Documented:** the Content Types API reference authorizes requests with environment automation client credentials, created in the Cloud Portal Deploy app under **Credentials > Environment**, exchanged for a JSON Web Token. Creating client credentials requires an Organization Admin or Owner. Sitecore's [JWT procedure](https://doc.sitecore.com/sai/en/developers/sitecoreai/deploying-sitecoreai/deploy-app/managing-sitecoreai-client-credentials/create-a-json-web-token-for-the-authoring-and-management-api-or-the-deploy-api.html) covers the Authoring and Management and Deploy APIs and recommends an environment automation client for work confined to one environment. An organization client permits broader environment or organization operations; choose the least privilege needed.

**Proposed:** before any connected check, confirm the automation client belongs to the intended non-production environment and that the Authoring GraphQL endpoint targets the same environment. In a migration, confirm whether granted access covers the legacy source or the SitecoreAI destination. Fixture tests, mocked responses and hosted CI results do not establish live API compatibility.

### Provision templates through the GraphQL Authoring API

**Documented:** the [Authoring API examples](https://doc.sitecore.com/sai/en/developers/sitecoreai/content-modeling-and-presentation/sitecore-authoring-and-management-graphql-api/query-examples-for-authoring-operations.html) include a `createItemTemplate` mutation with template sections, and item queries returning item IDs and paths.

**Proposed:** keep template provisioning additive. Do not delete, rename or retype existing items from a provisioning run. Discover well-known parent items through documented queries or introspection rather than hard-coding GUIDs copied from another environment. Create all templates before setting standard values that reference them, such as insert options naming a template declared later in the plan. Report unautomated settings, such as Available Renderings or rendering parameters templates, as manual follow-ups rather than implying they were configured.

## Evidence and limits

The OpenAPI bundles and API reference pages were retrieved on the evidence date; `api-docs.sitecore.com` is not a registered Brain source, so a change there will not flag this note automatically. Recheck the current contracts before acting. The workflow was not exercised against a connected SitecoreAI environment. No `PATCH` merge semantics beyond content items and the component-draft variants collection, path-based lookup support or ordering requirement beyond the cited examples is asserted.

The [migration evidence playbook](migration-evidence-and-dependencies.md) covers serialization versus Authoring API transport, deferred media and acceptance reporting. This note covers REST update semantics and read-only inspection only.
