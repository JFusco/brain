---
title: "Snapshot SQLite safely before an isolated replay"
format: "playbook"
domain: "databases"
aliases: ["SQLite WAL backup", "better-sqlite3 backup", "isolated replay"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "SQLite online backup and current better-sqlite3 API documentation; filesystem and application coordination require project-specific checks"
provenance: "sqlite-docs@5e088b54752be53171f0b74a47b65d630245b14643436b96b97a1d7f840703cb; SQLite online backup/WAL and better-sqlite3 API pages read 2026-11-02; replay procedure proposed, historical timings omitted; SQLite backup and WAL, better-sqlite3 API and Apple cp manual source checked 2026-12-20"
status: "current"
versions: []
---

# Snapshot SQLite safely before an isolated replay

## When to use this

Use when profiling or replaying a local SQLite workload while its original database may still have a writer. An authorized experimental copy must be isolated from the live writer's coordination and external effects.

## What to do

**Documented:** SQLite's [online backup API](https://sqlite.org/backup.html) copies a database through SQLite and supports incremental work while other clients continue. With [WAL](https://sqlite.org/wal.html), the WAL file can hold committed changes absent from the main file. Copying only the main file, or independently copying live main/WAL/shared-memory files, does not establish a consistent snapshot.

**Proposed procedure:**

1. Open an authorized source connection read-only when supported and await `db.backup(destination)` using the installed binding's documented API. Select a new destination because the SQLite backup API replaces existing destination contents. Treat a rejected promise as failure. The [better-sqlite3 API](https://github.com/WiseLibs/better-sqlite3/blob/master/docs/api.md) documents that changes made through the source connection are included while writes through a different connection restart the backup. Continuous writes can prevent completion. Do not assume an invocation-time snapshot. Record completion time and the application revision/state actually captured.
2. Keep a pristine copy; run each experiment on a fresh clone. Copy-on-write can reduce copying cost where supported, but does not replace SQLite-consistent backup or effect isolation. For surrounding non-database files, [Apple's cp manual](https://raw.githubusercontent.com/apple-oss-distributions/file_cmds/main/cp/cp.1) documents recursive copying with `-R` and cloning with `-c`. Across filesystems or when the destination lacks clone support, `-c` falls back to copying. Check free space and the installed manual first. Keep the live database on the backup-API route.
3. Isolate leases, lock registries, state directories and output paths outside the database, and disable unauthorized remote effects. A replay must never acquire the live writer's lease. Confirm the application supports the selected isolation controls.
4. If referenced inputs moved, reconcile only the necessary references on the experimental copy from retained evidence. Compare the entire replay output and its canonical fingerprint with the intended baseline before trusting timings. Do not alter the live source to make a replay match.

## Evidence and limits

No backup or replay was performed during curation. Backup consistency does not by itself identify the historical application state desired for a replay; moved references and external files require their own evidence. Use [immutable checkpoint guidance](sqlite-immutable-checkpoints.md) separately when changing what is stored.
