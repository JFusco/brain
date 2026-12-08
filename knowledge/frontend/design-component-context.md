---
title: "Preserve component meaning when preparing design context"
domain: "frontend"
aliases: ["Code Connect", "component identity", "Figma reuse"]
evidence_date: "2026-12-05"
reviewed_at: "2026-12-05"
status: "current"
versions: []
applicability: "Planning Figma and implementation reuse; actual framework, available Code Connect connection and component API must be checked"
provenance: "figma-developer-docs@2d5605cca69aee5fdb695e090f7b47c18efc4d9c8100044dd38f9cb7d75751f8; current Figma MCP, Code Connect, Plugin API and linked Help pages checked 2026-12-05; December 8 additions checked against official asset documentation and semantic-variable guidance; proposed verification procedures, no native editing proof"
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

## Verify variable and resizing contracts before handoff

**Documented:** Figma's [skill guidance](https://developers.figma.com/docs/figma-mcp-server/create-skills/) recommends trying its provided skills before adding custom workflows. Choose instructions for the actual canvas, design-system or code-generation operation; installation and permissions remain a separate project decision.

**Documented:** [variable settings](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections) support property scopes, including font size and line height, and platform-specific code syntax. Web syntax appears in Dev Mode snippets; a syntax name is not evidence that an application defines that CSS variable. The [MCP variable tool](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/#get_variable_defs) returns variables and styles used in the selection.

**Proposed verification:**

1. Compare variable names, modes, values, property scopes and Web syntax with the intended implementation. Mark new identifiers as a proposed contract until their implementation is verified; retain project-specific mappings in the project's handoff.
2. Check text styles and actual bound properties separately from their visual appearance. Compare the resulting font size and line-height mode/value with the source. Preserve automatic line height when that is the intended source behavior; do not invent an explicit number merely to add a binding. Check metrics after any binding change.
3. Request variables for the exact section or frame being handed off, then compare that response with the relevant native styles and bindings. Do not treat a selection response as an inventory of every collection or infer complete typography coverage from a returned color token. This is a proposed completeness check, not a documented tool omission.
4. Resize a disposable instance at the intended narrow and wide widths. Inspect nested captions and links as well as the outer component, including wrapping and text bounds. Compare the default frame before and after a sizing change to catch unintended shifts. Diagnose inner settings before changing a shared master.

**Documented sizing boundary:** [Auto Layout sizing](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma) gives parent frames and child objects their own resizing behavior. Fill container applies to children of Auto Layout frames, while fixed sizing preserves a dimension. **Proposed:** verify each relevant nesting level; a wrapper's Fill setting alone is not a responsive acceptance test.

Only add Code Connect mappings after checking the actual component implementation and API. These are source-supported preparation checks, not a report that bindings were preserved, overflow was repaired, or generated application responsiveness was tested.

## Supply a canonical placement and its intent

**Documented, checked December 8, 2026:** Figma distinguishes [canvas documentation from asset descriptions](https://help.figma.com/hc/en-us/articles/43927294474263-AI-workflows-collection-Use-the-Figma-agent-to-create-design-systems-documentation): examples help people explore a library, while descriptions help agents choose assets. Its [file-structure guidance](https://developers.figma.com/docs/figma-mcp-server/structure-figma-file/) recommends component reuse, annotations and Dev Mode resources. For large designs, [request focused selections](https://developers.figma.com/docs/figma-mcp-server/avoid-large-frames/) instead of one heavy frame.

**Proposed handoff:** link both the canonical master and a real instance in a composed screen. State when to use the asset, which properties callers should edit and behavior its appearance cannot explain. Keep cross-component implementation rules with the destination codebase; attach the relevant design decision to the node. Request one complete module and its image at the same state. A local instance relationship establishes design reuse; claim code reuse only after checking the destination component and public API through the Code Connect verification above.

## Separate semantic tokens from measured geometry

**Documented:** Figma's [component and variable guidance](https://help.figma.com/hc/en-us/articles/38978644498199-AI-workflows-collection-Refine-your-components-and-variables-for-the-Figma-agent) recommends reusable blocks, semantic names and organized variable collections, including colors, spacing, typography and corner radii.

**Proposed decision:** inspect the placed component at its reviewed width. Use a semantic alias for a recurring design decision. Identify one-off intrinsic measurements, optical corrections and calculated offsets as geometry. If fidelity needs variables for those measurements, keep a separate measured-value group with provenance instead of presenting them as shared semantic tokens. Establish intent from repeated usage and code conventions; a high binding percentage measures linkage, not token suitability. Review typography and radii alongside colors and gaps. Verify CSS names in the destination before treating variable code syntax as implemented; the earlier variable-contract checks still apply.

These are proposed preparation practices, not evidence of a native editing experiment or a measured improvement in generated code.

## Evidence and limits

Official pages were re-read on December 5, 2026. These are preparation practices, without a native editing session, installed integration check or Code Connect accuracy benchmark. Geometry equality alone is not a proof of semantic identity. For coordination, see [bounded design preparation](bounded-design-preparation.md).

**Proposed comparison procedure:** when identity is uncertain, compare component/instance relationships, supported properties, assets, layout, ownership and lineage alongside geometry. Define the required equality checks before choosing reconstruction or reuse. Preserve stable identities where supported, and record a failed persistence/readback check rather than calling a non-throwing mutation successful.
