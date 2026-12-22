---
title: "CMS field vocabulary"
---

# CMS field vocabulary

Brain reads the published `cms-field-vocabulary` package as structured reference
data, pinned in the [manifest](../../package.json) and [pnpm lockfile](../../pnpm-lock.yaml). The package remains the
owner of native field definitions, value shapes and rendering operations; Brain's
notes hold separate practical modeling guidance. Tables are not mirrored into
notes or official catalogs.

[`lookup --cms-profile <exact-id>`](../../README.md#cms-field-vocabulary) explicitly opts into one product/version/surface
profile. `vocabulary profiles` lists available profiles. Results retain canonical
field identity, documented/undocumented claim status, official URLs and locators,
package version, catalog hash and source-lock digest. Wrong domains, unavailable
packages, unknown profiles and known SDK version conflicts fail explicitly.
Explicit selection alone does not prove application compatibility. Raw rendering
operations keep their authority and selection predicates; this integration does
not apply consumer policy or resolve branch selections.

Lookup reads bounded installed JSON without executing package code or requesting
npm metadata. The dependency's catalog and manifests remain in ignored
`node_modules/`. Ordinary lookup omits the vocabulary. `--fetch` continues to fetch
selected ordinary documentation pages, without revalidating field evidence.

A newly claimed local nightly run performs an [advisory npm release check](../../scripts/lib/branch/packages/releases.mjs). The
private receipt retains the result; `maintenance status` reports it. Successful
checks have a 24-hour window and failures back off for one hour while preserving
the last good observation and last failure. A detected release never changes the
pin or expands routine catalog PR scope. Upgrading is an ordinary code change.

Implementation and local evidence are recorded in the
[integration journal](../journal/2026-10-21-cms-field-vocabulary.md).

## Dependency maintenance decision, 2026-11-08

Disable the competing Renovate merge path; The Office alone merges dependency updates, including retained Dependabot PRs. Authenticate numeric Pin Courier metadata exceptions and retain conventional message checks. See the [implementation journal](../journal/2026-11-08-dependency-maintenance-policy.md) for the verification boundary.
