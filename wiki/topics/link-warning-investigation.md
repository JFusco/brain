---
title: "Interpreting link warnings"
aliases: ["link warning repair", "recurring link warnings", "daily link warning investigation"]
---

# Interpreting link warnings

Start with `node scripts/brain.mjs links status` and the [local maintenance procedure](../../README.md#maintenance). The [checker](../../scripts/lib/tree/links/check.mjs) samples 24 links by default, up to 100. [Classifications](../../scripts/lib/branch/links/classify.mjs) apply only to observed links. A failed index refresh can leave the last good catalog intact.

| Observation | What to do |
| --- | --- |
| Access denied, rate limited or unreachable | Keep the warning and respect backoff. If a browser can read the page, record the browser result separately. |
| First 404 | Keep the suspected failure. A second consecutive 404 at least a day later confirms it. A 410 is immediately dead. |
| Redirect or changed content | Verify the destination, product, version and claim before changing a reference. |
| Confirmed dead registration | Find an authoritative replacement. Use a separate issue-linked registry PR, run `official sync <id>` and `check`, then stop for review. |

Once due, `node scripts/brain.mjs links check --retry-failures --limit 25` samples eligible warnings. A healthy or redirected observation can clear a link warning. The curator still has to check any affected technical guidance. Preserve previous attempts and the last good catalog.

## Why old reports mention an investigator

The [original procedure](../journal/2026-10-18-daily-link-investigation.md) grouped repeated observations and limited automatic repair proposals. The [hosted implementation](hosted-maintenance.md) separated investigation from publication. [Phase 3](../journal/2026-10-18-simplification-phase-3.md) removed automatic repairs. The subsequent weekly issue workflow is disabled too.

See the [archived investigation rules](https://github.com/JFusco/brain/blob/8c8c8d357a420c1d7f8d153e24e63a6b38ea9131/wiki/topics/link-warning-investigation.md) for old disposition names and reporting limits. Today's [nightly publication gate](../../README.md#nightly-publication-gate) keeps registry edits outside routine catalog refreshes.
