---
title: "Input routes and result authority"
date: "2026-12-20"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-20-curate-input-and-result-authority-guidance-932c29fe90.md]
---

# Input routes and result authority

[Issue 631](https://github.com/JFusco/brain/issues/631) separates a hook receiving the intended input, a reviewer editing a draft, a recipient being authorized for disclosure and a completed run being eligible to save. Those are distinct contracts even when the model returns plausible text.

The [hook attribution note](../../knowledge/tooling/hook-event-attribution.md) gains a pinned Codex input-dispatch example and a proposed same-turn input match. New [editable draft guidance](../../knowledge/tooling/editable-review-drafts.md) keeps reviewer changes outside refreshed evidence. The [result-authority playbook](../../knowledge/tooling/agent-result-authority.md) distinguishes correlation, provider identity, terminal status and permission at commit.

[Capacity recovery](../../knowledge/tooling/review-capacity-recovery.md) is revalidated against current model and context-window references, with input rejection separated from generation stopping at capacity. Other stale signals remain until their own claims are checked.

Primary documentation and versioned source support the stated mechanisms. The procedures remain proposed: no live host integration, disclosure, save, crash recovery or performance improvement is claimed. Private capture originals and historical outcomes remain outside published guidance. Independent content review, exact-head checks and native merged-byte verification govern publication.
