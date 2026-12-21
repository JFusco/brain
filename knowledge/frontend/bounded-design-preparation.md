---
title: "Bound design preparation by stable inputs and ownership"
domain: "frontend"
aliases: ["design delegation", "shared document ownership", "small Figma selections"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
status: "current"
versions: []
applicability: "Proposed coordination for design-to-code or code-to-design work sharing components or a native document; no measured multi-agent speedup"
provenance: "figma-developer-docs@2d5605cca69aee5fdb695e090f7b47c18efc4d9c8100044dd38f9cb7d75751f8; official Figma large-selection guidance read 2026-10-21 without a recorded revision; sanitized coordination proposal; no benchmark; rechecked 2026-12-20"
---

# Bound design preparation by stable inputs and ownership

## When to use this

Use this when deciding whether to divide design preparation among workers while components, variables or source files remain shared.

## What to do

**Documented:** [Figma recommends smaller selections](https://developers.figma.com/docs/figma-mcp-server/avoid-large-frames/) and using `get_metadata` for a lightweight outline before requesting detailed context for needed sections of a large design. Oversized selections can return incomplete results.

**Proposed practice:** assign work only with stable inputs, a bounded independent output, explicit dependencies and ownership. Small selections reduce context; they do not make shared masters independent. Keep one owner for each shared source file and one coordinated mutation queue for a shared native document. Let workers report missing prerequisites instead of inventing IDs.

**Proposed:** record the selected node IDs against the source revision. If the outline lists a required section missing from the detailed response, request that section separately or report the gap. Recheck source/design baselines before integration. Separate read-only diagnosis, preparation and evidence indexing from shared mutations. Reduce stale handoffs and redundant calls before adding workers. Record blocked, integration/rework and native-wait time separately if evaluating throughput. Review a frozen candidate without silently changing the input under review.

## Evidence and limits

The official page establishes selection/context guidance, not a universal single-writer rule or request-serialization guarantee. Ownership and queueing above are proposed coordination practices. Use the target project's actual task contracts. See [component context](design-component-context.md) and [acceptance reporting](match-evidence-to-claim.md).

**Proposed measurement:** delegate only when independent preparation overlaps useful work on the critical path. Record source baseline, owned output and integration dependencies in each handoff. Keep focused author checks, consolidated integration checks and an independent review where the project requires them. Compare blocked, native-wait, integration and rework time before claiming a benefit; fewer calls alone do not establish a faster overall workflow.
