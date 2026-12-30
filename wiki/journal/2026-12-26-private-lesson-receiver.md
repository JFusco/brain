---
title: "A private receiver for signed lessons"
date: "2026-12-26"
topics: ["automatic-knowledge-maintenance"]
plans: ["2026-12-26-stage-a-private-lesson-receiver-543dbb3964.md"]
---

# A private receiver for signed lessons

A sender needs to know which code handles a signed lesson. [Issue 786](https://github.com/JFusco/brain/issues/786) separates reviewed receiver code from an editable checkout. The [staging command](../../scripts/stage-receiver.mjs) takes a reviewed commit and operator settings, writes to a new private directory and returns the manifest digest for independent verification.

The [receiver procedure](../../docs/receiver-installation.md) binds the destination, client policy and separate scanner. Grants, receipts, queue limits and the lock stay with the destination. Changes to those pins require a fresh reviewed release. Staging alone cannot enroll a producer or activate delivery.

The [plan](../plans/2026-12-26-stage-a-private-lesson-receiver-543dbb3964.md) covers packaging and [synthetic checks](../../tests/stage-receiver.test.mjs). It leaves dispatch, operational setup and rollout decisions separate.
