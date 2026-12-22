---
status: "implemented"
executed: true
evidence: ["node --test tests/memory-view.test.mjs passed all 57 tests"]
source_tool: "codex"
source: "https://github.com/JFusco/brain/issues/740"
topics: ["project-memory-checkouts"]
digest: "8cb741e1b6f91cdfe8e7a748124059013f427ebc6023f8c54212391b7f749054"
---

# Describe repository permission in the task view

- [ ] In `web/brain/ui/memory/workspace.js:159–166`, replace the truthy heading fallback in `workspace()` with a small local function taking `chosen.coverage` and `current.events`. Preserve the original coverage string when its trimmed value is nonempty. Otherwise compare the flag strictly.
  - `true` or `1` → “This repository allows filtered events. Check your coding app for approval and the timeline for received events.”
  - `false` or `0` → “This repository allows checkpoints only.”
  - Missing or malformed → “Repository permissions are unknown.”
- [ ] Keep the existing text-only `small` element, worktree name, separator and root tooltip. Preserve capability gates, `readHistory()` and request behavior. Make no new reads, listener, permission or settings changes. Infer no hook state or active recording. Check only the Project Memory UI for equivalent claims derived from this repository flag.
- [ ] In `tests/memory-view.test.mjs:172–234`, replace the old heading expectation at line 228. Assert the exact `example · ` heading with the allowed message alongside the existing lone `example-task · checkpoint · ready` record, with `events` set to `1` and coverage absent.
- [ ] Reuse the synthetic responses and `refresh()` in a compact table. Assert the complete heading for Boolean `true`, Boolean `false`, numeric `0`, an omitted flag and numeric strings `"0"` and `"1"`. Expect unknown for the omitted flag and strings. With whitespace-only coverage and `events` set to `true`, expect the allowed message. With coverage set to Boolean `true` and `events` set to `0`, expect checkpoints only. Retain the explicit `Checkout reporting off` precedence case against an allowed flag and the assertion that no activity request occurs before support is enabled.
- [ ] Run `node --test tests/memory-view.test.mjs` using synthetic responses. Do not probe a live companion.
- [ ] Before independent implementation review, have the operator use the `WIKI_HOME` scope prescribed in `AGENTS.md` for `node scripts/wiki/discover-plans.cjs`. Archive the executed plan under `project-memory-checkouts` per `wiki/MECHANICS.md`, using the public JFusco/brain#740 issue URL as the source and actual verification evidence. Add a dated journal entry and update `wiki/topics/project-memory-checkouts.md`.
- [ ] Run `pnpm run verify:ci` with the same wiki scope on the complete change, including its wiki check and isolated viewer build. Report actual outcomes. Complete independent implementation review and follow `AGENTS.md` delivery requirements, including successful checks on the current PR head before any authorized merge.
