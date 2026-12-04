---
title: "Preserve component meaning when preparing design context"
domain: "frontend"
aliases: ["Code Connect", "component identity", "Figma reuse"]
evidence_date: "2026-10-21"
reviewed_at: "2026-10-21"
status: "current"
versions: []
applicability: "Planning Figma and implementation reuse; actual framework, available Code Connect connection and component API must be checked"
provenance: "Rolling official Figma Code Connect and MCP best-practice pages read 2026-10-21; sanitized proposed practices; no registered revision or native reconstruction proof"
---

# Preserve component meaning when preparing design context

## When to use this

Use this when mapping Figma instances to existing application components or adapting a localized/responsive design. First agree on the [source and acceptance contract](match-evidence-to-claim.md).

## What to do

**Documented:** [Code Connect integration](https://developers.figma.com/docs/figma-mcp-server/code-connect-integration/) can supply component properties, implementation imports, snippets and instructions. Availability depends on the connection, framework and account access; CLI and UI connections provide different detail.

**Proposed:** compare the actual export/API, supported props, variants, instance relationships and assets. Display names or screenshot similarity alone cannot establish the correct reusable component. Pilot a connection on one frequent component and check actual reuse before expanding mappings; publishing a mapping does not prove generated output quality.

**Documented:** [Figma MCP best practices](https://help.figma.com/hc/en-us/articles/34855090823063-MCP-server-best-practices) recommends components, variables, Auto Layout and descriptive structure. **Proposed:** preserve tokens, real assets and responsive intent; check included states and translated wrapping. Do not duplicate a master solely to accommodate wrapping. Verify settled values after changes; a successful setter is not persistence evidence. Stop and resolve uncertain ownership or lineage before replacing structure.

## Organize responsive context without replacing identity

**Documented, checked December 4, 2026:** [Figma sections](https://help.figma.com/hc/en-us/articles/9771500257687-Organize-your-canvas-with-sections) group related canvas content, support links to a design grouping and can be marked ready for development. Sections can contain other sections and layer types, but cannot sit inside frames or groups. [Figma's MCP structure guidance](https://developers.figma.com/docs/figma-mcp-server/structure-figma-file/) recommends reusable components, descriptive names and Auto Layout.

**Proposed organization:** reserve pages for major destinations such as an overview, styles, primitives, modules, templates or an archive when that scale warrants them. Within a destination, use named sections for related families and keep desktop/mobile frames together with clear viewport labels. The taxonomy is optional; avoid adding empty levels solely to match an example. Provide direct section/frame links for handoff.

**Proposed preservation check:** move existing components, instances and frames where the editor supports it instead of rebuilding them just to reorganize the canvas. Before and after, compare node identities, instance relationships, variant/property configuration, direct-link targets and visual layout. Stop if a relationship or link changes unexpectedly. Organization alone proves neither responsive behavior nor preservation; read back the actual result.

**Documented prerequisite for text edits:** the [Plugin API text guide](https://developers.figma.com/docs/plugins/working-with-text/) requires loading the relevant fonts before changes that alter text rendering, with mixed-font handling and missing-font checks. Apply that prerequisite when an organization script also edits text; it is not evidence that every reparenting operation requires a font load. No native rearrangement or identity-preservation experiment was performed for this addition.

## Evidence and limits

Official pages were read on October 21. These are preparation practices, without a native editing session, installed integration check or Code Connect accuracy benchmark. Geometry equality alone is not a proof of semantic identity. For coordination, see [bounded design preparation](bounded-design-preparation.md).

**Proposed comparison procedure:** when identity is uncertain, compare component/instance relationships, supported properties, assets, layout, ownership and lineage alongside geometry. Define the required equality checks before choosing reconstruction or reuse. Preserve stable identities where supported, and record a failed persistence/readback check rather than calling a non-throwing mutation successful.
