---
title: "Review agent invocation and concurrency"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-21-review-agent-invocation-and-concurrency-420fac9a97.md]
---

# Review agent invocation and concurrency

[Issue 686](https://github.com/JFusco/brain/issues/686) covers [Pin an agent CLI judgment call's settings](../../knowledge/tooling/agent-cli-invocation-contract.md), [Coordinate agent concurrency with durable ownership](../../knowledge/tooling/agent-workflow-concurrency.md), and [Adapt shared agent guidance to the receiving repository](../../knowledge/tooling/share-agent-guidance.md).

The CLI guide distinguishes schema files from inline schemas, event streams and effective model identity. The handoff guide distinguishes a shared conversation from a specific task and shared Git refs from separate worktrees. The portability guide checks required metadata against actual host discovery. No invocation, scheduler or installation was tested.
