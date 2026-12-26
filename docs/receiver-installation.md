# Stage a private lesson receiver

An enrolled producer sends the [signed envelope](automatic-capture.md#wire-format)
to a reviewed, pinned receiver on this machine. Brain still owns the private
inbox, mutation lock, grants, receipts and nightly publication process.
Staging creates a release directory. It grants no authority, starts no jobs,
changes no current installation and sends no lessons.

## Prepare a release

Use an operator-controlled checkout of the reviewed revision, a trusted Node
24.14 or later, system Git and a clean environment. Verify the installer
before running it. A running installer cannot establish trust in itself.
Supply the full lowercase 40-character ID of that reviewed commit. The
installer checks its own files against that commit and reads only selected
regular Git blobs. It uses no checkout filters or installed packages.

Use canonical absolute paths without symlinks. Keep the settings, release
and separately installed scanner outside all checkouts, each under an
operator-owned directory with mode 0700. Use single-link files. Prepare a
private JSON file (0600) with exactly these fields.

| Field | Value |
| --- | --- |
| `version` | Number `1` |
| `destination` | Real path of the existing primary Brain root, owned by the operator with no group or other write permission |
| `clientPolicySha256` | Lowercase SHA-256 over the UTF-8 bytes of `JSON.stringify([clientTerms, clientAliases])` for the approved local policy, with missing lists supplied as `[]` |
| `toolchain` | Object containing only `gitleaks`, `gitleaksVersion` and `gitleaksBinarySha256` |

Use a private executable (0700) at the absolute `gitleaks` path. Choose a
reviewed release compatible with Brain's scanner flags. Pin the exact
numeric version and lowercase SHA-256 of that binary to match the local
policy. Verify those pins independently before staging. Keep all
paths, client terms, policy hashes, keys and settings private.

Run the command below with an unused directory name under an existing
private directory.

```sh
"$TRUSTED_NODE" scripts/stage-receiver.mjs "$REVIEWED_COMMIT" "$OPERATOR_SETTINGS" "$NEW_DIRECTORY"
```

The result contains `version`, `revision` and `manifestSha256`. Staging
never reads the destination's local configuration or receipts. Inspect the
release and independently confirm its manifest against the approved build
before pinning it in a sender's private configuration. Existing directories
are never overwritten. Leave an interrupted release unused.

## Verify before launch

Compute SHA-256 over the exact `manifest.json` bytes and require the
approved private pin. Require exactly the UTF-8 encoding of
`JSON.stringify({version:1,destinationSha256,files})` with no final newline.
The destination digest must match the enrolled Brain root. Every entry in
`files` has only `path` and `sha256` in that order. Paths are unique,
relative, ASCII and sorted by JavaScript's default string sort. Allow only
`receiver.mjs`, `settings.json` and reviewed modules under `scripts/lib/`
with extension `.mjs`. Require all hashes to match. Reject symlinks, extra
files, multiple links, wrong owners or permissions, and missing files.
Directories must be 0700 and files 0600. Limit the manifest to 32 KiB and
the listed files to 3 through 64 entries, 512 KiB each and 4 MiB combined.

Use an explicit trusted Node executable with the release as its working
directory. Pass the absolute path of `receiver.mjs`, the command `submit`
or `status`, and `--stdin` as separate arguments. Set only `PATH=/usr/bin:/bin`
and `LANG=C`. Omit Node flags and `NODE_OPTIONS`. Keep payloads out of
arguments, logs and the environment.
Read one compact JSON result with a final newline. Require an exit code of
zero, empty standard error and a response matching the signed intent.
[Reconcile uncertain results](automatic-capture.md#receipts-and-recovery).
Never fall back to running an editable checkout.

## Keep policy and code in sync

The receiver loads approved public domains and size limits from the pinned
release. It checks `brain.config.local.json` at the destination on each run
and reloads it inside the mutation lock before processing a submission.
That owner-only file (0600) must have matching client lists, scanner version
and binary digest. Only the separate pinned executable can run. The local
scanner path cannot select executable code. Grant removal and global pause
take effect through the existing private grant file.

Pause senders for any change in destination, client lists, scanner or receiver
code. Verify the new settings independently and build into a fresh directory.
Update the sender pin only after review. Roll back by pausing senders and
selecting a still-approved release with matching policy. Preserve the same
receipt store and reconcile in-flight requests. Retire compromised grants
permanently. File ownership checks assume the operator controls the account
and its private directories.
