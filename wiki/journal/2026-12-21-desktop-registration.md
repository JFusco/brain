---
title: "Check approved Project Memory desktop registrations"
topics: [project-memory-hook-verification]
plans: [2026-12-21-verify-approved-desktop-registrations-260323799d.md]
---

# Check approved Project Memory desktop registrations

[Issue 745](https://github.com/JFusco/brain/issues/745) reproduced a difference between the primary checkout and a clean worktree. The primary checkout had desktop hook, tool and skill files that the earlier runtime verifier could not authenticate. The clean worktree had no registration to check. Correcting formatting left the privacy failure intact.

The new check reconstructs the complete registration, checks two signed applications and requires a separate external approval bound to this checkout. The older approval cannot authorize desktop tools or skills. Synthetic tests exercise refusal cases with simulated signature responses. A local comparison separately matched all four hook configurations and both tool definitions. Neither check runs a hook or reads saved tasks.
