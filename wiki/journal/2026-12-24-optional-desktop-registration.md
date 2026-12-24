---
topics: [project-memory-hook-verification]
plans: [2026-12-24-validate-an-optional-desktop-draft-registration-db1136b6b3.md]
---

# Check the optional private draft connection

The previous Desktop validator could recognize only the two saved-task connections. The [registration check](../../scripts/lib/branch/check/memory-desktop-registration.mjs) now recognizes a single additional connection when an independent approval covers that exact layout. The old registration still works with its original approval.

[Disposable checks](../../tests/memory-desktop-drafts.test.mjs) cover mixed approvals, changed commands, permissions and substitutions during signature verification. The [plan](../plans/2026-12-24-validate-an-optional-desktop-draft-registration-db1136b6b3.md) and [verification rules](../topics/project-memory-hook-verification.md) separate checkout validation from live delivery. No change to a local client is part of this check.
