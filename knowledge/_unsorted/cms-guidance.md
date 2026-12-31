---
title: "Choose CMS guidance by product and integration"
domain: "_unsorted"
aliases: ["CMS best practices","CMS skills","SDK guidance"]
evidence_date: "2026-12-31"
reviewed_at: "2026-12-31"
status: "current"
versions: []
applicability: "CMS source selection; current registry coverage does not establish API compatibility"
provenance: "sitecore-content-sdk@c7b9e3659482ffdfc47abd08a71d59bc71443160; prior sitecore-content-sdk revision 6de3a4bfba943a6035838ffc4d25934336154fb2; previous sitecore-content-sdk revision db613b2a9550bb98715f86b238f6a0e847004265; contentstack-kickstart@805542b9726640e38d4fe5f9dc787ad46309662e; contentful-skills@f931baede6c1235c52c0163aee93d763dfba235d; optimizely-sdk@446cfe9a4c386f879cc61efe99a52a2a8553362d; sitecore-xp-docs@0932006aa361ecee51c6a188ff52abcd6201c6e44a58e6f0322df914e15c939e; official entry points and local matcher checked 2026-12-20; previous pins in order 53e4011b6413416a0502e68a36510f94b3f51a05, 0c9aca728b7113a6a64a2ccea2b3b448c45529fa, 356a96d740b8663e380eb2d4d65c83d173eec0d3, 90ba04cfb89be124c34e6598b3a5ff0989b36f2b, 08b5fa1d9b1bdcd8dbfc634f4b626e214b12eb21a70f96dcec5c7b86c0f07ff1; current Sitecore template and matcher rechecked and Contentful Preview API exclusion confirmed 2026-12-29; current pinned Sitecore template read and registry/matcher and Contentful Preview exclusion checked 2026-12-31; other product evidence dates retained"
---

# Choose CMS guidance by product and integration

## When to use this

Use this before applying a CMS skill or SDK example to an integration, content model, rendering task, or migration.

## What to do

Identify the exact CMS product, authoring or delivery surface, installed SDK, and application workspace. Select the corresponding hub:

| Target | Available Brain guidance | Applicability check |
| --- | --- | --- |
| [SitecoreAI](../cms/sitecore-ai/INDEX.md) | Official Content SDK source and constrained skill bundle | The registered bundle is the App Router + Cache Components template. In one selected application, confirm Content SDK 2.x, Next.js 16.x, enabled Cache Components, the `sitecore-tools:generate-map` script, `src/components`, `sitecore.config.ts` and an `app` or `src/app` directory. Installed versions and declared-only ranges remain different evidence. |
| [Sitecore XP](../cms/sitecore-xp/INDEX.md) | Official Experience Manager 10.4 developer-manual link catalog | Keep the selected product and version in scope; this is not every XP manual. Do not substitute SitecoreAI or Content SDK guidance for XP without product-specific evidence. |
| [Optimizely SaaS](../cms/optimizely-saas/INDEX.md) | Official JavaScript SDK documentation and SaaS/Graph catalogs | This source is documentation, not an installable skill. Check the target SDK version and API surface. |
| [Contentstack](../cms/contentstack/INDEX.md) | Official kickstart references and documentation link catalog | The kickstart skills are reference-only; template assumptions need confirmation. |
| [Contentful](../cms/contentful/INDEX.md) | Official skill references and focused API/JavaScript documentation pointers | These skills are reference-only in the current registry; verify the SDK and whether the task concerns delivery, management, or preview. |

