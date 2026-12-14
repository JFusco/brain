---
issue: 'https://github.com/JFusco/brain/issues/567'
issues: ['https://github.com/JFusco/brain/issues/567']
topics: [private-view]
plans: [2026-12-13-explore-private-activity-and-review-agent-context-1e56aa3875.md]
---
# Explore project memory before choosing a task

The [private viewer](../../web/brain/ui/memory/explore.js) separates available agent context from retained activity. A graph selection follows recorded worktree, task and agent relationships. Motion is optional and conveys selection only. Opening a record switches to its task for existing controls.

An explicit review shows one previously withheld note and bounded evidence. Editing clears confirmation. The companion checks the version on approval. The [contract tests](../../tests/memory-explorer.test.mjs) cover graph identity and confirmation. The [viewer guide](../../README.md#knowledge-and-project-memory) describes the rollout with older companions.
