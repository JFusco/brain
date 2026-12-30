---
title: "Choose SQLite connection durability explicitly"
format: "playbook"
domain: "databases"
aliases: ["SQLite synchronous FULL", "node sqlite defaults", "BEGIN IMMEDIATE", "SQLite optimize"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "SQLite WAL contention, attached-file rollback recovery and binding changes. Node API details apply to the cited 24.14.0 source."
provenance: "sqlite-docs@5e088b54752be53171f0b74a47b65d630245b14643436b96b97a1d7f840703cb; nodejs-24-docs@ff36dfdb2741f2c837d57f053c8439266912fb7e2bf91afc9b4a36d23352ec42; SQLite official pages, Node 24.14.0 API source and better-sqlite3 performance guide read 2026-11-06; practices proposed; diagnostic transaction boundary checked against SQLite transactions and Node 24.14.0 isTransaction documentation on 2026-12-16; SQLite transaction, durability and planner guides, Node 24.14.0 release docs and better-sqlite3 performance guide rechecked 2026-12-20; SQLite WAL and ATTACH read 2026-12-28 for proposed two-process checks"
status: "current"
versions: []
---

# Choose SQLite connection durability explicitly

## When to use this

Use when a local service records intent before a remote mutation, keeps connections open, or changes SQLite bindings. Decide what must survive a lost commit before choosing performance settings.

## What to do

1. **Documented:** in WAL mode, [NORMAL preserves consistency but can lose recent commits after power loss or an operating-system crash](https://sqlite.org/pragma.html#pragma_synchronous). [WAL synchronization](https://sqlite.org/wal.html#performance_considerations) differs between FULL commits and NORMAL checkpoints. **Proposed:** use explicit `synchronous=FULL` when losing a committed intent could cause an unsafe resend. Verify the filesystem/storage honors synchronization. This does not atomically commit a remote effect or provide exactly-once delivery; retain provider reconciliation. NORMAL may fit recomputable or safely retryable data.
2. **Proposed:** record and read back `journal_mode`, `synchronous`, busy timeout, foreign-key enforcement and relevant compile options per connection after binding/build upgrades. The [better-sqlite3 distribution](https://github.com/WiseLibs/better-sqlite3/blob/master/docs/performance.md#a-note-about-durability) documents WAL NORMAL as its compile default. Do not assume another binding shares it. Reduce oversized checkpoint writes before weakening required durability; use the separate [immutable-checkpoint design](sqlite-immutable-checkpoints.md).
3. **Documented Node boundary:** the [24.14.0 API source](https://github.com/nodejs/node/blob/v24.14.0/doc/api/sqlite.md) documents `DatabaseSync` busy `timeout` default 0, foreign-key enforcement default true and defensive mode default true from 24.14.0. That version labels `node:sqlite` active development. It exposes `exec`, `isTransaction`, `createTagStore()` and `backup()`; it does not document the better-sqlite3 `transaction()` helper. **Proposed:** select explicit connection options and cache hot prepared statements deliberately. Recheck availability and API stability for the installed release.
4. **Documented:** [deferred read-to-write upgrades can fail](https://sqlite.org/lang_transaction.html); WAL has a specific [BUSY_SNAPSHOT case](https://sqlite.org/rescode.html#busy_snapshot). `SQLITE_BUSY_SNAPSHOT` means a competing write made the original read obsolete. Waiting longer cannot refresh that snapshot. A [busy handler may be skipped to avoid deadlock](https://sqlite.org/c3ref/busy_handler.html). **Proposed:** for known write transactions, consider short `BEGIN IMMEDIATE` units, with provider/network calls outside. If IMMEDIATE returns BUSY before work begins, bound retries. For a stale snapshot, end the stale transaction and read again before deciding whether a write is still appropriate. For synchronous wrappers, reject returned promises and preserve rollback handling rather than allowing asynchronous work to outlive the transaction.
5. **Proposed:** Choose planner maintenance based on connection lifetime. Measure its benefit on the actual workload.

## Keep diagnostic reads from reserving the writer

**Documented, checked December 16, 2026:** [BEGIN IMMEDIATE](https://sqlite.org/lang_transaction.html) starts a write transaction immediately, even if the caller then only reads. SQLite permits one writer at a time. The Node [24.14.0 `isTransaction` property](https://nodejs.org/download/release/v24.14.0/docs/api/sqlite.html#databaseistransaction) reports whether that connection is currently in a transaction; it does not establish whether an earlier operation committed.

**Proposed practice:** trace the wrapper around a status query before using it to observe a live event. Keep diagnostic reads outside the critical interval, or use a read-only snapshot where authorization, expiry and consistency allow. Test with two connections and actual contention. Timing overlap alone is insufficient to attribute missing data to a lock.

Distinguish a refused reservation before work begins from a later error after effects may have started. For an operation still valid after a delay, bound reservation attempts and revalidate authority, destination and event order before proceeding. Do not replay an entire operation merely because an error is named BUSY; reconcile any potentially completed effects first. This is a proposed retry boundary, not a universal recovery algorithm.

## Where guidance differs

**Documented:** [SQLite recommends `PRAGMA optimize=0x10002` on opening long-lived connections](https://sqlite.org/pragma.html#pragma_optimize), then `PRAGMA optimize` periodically. For short-lived connections the guide recommends `PRAGMA optimize` just before close. For both connection lifetimes, SQLite recommends `PRAGMA optimize` after schema changes, especially `CREATE INDEX`.

## Exercise contention and attached-file recovery

**Documented:** [WAL](https://sqlite.org/wal.html) allows concurrent readers and one writer at a time. All participating processes must run on the same host with storage that supports SQLite's shared-memory coordination. WAL gives transaction atomicity within each attached file. For a transaction that needs crash atomicity across [attached databases](https://sqlite.org/lang_attach.html), use a file-backed main database and file-backed rollback journals with synchronization enabled for every updated database. The [super-journal requirements](https://sqlite.org/tempfiles.html#super_journal_files) exclude databases using `journal_mode` of `OFF`, `MEMORY` or `WAL`, or `synchronous=OFF`. **Proposed:** read back these settings per database and validate the storage's synchronization behavior before relying on cross-file recovery.

**Documented:** SQLite lists the [WAL-reset fix](https://sqlite.org/wal.html#the_wal_reset_bug) in 3.51.3 and later, with backports in 3.50.7 and 3.44.6. The upstream [Node 24.14.0 source](https://raw.githubusercontent.com/nodejs/node/v24.14.0/deps/sqlite/sqlite3.h) bundles SQLite 3.51.2. The Node reference above establishes binding API behavior. **Proposed:** verify the linked SQLite version and build provenance to establish that the runtime includes the fix before using the concurrent WAL procedure.

**Proposed:** Test separate processes when the deployment uses separate tool servers. Hold an uncommitted write, check the view from the second process, and observe writes with both short and long overlap. Bound waits and classify a busy result according to whether the operation is safe to try again. Compare stable request identity and content before retrying. Test a failed operation or writer exit by reopening and verifying the last committed state. For generation-based updates, race two conditional writes against the same generation and assert one winner. A disposable process-exit fixture covers a different failure from host power loss during a multi-file commit.

## Evidence and limits

The December 16 review covered diagnostic reads. The December 20 review also checked connection defaults and tuning against the linked guides. No power-loss, cross-process contention, binding comparison or planner benchmark was performed. Query the effective settings on the deployed SQLite build. Keep the [consistent backup/replay procedure](sqlite-backup-for-replay.md) separate from connection tuning.
