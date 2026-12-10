---
title: "Define private capture coverage records"
date: "2026-12-10"
topics: [automatic-knowledge-maintenance]
issues: ['https://github.com/JFusco/brain/issues/530']
---

# Define private capture coverage records

[Issue 530](https://github.com/JFusco/brain/issues/530) promotes a curation lesson about deciding when an individually reviewed capture is fully accounted for. The README section "Account for the whole capture" now names what the private coverage record keeps: the original body hash, a mapping from each useful claim to a published note section as a verified fact, labeled proposal or existing coverage, and a concrete reason for each exclusion. Unreproduced historical outcomes stay private evidence or exclusions and never become proposals. Acceptance still waits for successful publication verification and run completion.

Documentation was chosen over a test or harness check because coverage records are private curator evidence with no runtime format or reader; `inbox resolve` already verifies the merged publication map, and adding a validator would create the approval ledger the curation rules exclude. AGENTS.md keeps a shorter durable rule that points to the README section instead of repeating it. The [maintenance topic](../topics/automatic-knowledge-maintenance.md) records the change.
