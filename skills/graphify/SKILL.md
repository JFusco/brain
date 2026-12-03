---
name: graphify
description: Trace relationships in the maintained Brain code map.
---

# Brain code map

Use Graphify 0.9.105 from the repository root. The mapped directories are scripts/, web/brain/.
Open `graphify-out/graph.html` to browse the map or use `graphify query`,
`graphify explain` and `graphify path`. Verify exact behavior in source.

Install dependencies using the repository instructions, then run
`graphify hook install` and check `graphify hook status` from the primary checkout.
Run local Graphify previews in persistent development checkouts only. Native
Graphify hooks skip linked worktrees automatically. For Git operations in a
standalone disposable checkout, set `GRAPHIFY_SKIP_HOOK=1` and keep the ordinary
repository validation hooks active. Keep query memories, caches and the manifest local.

GitHub checks freshness after merges to main. The Graphify refresh workflow
publishes only the six shared map artifacts through a checked pull request.
For a local code-only rebuild in a persistent checkout, run:

```sh
PYTHONHASHSEED=0 GRAPHIFY_MAX_WORKERS=1 graphify extract . --code-only --force
PYTHONHASHSEED=0 graphify update .
```
