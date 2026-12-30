---
title: "Check Graph client compatibility and shared contracts"
format: "playbook"
domain: "cms/optimizely-saas"
aliases: ["Graph client upgrade", "shared Graph interface", "CMS Contracts"]
evidence_date: "2026-12-30"
reviewed_at: "2026-12-30"
applicability: "Optimizely CMS SaaS and Graph; client packages and releases must be identified separately, including projects using @remkoj/optimizely-graph-client"
provenance: "optimizely-cms-saas-docs@fc05620e77c68bf931646256f6e470984f538ac8f3cd574be2ea4ba3f6bc2cd9; previous CMS index 7c7338f6e661f13cddf64aa2af9a754c099c76c859c9634a7a4cf4c4ea85ff1c; previous CMS index 6a05595c6fc6ffb7d0543ca469f350ba3435ad6a19fab194a5b2584c40cd20e3; optimizely-sdk@446cfe9a4c386f879cc61efe99a52a2a8553362d; CMS and pinned SDK contract guides checked 2026-12-30; previous CMS index ae548b9dfcc952b0ce044cc0331517c2155d9a8da61cacb1b11285231415ac9e; official Create contracts page read 2026-11-09; proposed compatibility and schema-experiment recommendations"
status: "current"
versions: []
---

# Check Graph client compatibility and shared contracts

## When to use this

Use when a SaaS change may affect a Graph client, or several content types need a common query interface. Keep the Graph client, CMS schema and rendering SDK distinct; the [SDK component playbook](sdk-component-contracts.md) covers component props and registration instead.

## What to do

1. **Proposed compatibility check:** inventory the installed client package and version, the target CMS environment and available release guidance. Evaluate applicable warnings against current supported releases, then validate public rendering and CMS preview separately. Record symptoms and changes without assuming an empty page or missing-component message proves a particular client defect. Include this check in SaaS-change monitoring.
2. **Documented contract mechanism:** [Create contracts](https://docs.optimizely.com/cms-saas/docs/create-contracts) describes shared properties across content types and a corresponding Graph schema/query interface. It says to create the properties on the content types before applying the contract in the CMS interface.
3. **Documented SDK behavior:** the [SDK contract guide](https://github.com/episerver/content-js-sdk/blob/446cfe9a4c386f879cc61efe99a52a2a8553362d/docs/guides/contracts.md) defines shared fields with `contract()` and applies them through `extends`. In `contentType()`, a local definition wins over an inherited one. Among contracts, the last one defining that property wins. It replaces the entire property definition, so the winning definition must declare every option it needs. This precedence describes the [pinned SDK source](https://github.com/episerver/content-js-sdk/blob/446cfe9a4c386f879cc61efe99a52a2a8553362d/packages/optimizely-cms-sdk/package.json), which declares `3.2.0-beta.0`. It does not establish how a hosted schema change handles existing values.
4. **Proposed schema pilot:** choose representative development content, compare the effective property definitions after any overrides, including options present only in the previous definitions, apply the candidate contract in an authorized test environment, and inspect the saved values. Query the contract once across two implementing types and compare the shared fields with each type’s own query results. Matching property names alone do not establish compatible definitions or a safe migration. Preserve rollback evidence before broad adoption.

## Evidence and limits

No package upgrade, Graph query or schema experiment was performed. Select a current target from the applicable package/vendor evidence. A version-like documentation URL is not evidence of the tested runtime release. The documented Contract mechanism supports the proposed pilot, not a guarantee that arbitrary existing types can adopt it unchanged.

## Corrections

**2026-12-30.** The earlier guidance named the winner when definitions overlap. The pinned SDK guide also says the winner replaces the complete property definition. The proposed schema pilot now checks for omitted options before applying a contract. This review covers the documented SDK behavior at the pinned revision. The effect of a hosted schema update on existing values remains untested.
