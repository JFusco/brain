---
title: "Retired GitHub-hosted maintenance"
aliases: ["hosted maintenance", "cloud link investigation", "GitHub-hosted official maintenance"]
---

# Retired GitHub-hosted maintenance

The Office dispatches [local maintenance](automatic-knowledge-maintenance.md) on the Mac. **Brain weekly reference health** and **Brain catalog sync** are disabled. Leave them disabled. [Wiki integrity](../../.github/workflows/wiki-check.yml) still checks pull requests.

## How to interpret older runs

The [hosted design](../journal/2026-10-18-hosted-maintenance.md) separated reference preparation, investigation and publication. A verifier checked the same run and attempt. The investigator had no write access. Private captures stayed local. A manual run proved only that attempt, and a run without warnings did not exercise repairs.

Two failures explain the historical safeguards.

- [Artifact permissions](../journal/2026-10-18-hosted-artifact-permissions.md) had to be restored after transfer so the normal private-storage checks could run.
- [State handoff](../journal/2026-10-18-hosted-state-handoff.md) had to preserve preparation observations and retry deadlines through publication. An empty writer checkout could otherwise lose evidence of a failed request.

The [catalog migration](../journal/2026-10-18-simplification-phase-3.md) retired that pipeline, its [warning investigator](link-warning-investigation.md) and the separate watch. The weekly check that briefly followed was also superseded when [refresh and verification moved back to the Mac](../journal/2026-10-19-local-nightly-maintenance.md).

For retention limits and the original retry rules, consult the [archived workflow description](https://github.com/JFusco/brain/blob/8c8c8d357a420c1d7f8d153e24e63a6b38ea9131/wiki/topics/hosted-maintenance.md). For a current failure, follow the [local maintenance procedure](../../README.md#maintenance).