For Contentful, the [pinned example](https://github.com/contentful/skills/blob/f931baede6c1235c52c0163aee93d763dfba235d/skills/contentful-api/references/content-preview/overview.md) still shows Sync on Preview. Follow the [Preview API contract](https://www.contentful.com/developers/docs/references/content-preview-api/overview/) and use entry queries for draft reads. For the scope and limits, see [Choose Contentful delivery or Preview before copying examples](../cms/contentful/preview-api-surface.md).

Read only the relevant source sections. Keep authoring labels, model identities, SDK delivery shapes, and renderer behavior separate until evidence connects them. A source refresh is a new documentation observation, not permission to rewrite a project's content model or upgrade its packages.

## Evidence and limits

**Sitecore evidence refreshed December 31, 2026.** The [current pinned overview](https://github.com/Sitecore/content-sdk/blob/c7b9e3659482ffdfc47abd08a71d59bc71443160/packages/create-content-sdk-app/src/templates/nextjs-app-router-cache-components/.agents/docs/AGENTS-overview.md) still describes the selected App Router with Cache Components scaffold, including its tag-aware reads, generated component maps and revalidation endpoint. The overview still has the same Git blob as the December 29 pin. Brain's current matcher checks the selected application's versions and layout. The Contentful Preview API still excludes Sync. The other product rows retain their earlier evidence dates.

The table describes this Brain registry and matcher on the evidence date. It does not claim that every upstream skill has been technically evaluated or that all product versions are covered. The local matcher selects one application and rejects an ambiguous monorepo root; it never combines sibling dependencies. Its Content SDK 2.x/Next.js 16.x checks are a conservative local filter, not an upstream guarantee or permission to install. Confirm exact installed packages and the consuming repository's contract before application. Use `lookup --project <root> --workspace <app> --query <terms>` on demand; never infer precise compatibility from a rolling catalog or declared-only range.

**Revalidated October 21, 2026:** the October pin of the [Contentful API guide](https://github.com/contentful/skills/blob/0cfae213be9117da4b5b42451d8c0515d363f894/skills/contentful-api/SKILL.md) distinguishes management, published delivery and preview. The October 21 check retrieved and read the API guide and Preview example at the refreshed pin; management, published delivery and draft Preview remain distinct. It remains useful for source selection, but the linked Preview overview still contains a Sync example that conflicts with the live API contract; follow the [separate Preview note](../cms/contentful/preview-api-surface.md) before using it.

**Documented entry points, rechecked December 20, 2026:** the pinned [Sitecore overview](https://github.com/Sitecore/content-sdk/blob/db613b2a9550bb98715f86b238f6a0e847004265/packages/create-content-sdk-app/src/templates/nextjs-app-router-cache-components/.agents/docs/AGENTS-overview.md) describes the selected App Router/Cache Components scaffold, not every Sitecore application. The pinned [Optimizely SDK overview](https://github.com/episerver/content-js-sdk/blob/446cfe9a4c386f879cc61efe99a52a2a8553362d/docs/README.md) distinguishes code-defined content types, CMS authoring, Graph delivery and registered rendering components. The December review checked both entry points. Sitecore still limits the overview to that scaffold, and Optimizely still describes code-defined types, CMS authoring, Graph delivery and registered components. The current SDK overview links a CMS 13 PaaS guide, but its opening workflow remains explicitly SaaS; that link does not turn this SaaS routing row into a PaaS compatibility claim. These entry points do not certify every linked example.

**Local observation:** the table was compared with Brain's current registry, catalogs and hubs. Sitecore XP now has a selected Experience Manager 10.4 developer-manual catalog, rather than only a pointer. Contentstack's kickstart bundle and Contentful's skills remain reference-only. Inspection of Brain's project-context and skill-selection code confirmed application selection, installed-versus-declared confidence and the conservative Sitecore filter; no consuming project was inspected or executed. Historical response-byte comparisons remain in Git history, not evidence of current application correctness. No source refresh authorizes installing a skill or changing another repository.

**Optimizely revalidation October 22, 2026:** the October pin of the [SDK overview](https://github.com/episerver/content-js-sdk/blob/d85caa8a0dce2291204417dd8ec9bc4f95963fdd/docs/README.md) was retrieved and read. It still describes TypeScript content types pushed through the CLI, CMS authoring, Graph delivery and registered React components. Its PaaS link does not establish compatibility for a SaaS application or turn this documentation source into an installable skill.

**Revalidated October 23, 2026:** The refreshed pinned Sitecore overview was retrieved and read: its scope remains this App Router plus Cache Components scaffold, not all Sitecore applications or SDK development. It describes cache helpers and the scaffold revalidation route. Exact application compatibility and the other product evidence dates remain separate.

**Contentful revalidation October 24, 2026:** The [exact pinned API guide](https://github.com/contentful/skills/blob/68d8cb6d92d9b7b2a97478cb2e97e7ab4aac33c6/skills/contentful-api/SKILL.md) and linked Preview overview were retrieved and read again. The guide separates management, published delivery and draft Preview. The Preview overview still gives a Sync request and overstates delivery-feature parity; the live official Preview API reference still excludes Sync and specifies separate Preview credentials and regional hosts. The conflict remains explicit. Other product evidence dates and application compatibility limits above are unchanged. No consuming SDK or connected application was exercised.

**Revalidated October 26, 2026:** The refreshed pinned Contentful API guide/Preview example and Optimizely overview were retrieved and read. Management, published delivery and draft Preview remain separate; the Preview example still conflicts with the live API exclusion of Sync. Optimizely still describes SaaS code-defined models, CMS authoring, Graph and registered rendering. Current registry/hub routing remains unchanged; no installation or application acceptance is inferred.
