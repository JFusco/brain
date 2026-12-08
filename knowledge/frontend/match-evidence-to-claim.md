---
title: "Match UI evidence to the acceptance claim"
domain: "frontend"
aliases: ["visual review evidence","migration acceptance","evidence limits"]
evidence_date: "2026-12-08"
reviewed_at: "2026-12-08"
status: "current"
applicability: "UI and migration reviews; visual fidelity, interaction and accessibility claims require different evidence"
provenance: "figma-developer-docs@2d5605cca69aee5fdb695e090f7b47c18efc4d9c8100044dd38f9cb7d75751f8; official responsibility and tool references checked 2026-12-08; review procedures are proposed practices"
---

# Match UI evidence to the acceptance claim

## When to use this

Use this when reporting visual fidelity, UI behavior, accessibility observations, or coverage of a migration sample.

## What to do

Name the page, relevant state, viewport, source revision, and observed result. Keep fixture observations separate from observations against the actual application or CMS. Retain blocked or incomplete observations rather than reporting them as passed.

Distinguish a structurally valid evidence record from a correct visual or functional conclusion. A receipt showing that screenshots and source files match their recorded hashes establishes record integrity; it does not establish that a person correctly judged the page.

For sampled work, state which page families and interaction states were covered and which remain. Select specimens for the engineering question. Do not turn a purposive sample into a claim that every page or user journey works.

## Bind the source before generating

**Proposed practice:** for design-to-code or code-to-design work, identify the authoritative revision, selected frames/components, variants, locales, widths and behavioral states. Record whether exact reproduction, authorized normalization or new design is intended. Supplied designs do not themselves authorize editing or rebuilding them; completed code used as input needs its own identified baseline.

The [official Figma responsibility page](https://developers.figma.com/docs/figma-mcp-server/mcp-vs-agent/) distinguishes structured context supplied by MCP from the final implementation written and adapted by the agent. Receiving context does not establish delivered quality. Keep source checks, rendered comparison, supported interaction and any library publication/import as separate acceptance observations. A screenshot does not demonstrate keyboard behavior or prototype playback. Component reuse and shared-document work have [separate preparation guidance](design-component-context.md).

## Check rendered content inside export bounds

**Documented:** Figma's [tool reference](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/) separates structured design context from selection screenshots and downloadable exports. A returned node or export region does not itself establish visual completeness.

**Proposed procedure for nested components and long responsive screens:**

1. Compare the actual placed instance, its exported region and the browser crop at the same state, width and scale. Inspect recognizable content inside the bounds: labels, vector glyphs and images, not just the outer rectangle.
2. For native-resolution tiles, retain the original node, crop origin, scale and bounds of each tile. Check coverage and rendered pixels across adjacent tile boundaries. Correct dimensions alone cannot establish that nested content is present.
3. If an export omits visible content, inspect the native instance directly before changing the artwork. Compare an independent render at the same extent to distinguish an export-path discrepancy from a design defect.

This is a proposed diagnostic procedure. No export defect, universal slice behavior or reproduced rendering outcome is established here. It complements component identity checks rather than replacing them.

## Evidence and limits

This page describes honest reporting boundaries; it supplies neither a visual acceptance checklist nor an accessibility compliance determination. Use the consuming project's actual review contract and applicable standards for those decisions.

The rolling official responsibility and tool references were checked on December 8, 2026. Catalog provenance tracks discovery, not a fixed service version. No target application compatibility or native export experiment is claimed. Source-contract and export checks are proposed practices.

**Proposed source checks:** for supplied-design work, use the approved selection; do not add an old-site comparison or external URL requirement unless the brief calls for it. For code-to-design work, compare against the identified completed implementation. Preserve this direction in the acceptance record so evidence from code-to-design is not presented as proof of the reverse workflow.
