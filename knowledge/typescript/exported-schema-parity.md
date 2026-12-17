---
title: "Test cross-field rules after exporting a schema"
format: "playbook"
domain: "typescript"
aliases: ["Zod JSON Schema parity", "cross-field validation", "Ajv contract checks"]
evidence_date: "2026-12-15"
reviewed_at: "2026-12-15"
applicability: "Zod 4 producers exporting JSON Schema to a separate validator; select the schema draft and installed Ajv/version explicitly"
provenance: "Official Zod conversion, JSON Schema conditionals and Ajv formats documentation read 2026-12-15; proposed parity procedure, no reproduced parser experiment"
status: "current"
versions: []
---

# Test cross-field rules after exporting a schema

## When to use this

Use when a TypeScript parser and another consumer validate the same data through different schema representations. A successful export and one valid example do not establish equivalent acceptance.

## What to do

**Proposed practice:**

1. Identify one authoritative contract, its input/output representation and schema draft. Record parser, exporter and consumer versions; verify their supported draft rather than inferring compatibility from a TypeScript type.
2. Run the same valid and invalid example objects through the producer parser and consumer validator. Include individually valid fields whose combination is invalid. For small enumerations, cover the full cross product.
3. Express required cross-field constraints in schema branches or conditionals supported by the consumer. Generate them from one definition where possible. Retain the parity examples so later exports cannot silently weaken the contract.
4. Keep rules depending on current identity, permission or time in the application and test those decisions separately. Structural validation does not establish authorization or factual correctness.
5. Register required format support explicitly and test invalid values as well as valid examples. Review format implementations for the actual untrusted-input scenario.
6. For event ingestion, also check [validation before projection](../tooling/external-event-validation.md); stripping evidence before cross-field checks can hide contradictions.

## Evidence and limits

**Documented:** [Zod conversion](https://zod.dev/json-schema) describes representation limits, draft selection and input/output conversion. Its default export targets Draft 2020-12 and represents output; not every runtime type has a JSON Schema analogue. This does not establish how every custom refinement exports.

[JSON Schema conditionals](https://json-schema.org/understanding-json-schema/reference/conditionals) describe subschema selection with `if`, `then` and `else`. [Ajv formats](https://ajv.js.org/guide/formats.html) explains that standard formats are supplied separately from Ajv starting with version 7 and require suitability review for untrusted inputs.

No parser comparison or package-version compatibility test was reproduced. The proposed cross-field examples are acceptance design, not a report that any particular export lost a rule.
