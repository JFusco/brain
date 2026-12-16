---
title: "Validate external events before projecting summaries"
format: "playbook"
domain: "tooling"
aliases: ["event alias validation", "standalone Ajv", "privacy projection"]
evidence_date: "2026-12-16"
reviewed_at: "2026-12-16"
applicability: "Short-lived Node integrations consuming versioned JSON events; Zod 4 and Ajv standalone concepts require installed-version and packaging checks"
provenance: "Official Ajv standalone and data-modification guides, Zod object documentation, SQLite transactions and Node 24 child-process lifecycle read 2026-12-16; proposed ingestion, distribution and delivery checks"
status: "current"
versions: []
---

# Validate external events before projecting summaries

## When to use this

Use when an integration receives external events and emits a small privacy-filtered summary. Keep ingestion decisions independent from the logic that decides whether the underlying task succeeded.

## What to do

**Proposed practice:**

1. Select one schema authority for the producer contract. Preserve distinctions between absent and null fields. Validate structure without automatic type coercion, default insertion or destructive removal of fields needed for policy checks.
2. Compare aliases, identities and disqualifying flags on the original input before producing an allowlisted summary. Individually valid enum values can still contradict one another; use explicit pair rules and [cross-field parity checks](../typescript/exported-schema-parity.md).
3. Ignore a new optional field only when its semantics are irrelevant to the supported contract. Report unknown event kinds and incompatible identities with content-free reasons. Do not log raw payloads or detailed errors containing input values.
4. Consider build-time validator generation for short-lived processes. Measure imports, compilation and validation separately in a fresh process before claiming a startup improvement.
5. Verify generated-validator parity with the source schema using representative valid, invalid, missing, null and contradictory inputs. Test the exact distributable without access to development dependencies. Inspect generated imports and include required runtime modules or bundle them. Preserve the producer's constraints: do not replace a length rule with a narrower identifier pattern merely to avoid an import.
6. Keep delivery monitoring separate. A validator can decide only about received input; successful validation and precompilation cannot establish that every event arrived.

## Measure delivery stages separately

**Proposed practice:** record content-free counts and durations for dispatch, command entry, validation, authorization, committed persistence and downstream receipt. Keep the first interaction after launch separate from warm interactions. Reopen a disposable destination to check that an accepted event persisted; inspect the downstream consumer separately. A host response, validator pass or child exit does not establish the whole chain.

**Documented:** [SQLite transactions](https://sqlite.org/lang_transaction.html) distinguish statements inside an explicit transaction from successful COMMIT; COMMIT can fail with BUSY while the transaction remains active. Node's [child-process close event](https://nodejs.org/download/release/latest-v24.x/docs/api/child_process.html#event-close) reports process termination and closed standard streams. It does not acknowledge application-level persistence or downstream receipt. Use [event attribution](hook-event-attribution.md) to keep conversation scope and input origin distinct from these stage counts.

## Evidence and limits

**Documented:** [Ajv's modification guide](https://ajv.js.org/guide/modifying-data.html) distinguishes property removal, defaults and type coercion from pure validation; these options can make results depend on evaluation order. [Zod objects](https://zod.dev/api#objects) strip unknown keys from parsed output by default, so preserve the original input until needed checks finish.

[Ajv standalone validation](https://ajv.js.org/standalone.html) supports generation at build time and describes configuration, keyword/format limits and bundling for isolated functions. Standalone output is not automatically dependency-free for every schema.

No synthetic-case counts, generated-import experiment, speedup or live delivery result is claimed. These are proposed checks; validate exact versions, module format and the receiving host before relying on them.
