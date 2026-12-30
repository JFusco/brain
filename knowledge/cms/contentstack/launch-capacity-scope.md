---
title: "Confirm Launch allowance scope before consolidating sites"
format: "playbook"
domain: "cms/contentstack"
aliases: ["Launch quotas", "multisite hosting capacity", "Launch entitlement"]
evidence_date: "2026-12-30"
reviewed_at: "2026-12-30"
applicability: "Contentstack Launch capacity planning; the organization's current agreement, plan and project configuration determine applicable allowances"
provenance: "contentstack-docs@2ff591997e6180fe18c23eb516e42a142288bf804a8338d19ab0f0777f7c82d9; previous Contentstack index a9723d3e48877ff69356a4c1d756f529a821627cdc0e7ee28e026b4d239347dc; prior Contentstack index 1bbcba6a610fa0f5d9e5da1016725d7462d0a92c09ef754a2747f506db6abcb9; official Launch definitions and Traffic Analytics API reviewed 2026-12-30; proposed planning recommendation, no contract or tenant validation"
status: "current"
versions: []
---

# Confirm Launch allowance scope before consolidating sites

## When to use this

Use before placing multiple sites in a shared Launch project/repository or estimating their combined resource demand. A quoted allowance from another license is not a quota for the target organization.

## What to do

**Documented:** [Launch definitions](https://www.contentstack.com/docs/launch/launch-definitions-and-core-concepts) describe a shared allocation for builds and server execution, measured in GB-hours (memory in GB × hours used). Launch bandwidth counts transfers from origin to CDN on cache misses. Responses served directly from the CDN cache do not count toward it. This allowance is separate from overall Contentstack organization bandwidth. Confirm actual allocations in the applicable Services Description or with a representative.

**Proposed planning procedure:**

1. Record the applicable agreement, measurement period, unit and aggregation level for each resource: organization, project or environment. Separate build time, server execution, origin bandwidth, domains and environments.
2. Confirm hard limits, fair-use treatment, throttling, overage charges and the approval path for increases independently. No hard technical enforcement does not mean there is no entitlement limit or billable usage.
3. Resolve contradictions explicitly, such as an organization-wide allowance described alongside a per-project domain count. Obtain current terms before treating either as a capacity input.
4. Estimate build and runtime GB-hours separately and add them for a shared allocation. Split cache hits from misses and measure bytes fetched from origin, especially after revalidation. Check request rates and timeouts separately. Verify that the intended repository, routing and project arrangement supports both sites; a capacity quotation does not establish deployment compatibility.
5. Keep contractual scope and measured workload together in the decision record. Compare consolidation with separate projects using the same demand assumptions and operational requirements.

## Match bandwidth measurements to the allowance

**Documented December 30, 2026.** The [Traffic Analytics API](https://www.contentstack.com/docs/developers/apis/launch-api/traffic-analytics) summarizes requests, bandwidth and cache hits at the edge. The [Launch usage definitions](https://www.contentstack.com/docs/launch/launch-definitions-and-core-concepts) describe allowance usage in terms of transfers from origin to CDN.

**Proposed.** Use edge traffic and cache-hit metrics to investigate demand. Compare the allowance against the usage figure for origin-to-CDN transfer over the matching period and scope. If only edge totals are available, keep the allowance estimate open until the applicable usage figure and definition can be confirmed.

## Evidence and limits

No license, tenant, invoice or deployment was inspected. This is a planning proposal, not a current quota table or legal interpretation. Conflicting documentation and agreement wording needs confirmation from the responsible commercial/support owner before reliance. No universal multisite compatibility or performance claim follows.
