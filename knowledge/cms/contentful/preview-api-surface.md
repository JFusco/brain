---
title: "Choose Contentful delivery or Preview before copying examples"
format: "playbook"
domain: "cms/contentful"
aliases: ["Contentful Preview API", "draft content", "preview token", "Contentful Sync"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
status: "current"
versions: []
applicability: "Contentful Content Delivery and Content Preview REST APIs; SDK-version support and application behavior require separate verification"
provenance: "contentful-skills@f931baede6c1235c52c0163aee93d763dfba235d; previous skill e3afec23f87c4a2ded4c219e261e667b60cbaa20; official Content Preview API overview checked 2026-12-18 and 2026-12-20 America/New_York"
---

# Choose Contentful delivery or Preview before copying examples

## When to use this

Use this before choosing a REST data-loading path for published content or an editor's draft preview. Confirm the consuming application's installed SDK separately; a reference example does not establish version compatibility.

## What to do

1. Select the API for the content state: Content Delivery for published content, or Content Preview when the latest drafts must be available alongside published content.
2. Configure the regional Preview host and a Preview token together. The US host is `preview.contentful.com`; EU data-residency customers use `preview.eu.contentful.com`. Production delivery tokens do not authenticate Preview requests.
3. For a Preview loader, use the documented query endpoints instead of assuming a delivery Sync implementation can be reused. The [official Preview API overview](https://www.contentful.com/developers/docs/references/content-preview-api/overview/) excludes Sync.
4. Compare copied examples with that API contract. At the reviewed pin, the [skill's Preview overview](https://github.com/contentful/skills/blob/f931baede6c1235c52c0163aee93d763dfba235d/skills/contentful-api/references/content-preview/overview.md) still includes a Sync request against Preview and overstates delivery-feature parity. Do not adopt that conflicting example.

Selecting the content state, host, token and supported loading API together avoids treating a working delivery loader as proof that preview will work.

## Evidence and limits

**Documented facts, rechecked December 20, 2026 (America/New_York):** the live Preview API overview describes draft/published reads, separate Preview credentials, the US/EU hosts and the exclusion of Sync. The [pinned API guide](https://github.com/contentful/skills/blob/f931baede6c1235c52c0163aee93d763dfba235d/skills/contentful-api/SKILL.md) separates management, published delivery and Preview. Its linked Preview example conflicts with the live API limitation; the conflict remains explicit at this revision.

Both current pinned files were retrieved and read. The Preview overview still contains the Sync request, while the live API overview explicitly excludes Sync. The December 20 revision retains the discrepancy recorded on December 18. This is documentation comparison, not an executed request. Earlier revalidations remain in Git history.

**Proposed application practice:** if a delivery loader depends on a Sync cursor, keep that cursor in the delivery path and give Preview a separate read by entry ID or filter. Verify the preview path with representative draft and published content in the consuming project before relying on it. This review did not run an SDK, authenticate to a space, execute the conflicting Sync request or test a connected application. It does not cover GraphQL preview, Live Preview tooling or token storage, and it does not validate the skill's other examples.
