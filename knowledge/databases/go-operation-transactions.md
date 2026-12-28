---
title: "Keep related Go database changes in one transaction"
format: "playbook"
domain: "databases"
aliases: ["Go sql.Tx", "transaction ownership", "dependent database writes"]
evidence_date: "2026-12-28"
applicability: "Go database/sql operations with checks and dependent writes. Isolation, cancellation and locking depend on the selected driver and database."
provenance: "Go transaction, cancellation and error-handling documentation read 2026-12-28. Transaction ownership and verification procedure proposed."
status: "current"
versions: []
reviewed_at: "2026-12-28"
---

# Keep related Go database changes in one transaction

## When to use this

Use this when one operation checks a permission or lifecycle rule and then changes several records, advances a cursor or deletes related rows.

## What to do

1. **Proposed:** put transaction ownership in the package responsible for the operation's consistency. Accept and propagate the caller's context, start the transaction with `BeginTx`, and defer rollback. Give private helpers the same transaction for the checks and all dependent writes. Keep CLI prompts and formatting outside that transaction. The [Go transaction guide](https://go.dev/doc/database/execute-transactions) explains why mixing `sql.DB` calls into a transaction can give inconsistent results or deadlock.
2. **Proposed:** return success after `Commit` succeeds. Classify expected errors at the caller boundary and report only the details it needs. Wrap an error with `%w` when its identity is part of the caller's supported checks, as described in [Go's error handling guide](https://go.dev/blog/go1.13-errors). Follow [Go's cancellation guidance](https://go.dev/doc/database/cancel-operations) when passing deadlines to database operations. Verify that the selected driver and transaction isolation enforce the invariant under contention.
3. **Proposed:** use the real driver to exercise failure between two writes, cancellation and a competing writer. Reopen the database and compare the durable state with the expected last committed state. A mock can test branch decisions, while persistence and contention need independent evidence. Use [SQLite connection guidance](sqlite-connection-contracts.md) for file-backed SQLite and journal mode decisions.

## Evidence and limits

The Go references document usage of `sql.Tx` and context cancellation. This procedure makes no claim about crash durability, conflict behavior, or exact isolation for a particular driver. Test those properties under the deployment conditions that require them.
