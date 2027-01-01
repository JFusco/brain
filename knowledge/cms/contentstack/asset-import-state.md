---
title: "Keep Contentstack import state with native concurrency"
domain: "cms/contentstack"
aliases: ["asset migration", "CLI backup directory", "UID mappings"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
review_after: "2027-01-01"
status: "current"
versions: []
applicability: "Planning Contentstack CLI asset imports and dependent module imports; exact installed CLI release must be checked"
provenance: "contentstack-docs@a9723d3e48877ff69356a4c1d756f529a821627cdc0e7ee28e026b4d239347dc; prior Contentstack index 4d7e54b65fe30d5c61704a2a22f9b19b91d49c345276593c93c1866ac9d12eb0; official pages read 2026-10-21; linked guides and pinned sources rechecked 2026-12-20; proposed practices, no bulk runtime validation; CLI branch export and audit layout checked 2026-12-28; existing source-change signal retained; official CLI post-import asset publication troubleshooting read 2026-12-31; earlier classic-flow and other source evidence retained; official troubleshooting and pinned classic asset module compared 2027-01-01 for backup-map reuse; classic rerun behavior still unresolved"
---

# Keep Contentstack import state with native concurrency

## When to use this

Use this when choosing a one-time CLI import or an incremental asset writer, particularly when later entries depend on imported identities. Native mappings help dependent modules, but retaining them alone does not establish duplicate-safe asset reruns.

## What to do

1. **Proposed:** evaluate the official CLI before building a custom uploader. Prepare its expected export-format input; arbitrary legacy files still need transformation. A cloud runner can remove dependence on one laptop, but needs access to inputs, credentials and retained import state.
2. **Documented:** the [CLI 1.x import guide](https://www.contentstack.com/docs/headless-cms/import-content-using-the-cli/v1) and [CLI 2.x import guide](https://www.contentstack.com/docs/headless-cms/import-content-using-the-cli) support asset-module imports, management-token authentication and separate asset/entry publication-skip options. The CLI 1.x guide includes CI examples. **Proposed:** Confirm flags against the selected CLI release and keep publication disabled during migration review; do not copy unrelated replacement or publication options.
3. **Documented:** the [configuration reference](https://www.contentstack.com/docs/headless-cms/contentstack-cli-configuration-reference) sets `modules.assets.uploadAssetsConcurrency` to two by default and provides folder-import controls. `cs-assets` is a separate service mode. **Proposed:** begin with native controls, measure successful throughput and throttling on a representative batch, then tune. Concurrency is not a promised assets-per-second rate; coordinate jobs against the actual organization limit.
4. **Documented:** [CLI troubleshooting](https://www.contentstack.com/docs/headless-cms-cli-troubleshooting/faqs) explains that entries read asset UID mappings from the backup directory. CLI 1.x reads global fields, content types and entries from that backup. CLI 2.x reads those modules from `--data-dir` and uses the backup for mappings and modules such as assets. **Proposed:** retain both the input directory and the matching backup for the same migration and destination stack/branch. A mapping CSV alone is not an equivalent recovery package. Record the CLI version and invocation; check its `--backup-dir` semantics before use.
5. **Proposed:** preserve that state for dependent imports and supported retries. Inspect failed items and missing mappings before another mutation. Do not treat an uncertain upload as safe to repeat or discard state merely because file uploads finished. Keep necessary inputs, mappings and failure reports until acceptance; remove redundant temporary copies separately.

## Verify asset mappings before importing entries

**Documented December 30, 2026.** The [CLI troubleshooting guide](https://www.contentstack.com/docs/headless-cms-cli-troubleshooting/faqs) says entry import reads the asset UID map from the backup directory at startup. In a split import, run the asset module first and pass the same existing backup directory to the entries module. The guide also says that entries imported before their assets do not acquire the new links automatically.

**Proposed.** Confirm that the asset UID map covers the entries in the batch before importing them. If entries already exist, read back the affected references and decide which entries need an authorized repair. Check the selected CLI version's replacement behavior in a review environment before using `--replace-existing`, and verify that the saved entries refer to the intended asset UIDs before publishing. These steps neither validate asset reruns nor change the earlier evidence for the classic importer.

## Preflight the backup before separate asset publication

**Documented December 31, 2026.** The [CLI troubleshooting guide](https://www.contentstack.com/docs/headless-cms-cli-troubleshooting/faqs) distinguishes the import data directory from the backup that post-import publishing reads. CLI 1.x uses `cm:assets:publish` and CLI 2.x uses `cm:stacks:bulk-assets` with `--operation publish`. Both use `--backup-dir` for this flow. For CLI 2.x, a missing asset index at `assets/assets.json` stops the backup read. A missing UID map at `mapper/assets/uid-mapping.json` produces a warning and leaves the assets unmapped. In that case, the final summary can mention scanning even though the unmapped assets were skipped.

**Proposed.** Verify the installed CLI and its flags. For CLI 2.x, check the index and UID map before invoking the publish command. Confirm the backup came from the intended import and that its recorded publication targets match the approved batch. If the command reaches a summary that reports nothing publishable, look for the UID-map warning before investigating scanning. This is a source-backed preflight. Asset rerun behavior and successful publication remain separate checks.

## Choose the transfer surface

**Documented:** the [Bulk Operations app](https://www.contentstack.com/docs/marketplace/bulk-operations) supports direct asset uploads and uploads into folders, subject to the organization’s asset limit. **Proposed:** consider this browser option for a one-time batch whose references can be reconciled separately; evaluate the CLI for a prepared-package workflow only after checking its selected release and recovery behavior. Browser availability does not establish faster transfer or automatic preservation of legacy identities, references or placement text.

**Documented:** the [CMA reference](https://www.contentstack.com/docs/developers/apis/content-management-api) lists default organization-wide limits of 10 read and 10 write requests per second, HTTP 429 responses, limit/remaining headers and plan-dependent adjustments. Bulk actions have a separate default of one request per second. **Proposed:** use the actual account limits and observed throttling when tuning; these request limits are not asset throughput guarantees.

**Documented:** [CMA asset upload](https://www.contentstack.com/docs/developers/apis/content-management-api/assets#upload-asset) accepts multipart `asset[upload]` with optional parent folder UID, title, description and tags. **Proposed:** add a small adapter only for a demonstrated gap in vendor tooling. Keep source transformation, identity/duplicate decisions and reference reconciliation explicit. If checksum validation is required, measure its download cost separately from transfer throughput rather than silently dropping it.

## Evidence and limits

The configuration and troubleshooting guidance support native concurrency and state retention; they do not prove idempotence, duplicate avoidance, complete mappings or recovery on a particular CLI release. Check dependent references with a bounded sample before scaling.

No bulk import, cloud job, throughput benchmark, organization-specific limit or unpublished rendering was validated. Frontend package versions are not CLI compatibility evidence. The browser and multipart references above were checked during the follow-up review. They do not establish a server-to-server URL-only importer. Preserve existing destination assets and ledgers while establishing how the selected tool recognizes previous work. Do not mix options from different CLI documentation tracks without checking the installed release. For editorial organization, use [asset ownership and reuse](asset-ownership-and-reuse.md).

## Keep CLI branch exports separate

**Documented, December 28, 2026:** [CLI troubleshooting](https://www.contentstack.com/docs/headless-cms-cli-troubleshooting/faqs) explains that CLI 1.x can place a branch export under a branch UID folder and bundle global fields in one file. CLI 2.x reads the input directory as supplied, writes branch exports directly into the chosen directory, and expects one file per global field. Pointing a 2.x import at a 1.x branch folder can bypass the directory-layout problem while leaving the global-field format incompatible. An audit fix on that incompatible input can remove fields it believes have broken references.

**Proposed:** give each 2.x branch export its own empty directory. Prefer re-exporting with the intended CLI major and review the effective module tree and audit findings before writing. Preserve both the data directory and its matching backup for reconciliation. This check concerns input layout and does not establish that interrupting or repeating an upload is safe.

## Check classic asset-import reruns separately

**Source observation, not a runtime result:** in [`@contentstack/cli-cm-import` 2.0.2 at `e52dc644163d261a2128299eb4f07f162b08aab6`](https://github.com/contentstack/cli-plugins/blob/e52dc644163d261a2128299eb4f07f162b08aab6/packages/contentstack-import/package.json), the [classic stack-assets module](https://github.com/contentstack/cli-plugins/blob/e52dc644163d261a2128299eb4f07f162b08aab6/packages/contentstack-import/src/import/modules/assets.ts) initializes empty asset/folder maps, imports folders before assets, and writes UID/URL maps after the upload loop. The classic startup path does not first restore the asset map. Loading mappings for later publication is a separate path. Parent folder references are translated through the current folder map. **Inference:** do not assume an interrupted run or another asset invocation will recognize earlier uploads, preserve all partial mappings or target pre-existing folders; verify those cases before use. This finding is limited to the inspected classic flow, not the newer Assets service or every CLI release.

**Documentation gap, checked January 1, 2027.** The [CLI troubleshooting guide](https://www.contentstack.com/docs/headless-cms-cli-troubleshooting/faqs) describes replacing an existing asset when the backup already maps its source UID. That guidance gives no exact release and flow for the replacement case. In the pinned classic asset module above, the map starts empty, ordinary upload passes use the create path, and the publish method reads the saved map when needed. The documented reuse behavior cannot establish the behavior of this classic upload path. **Proposed:** before an incremental or resumed import, confirm the installed release, assets mode and invocation with the vendor or check a disposable target with an existing mapping. Read back the destination UID and asset count before approving a write retry. Keep the backup for entry mappings and publication readback regardless of the rerun decision.

The [pinned import-setup command](https://github.com/contentstack/cli-plugins/blob/e52dc644163d261a2128299eb4f07f162b08aab6/packages/contentstack-import-setup/src/commands/cm/stacks/import-setup.ts) offers `global-fields`, `content-types` and `entries` as module choices; it is not a standalone asset-resume command. The [limitations page](https://www.contentstack.com/docs/headless-cms/cli-limitations/v1) warns that ambiguous asset matches can cause duplicate uploads. Retain native mappings, but do not treat title/filename/size matching or a backup directory as proof of idempotence.

**Proposed:** reserve that classic CLI path for a controlled one-time import with a reviewed recovery plan. For incremental or interruptible migration, evaluate a CMA adapter that records pending attempts before upload, reconciles uncertain results against stable unique identities, explicitly creates/maps folders, sends the intended parent/tags and verifies required readback bytes. Existing assets must be preserved; deletion-and-reimport is not an automatic recovery action. Pin destination stack/branch and CLI release, serialize conflicting imports, use the intended token alias and skip publishing until review. Unique descriptive titles and filenames reduce ambiguity but do not prove identity.

**Source observation.** The [migration runner at 3557746](https://github.com/contentstack/migration-v2/blob/3557746/api/src/services/runCli.service.ts) copies the source directory to a backup before invoking the CLI import. That step does not establish which formats can be converted or whether an initial import can be expanded safely. The [Sitecore migration guide](https://www.contentstack.com/docs/headless-cms/sitecore-to-contentstack) concerns that framework and must not be generalized into a claim that all Contentstack integrations prohibit incremental work. Do not replace a proven adapter solely to imitate that tool.

**Revalidated October 22:** configuration, troubleshooting, asset limits and the pinned source were read. No stack write, CLI installation, interrupted import, matching algorithm or throughput benchmark ran. The earlier native-state advice remains useful for cross-module mappings; it is narrowed here for asset recovery.

## Settle uncertainty without rewriting request history

**Documented:** the [CMA asset reference](https://www.contentstack.com/docs/developers/apis/content-management-api/assets) provides native asset UIDs, creation/retrieval and branch request scope. It does not promise exactly-once uploads. **Proposed:** persist the pending attempt before dispatch, associate it with the precise intended operation and fingerprint, and reconcile uncertainty against native records in that scope before resending. Matching a display name alone is insufficient.

Keep the original uncertain request unchanged. Add a verified outcome that identifies which operation and native record settled it; require that evidence before treating the operation as complete. Do not clear every unsettled request, adopt an unrelated record or repeat a create solely because its acknowledgement is missing. A completed-plan resume should be evaluated for unnecessary writes separately from its required observation requests.

See [branch and credential cleanup](branch-isolation-and-credential-cleanup.md).

**Revalidated October 26, 2026:** The current versioned import, configuration, troubleshooting, duplication-limit, Bulk Operations and CMA asset references were checked. Native asset concurrency defaults, full working-directory/mapping retention, multipart parent targeting and unresolved duplicate/retry limits still support the bounded advice. This refresh does not turn backup retention into exactly-once uploads or reproduce the separately pinned classic-flow source observation. No import, interrupted retry or throughput benchmark ran.

## Corrections

**2026-12-20** — The earlier backup guidance left the source of schemas and entries unclear across releases. The [CLI troubleshooting guide](https://www.contentstack.com/docs/headless-cms-cli-troubleshooting/faqs) distinguishes 1.x backup reads from 2.x input-directory reads. Preserve both directories so a 2.x retry has the intended data as well as its mappings. The earlier conversion claim also went beyond the [pinned runner](https://github.com/contentstack/migration-v2/blob/3557746/api/src/services/runCli.service.ts), which shows a backup copy and CLI invocation. Verify format conversion separately.

**2027-01-01** — The existing classic-flow advice now identifies the conflicting inference a reader could draw from the vendor’s general backup-mapping guidance. The documented replacement scenario has no matching release and flow in the cited reference. The pinned upload and later publish paths remain separate source observations. Leave the note due until the supported rerun behavior is established.
