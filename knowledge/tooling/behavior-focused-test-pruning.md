---
title: "Prune tests by the behavior they protect"
format: "playbook"
domain: "tooling"
aliases: ["test redundancy", "change detector tests", "DAMP tests"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Proposed test-suite audit; applies only within authorized changes and preserves required project gates"
provenance: "Official Google Software Engineering unit-testing chapter and Testing Blog read 2026-11-02; audit and cost-selection rules proposed, no suite changed; rechecked 2026-12-20"
status: "current"
versions: []
---

# Prune tests by the behavior they protect

## When to use this

Use when tests fail on harmless refactors or repeat coverage without a clear regression contract. A test's age, length or implementation detail alone does not justify deletion.

## What to do

**Documented:** Google's [unit-testing chapter](https://abseil.io/resources/swe-book/html/ch12.html) favors tests that survive internal refactors, public behavior/state assertions, and readable examples whose important values remain visible. Its [change-detector article](https://testing.googleblog.com/2015/01/testing-on-toilet-change-detector-tests.html) explains how assertions that merely repeat implementation can obstruct change.

**Proposed audit:**

1. Name the concrete behavior or contract a test protects, the realistic break that should fail it, and the surviving test before removing or merging anything. Keep it when coverage cannot be demonstrated.
2. Prefer a cheaper test only when it exercises the same failure behavior. Unit and integration cases can protect different boundaries despite similar assertions. Keep distinct fault cases even when they reach one throw site; table-drive only genuinely equivalent inputs.
3. Review literal echoes, internal call-order assertions, unstable exact counts and wording/source regex checks for independent value. Derive counts from the tested artifact where appropriate. Preserve source-shape tests when that shape is an intentional integration, privacy or workflow contract; do not delete them by category.
4. Share lifecycle setup and cleanup while keeping behavior-specific inputs and expectations readable. Remove orphaned helpers/fixtures only after confirming no remaining consumer. Retain required quality gates and record what still catches each removed regression.

## Prove the intended refusal

**Documented, checked November 6, 2026:** [Node 24.14.0 assertions](https://github.com/nodejs/node/blob/v24.14.0/doc/api/assert.md#assertthrowsfn-error-message) accept error validators for `assert.throws` and `assert.rejects`; omitting one accepts an unrelated failure. Match a meaningful code, name, message pattern or validation predicate. A bare `Error` class usually does not identify the guard. A RegExp used directly as the validator tests the stringified error, including its name; a validation object's message pattern matches the message property. Choose anchors for the actual target rather than banning anchors universally.

**Documented, checked December 20, 2026:** The [same release’s rejection reference](https://raw.githubusercontent.com/nodejs/node/v24.14.0/doc/api/assert.md) says that when a callback passed to `assert.rejects` throws synchronously or returns a non-promise, the validator is skipped and the assertion returns a rejected promise. **Proposed:** use `assert.throws` for a synchronous guard and await `assert.rejects` when the contract promises a rejection.

**Proposed audit:** temporarily capture the actual errors behind ambiguous assertions, using a local validator or reversible codemod, then replace the diagnostic code with deliberate matchers. For invalid-case tables, keep a case per meaningful guard clause even when messages coincide. Ensure fixtures pass earlier path, schema, seal and ownership checks so they reach the refusal being claimed. In an isolated authorized change, briefly remove the target clause and confirm the test fails, then restore the source exactly. This is focused mutation evidence, not permission to alter live guards. Retain critical slow tests; use [profiling and controlled clocks](node-test-performance.md) for avoidable cost.

## Match the check to the reported defect

**Proposed defect check:** Give the triggering input or action, the incorrect result and the expected result. Identify the assertion that would fail on the original behavior. When practical, run the same case against the original and corrected revisions and keep an unrelated passing case as a comparison. A passing empty-input check can reach the same function without exercising the failing valid-input branch. At review, explain how the cited check reaches the changed path. If the evidence stops at source inspection, state which assertion or permission is missing.

## Evidence and limits

The audit and cheapest-equivalent-test rules have not been measured for defect escape. No tests were deleted or altered here, and the note authorizes no change to a consuming project's test policy. Coverage percentages or a passing suite alone do not prove redundancy; mutation testing and coverage-tool configuration remain separate scope.
