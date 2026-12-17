---
topics: [project-memory-hook-verification]
plans: [2026-12-15-verify-destination-bearing-project-memory-commands-f120aa9b47.md]
---

# Align repository checks with reviewed memory destinations

The previous check rejected current commands containing a storage destination and accepted the same commands with that argument omitted. The independent checker now verifies the external approval for the exact command and physical directory. A literal percent in a folder name can be valid.

[Project Memory hook verification](../topics/project-memory-hook-verification.md) records the rule. Synthetic checks cover all four generated formats, changed commands, legacy compatibility and substituted directories. Installed client delivery remains a separate check.
