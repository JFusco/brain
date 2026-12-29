---
title: "Separate agent results from disclosure and save authority"
format: "playbook"
domain: "tooling"
aliases: ["cancelled run output", "private tool disclosure", "terminal save permission"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Proposed controls for integrations sharing tool endpoints or persisting agent suggestions; Grok Agents Window examples are rolling contracts, and MCP statelessness refers to revision 2026-07-28"
provenance: "mcp-docs@e1d50996433b694beb8ce4294952e83c42a66953976c69f024e0e6b4816ac1f0; official MCP base protocol and Grok Agents Window hooks, router and TypeScript SDK references read 2026-12-20; GitHub check-run reference read 2026-12-28 for commit identity; final-record comparison proposed"
status: "current"
versions: []
---

# Separate agent results from disclosure and save authority

## When to use this

Use when multiple conversations can reach one tool endpoint, or an application can save a model's proposed content. A plausible reply, a correlation identifier and successful tool execution establish different facts from permission to read private data or commit a change.

## What to do

### Check disclosure permission before private lookup

**Proposed practice:** keep shared endpoints free of private inputs unless their exact recipient and disclosure scope are independently authorized. Where policy restricts private lookup by provider and primary conversation, establish both from trusted host evidence before lookup. Treat unknown identities and routing labels as unresolved, including when validating a previously saved grant. Support grant withdrawal. Return no private content and explicitly identify an incomplete result when required evidence is missing.

Use conversation and call identifiers for correlation, not as permission by themselves. Test unresolved values in each identity field and after permission was granted; an allowlist at grant creation alone does not protect later use. Preserve uncertainty when the host cannot establish the serving provider.

### Bind saves to the exact completed run

**Proposed practice:** keep write proposals on a private return path controlled by the launcher. Bind the destination, recipient and expected revision before launch. Accept only an allowlisted content shape from generated output; reject an extra destination field rather than letting the model redirect the save.

Require an authenticated successful terminal outcome for that exact run, then recheck authorization and revision at commit. Record each terminal attempt once, including cancellation and failure, so a replay cannot create another write. Design the terminal record and save atomically where required; this recommendation does not itself supply crash or cross-process safety. Use the application's existing [event validation](external-event-validation.md) and [durable ownership](agent-workflow-concurrency.md) mechanisms.

### Test status independently from convincing text

**Proposed practice:** feed identical content proposals through completed and cancelled terminal cases. Expect only the authorized completed case to advance the destination once. Also test failure, repeated completion, stale revision, changed recipient, an unexpected destination field and a revoked grant. Inspect actual persistence independently from the model's wording. Synthetic events test application decisions; verify live event authenticity separately.

### Compare a review summary with its final record

**Proposed:** When a review can authorize delivery, identify the accepted final stage for that review type. Verify the final run, revision and target before using a mutable summary. Validate both records and compare the stable finding IDs, the reported problems and their dispositions. Treat missing or unreadable evidence as unknown. Hold the decision for reconciliation when records disagree, including when a summary is empty or every finding is dismissed. GitHub's [check-run reference](https://docs.github.com/en/rest/checks/runs) illustrates separately identifiable checks tied to a commit; the choice of authoritative review record is application policy.

**Proposed verification:** Keep a final record with an accepted finding and replace only the summary, first with an empty list and then with a dismissed list. Require both altered cases to fail. Include two positive controls with matching empty and matching all-dismissed records. This checks the shortcut when one record changes. Independent provenance and access controls govern whether multiple records can be changed together.

## Documented mechanisms and limits

The [MCP 2026-07-28 base protocol](https://modelcontextprotocol.io/specification/2026-07-28/basic#statelessness) requires requests to carry their processing context and anticipates different conversations sharing servers. A connection is therefore insufficient evidence of conversation identity.

[Grok Agents Window postToolUse](https://docs.grok.com/build/agents-window/hooks#posttooluse) runs after successful execution and supports replacing model-visible MCP output on supported surfaces. Its cloud HTTP MCP restrictions explicitly exclude that replacement. A late result change cannot prevent the earlier endpoint from receiving arguments or executing the call.

The [router reference](https://docs.grok.com/build/agents-window/cursor-router) exposes `auto-smart` as a routing selection, not a fixed serving-model identity. The [TypeScript SDK](https://docs.grok.com/build/agents-window/sdk/typescript) distinguishes `finished`, `error` and `cancelled` run results and retains partial assistant output after cancellation. Check the installed SDK's local/cloud lifecycle and identity fields rather than inferring success from text or from a tool-completion event.

No live provider identification, disclosure, save, cancellation, race or crash-recovery experiment was performed here. These controls and negative cases are proposals, not reports of a validated implementation. Hook contracts do not supply the application's authorization policy.
