# Project Memory hook verification

The repository check permits only the reviewed Project Memory settings for the selected checkout. Verify the external approval, executable, runtime bytes and checkout identity before accepting the generated commands. For V2 settings, compare the token digest before resolving any path from the command. Require a canonical local destination with the approved physical directory identity.

Reconstruct the whole settings file. A valid-looking final argument in one handler cannot authorize other handlers, altered events or a different destination. Keep legacy files on their own recognized version. The separate Grok baseline configuration has its own exact check.

Agreement here answers whether the configuration matches the approval. Client startup, prompt attribution and successful delivery require separate evidence.

The [combined Codex check](../journal/2026-12-21-codex-desktop-check.md) also recognizes the full destination-bound CLI lifecycle followed by one `PreModelRequest` handler for `codex-desktop`. Reuse the same verified destination for that handler. A standalone Desktop handler, an event on a different client or a changed command fails the comparison.

For a [desktop registration](../journal/2026-12-21-desktop-registration.md), require the complete set of four hook files, the two isolated saved-task servers and the two explicitly invoked skills. Compare both app signatures, the installer receipt and the separate checkout approval. A dashboard update can retain its approval when the installer verifies the update and all pinned components remain identical. Changed runtime bytes, skill files or store identities require a fresh review. Always check the configured checkout too, since a clean worktree has no local registration to verify.

The [optional Desktop draft registration](../journal/2026-12-24-optional-desktop-registration.md) requires its own version 2 Desktop approval. The original version 1 approval remains valid only for the original two servers. The third connection starts the installed dashboard executable with `--desktop-drafts`, runs from the filesystem root, permits only `prepare_lesson` and has a ten-second tool timeout. No additional environment or permission settings are allowed.

For version 2, retain all original checks and match the complete configuration digest, dashboard signing hash and executable digest. Recheck registration and executable after verifying signatures. A different dashboard build requires a matching new approval. Restore the two-server configuration and its matching version 1 approval together for rollback. This check neither changes local permissions nor proves delivery.
