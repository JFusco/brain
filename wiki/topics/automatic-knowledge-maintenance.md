---
title: "Automatic knowledge maintenance"
aliases: ["curation", "reference refresh", "Brain audit"]
---

# Automatic knowledge maintenance

## November 23 focus and CMS field decisions

The [focus and CMS field journal](../journal/2026-11-23-focus-and-cms-field-decisions.md) records forced-colors keyboard-focus verification, Contentstack visibility-rule limits and the distinction between CMS defaults and application rendering fallbacks. Primary documentation grounds the mechanisms; browser checks and implementation choices remain proposed. Existing stale signals are preserved, and independent review plus final native completion remain prerequisites for capture acceptance.

Brain captures private lesson evidence, catalogs official entry points, and publishes useful guidance through documented, issue-linked PRs. Joe authorized automatic merges for routine knowledge, catalog-refresh and wiki maintenance PRs without a separate digest approval. The nightly local curator is restricted to knowledge and reference artifacts; code, policies, registry edits, new source/host registrations, other repositories, installed project skills, and memories are outside that recurring scope.

## Performance, Security and Semantics coverage

The [October 21 implementation journal](../journal/2026-10-21-performance-security-semantics-hubs.md) records three additive reference hubs, OWASP and Schema.org catalogs, seven pointers and configuration-only capture routing. Semantics keeps HTML, structured data, content models and experimental search distinct. Existing vendor assignments and routing behavior remain intact; no initial practice notes were added.

Local catalog, routing and lookup checks passed. Schema.org datamodel selective retrieval failed as unavailable or challenged, so the plan remains partial despite successful catalog indexing. Joe subsequently authorized issue-linked Git delivery and merging through [issue 101](https://github.com/JFusco/brain/issues/101). The new hubs appear in local lookup, while visual graph visibility awaits publication to committed main.

## Current execution: local nightly maintenance

On October 19 Joe requested local reference refresh, curation, review and verification. The **Brain weekly reference health** and **Brain catalog sync** GitHub workflows are disabled. The separate **Wiki integrity** PR check remains active; the maintenance change does not disable or bypass it.

One existing local automation runs daily at 5 p.m. America/New_York, following daylight saving time. It refreshes references and links, publishes qualifying catalog updates, then reviews stale guidance and the day's pending captures before knowledge publication. `scripts/nightly.mjs` permits work once per New York day after 03:15, coalesces missed dates, retains original active IDs for reconciliation, and limits failed attempts to three per date with one-hour backoff. It replaces the stale local curator instructions and the separate one-time verifier. The previous failed catch-up receipts remain historical evidence.

An explicitly requested manual rerun uses `claim --trigger manual --author-id <actual-agent-id> --rerun <short-reason-code>`. It retains a separate bounded attempt/completion ledger, new run/publication IDs and the same active-run and publication guards; the completed scheduled date and old receipts remain unchanged. See [the manual-rerun journal](../journal/2026-10-19-manual-maintenance-rerun.md).

Each claimed run refreshes approved catalogs locally, samples links under existing bounds, reviews stale guidance and at most twelve new captures, reviews proposed additions before merge, runs the existing local checks and requires Wiki integrity on the exact PR head. Source hashes do not prove technical correctness; claims still require review against official pages.

Joe then authorized a separate content reviewer for knowledge additions and changes through [issue 79](https://github.com/JFusco/brain/issues/79). The author creates registered temporary nightly branches. A fresh reviewer checks committed notes and edited hub prose for sources, versions/applicability, overlapping lessons and privacy. Catalogs and generated hub sections retain the author's second pass. Missing or uncertain independent review leaves the additions unpublished and captures pending. This narrow content role does not enable implementation audits, tests or dedicated QA.

`prepare` records the exact base/head and file hashes, validates the actual content-review report and executes all three local checks. The pre-push hook rejects registered nightly publication without a fresh approval for a clean matching commit. Guarded `merge` rechecks the baseline/head and passing Wiki integrity before the matching-head GitHub merge. A changed commit, dirty files, changed main or expired approval requires fresh review/checks. After merge, `verify` executes final checks on current main; `complete` requires actual local receipts, guarded-merge evidence, fetched-main ancestry and matching merged bytes before captures can be accepted. Historical version 1 reports are preserved. Reviewer identity is agent-reported; these local safeguards govern the supported flow rather than preventing deliberate hook bypass. See [the review-gate journal](../journal/2026-10-19-nightly-content-review-gate.md).

The [local setup journal](../journal/2026-10-19-local-nightly-maintenance.md) distinguishes configuration and manual checks from future unattended execution. The Mac/app must be available; catch-up runs at a later scheduled or explicitly requested invocation. The initial setup was local; Joe subsequently authorized Git delivery through [issue 75](https://github.com/JFusco/brain/issues/75). Owned branches and worktrees are removed after their changes and evidence are safely accounted for; unrelated work and historical failures remain preserved.

## Traceable corrections and withdrawals

Substantive corrections identify the affected claim, reason, evidence and scope
in a dated note section. Consulting a pinned note can compare it with committed
local main while preserving the exact historical text and digest. A replacement
must fit the task. Claims with unresolved revalidation are withheld from current
advice.

A merged withdrawal can account for a capture even without replacement guidance.
The resolver verifies the transition at the same path and the exact merged bytes.
The curator checks private claim coverage and required publication and completion
evidence. See [the correction loop journal](../journal/2026-11-22-brain-correction-loop.md).

## October 21 capture curation

The [daily curation journal](../journal/2026-10-21-daily-capture-curation.md) records stale-first CMS revalidation and six reviewed captures. Related import proposals share one Contentstack procedure; asset ownership, design acceptance, component context and shared-document coordination retain separate applicability. Official mechanisms ground proposed practices without turning private pilot claims into general compatibility or throughput guarantees. Partially covered captures stay pending, and final run completion remains the acceptance boundary.

## Completing partly incorporated captures

The [October 21 follow-up](../journal/2026-10-21-capture-accounting-follow-up.md) records Joe’s request to finish five partly incorporated captures and review editor-guidance material. Useful proposals can be fully accounted for without presenting them as tested implementations. The author records which claims were checked, which practices remain proposed and which incident-specific claims were not adopted. Original evidence remains private; capture acceptance still waits for guarded publication and successful run completion. Missing runtime experiments are stated as limits rather than invented results.

## Consistent capture review instructions

The [documentation alignment journal](../journal/2026-10-21-capture-review-docs.md) records the matching README and AGENTS.md rules requested after the automation update. Fully accounted-for acceptance covers all reusable guidance plus explicit exclusions; it does not certify every raw capture assertion. Proposed practices retain their limits, genuine unresolved evidence stays pending, and required publication/completion precedes resolution. Private claim coverage remains run evidence rather than a new approval ledger. Original bodies and separate disposition history are preserved.

## Delivery flow requirements

The Git delivery flow requires the canonical pull request template body and `pnpm run lint:pr` before a pull request opens, and one cleanup step shared with the CMS field vocabulary and Office repositories: after a merge the delivery removes its remote branch, local branch, worktree and scratch files. See [Require the PR template and align cleanup](../journal/2026-11-18-pr-template-and-cleanup-flow.md).

## Current flow: notes publish on merge

[Simplification phase 2](../journal/2026-10-18-simplification-phase-2.md) ([issue 54](https://github.com/JFusco/brain/issues/54)) replaced the pipeline described in the historical sections below.

- **Capture.** Lessons are captured deliberately with the manual `brain-capture` skill (`capture --stdin --domain <d>`) into the private, scanned inbox. Nightly project harvesting and the project `integration` blocks are gone.
- **Publication.** Publishing is an ordinary Git change: edit a note on an issue branch, run `curation hubs` and `check`, then merge the PR. A merged note with `status: current` is published. `knowledge/approvals.json`, proposal digests, `curation export`/`record-merge` and duplicate-review records are gone. After merge, `inbox resolve --as accepted --pr <n>` records the outcome against the verified merged PR.
- **Why.** Over 3,075 harvested candidates, the old path accepted one and published about ten notes. Its exact-byte ledger made one hand edit break `lookup`, maintenance, `official sync` and the hosted run.
- **Kept.** Stale-first revalidation, the 12-per-night limit, the conservative rejection rules and the automatic merge authorization for routine knowledge PRs all remain.
- **Backlog.** The 2,726 pending harvested records stay untouched and are reviewed only on request (`inbox list --backlog`). The privacy policy now covers only client terms and the scanner version, and `inbox rescan` re-checks older records without rewriting bodies.
- **Nightly curator.** The local Codex curator is repointed to stale notes and new captures.

## Current flow: official link catalogs

[Simplification phase 3](../journal/2026-10-18-simplification-phase-3.md) ([issue 56](https://github.com/JFusco/brain/issues/56)) replaced the snapshot mirrors, the hosted publisher and the LaunchAgent described in the historical sections below.

- **Catalogs, not bodies.** `official/` holds the registry, a slim lock and `official/catalogs/<id>.json`: page links and titles, plus `SKILL.md` and doc links at the pinned commit with skill metadata for repository sources. `lookup --fetch` retrieves bodies on demand and verifies pinned Git blob IDs.
- **Revisions kept.** Each lock entry keeps the source's `revision`, so `curation stale` still flags notes whose cited `source-id@revision` moved.
- **Local nightly check.** The local automation refreshes catalogs, samples links, reviews additions and verifies publication. The former weekly reference-health workflow is disabled. Catalog refreshes land through catalog-refresh PRs that merge once local checks and the separate Wiki integrity PR check pass.
- **Registry edits** are ordinary PRs that run `official sync <id>` and `check`; registry drift fails `check`. Lock policy hashes and `inbox propose`/`apply` are gone.
- **No LaunchAgent.** `curation stale` refreshes the stale queue, and `maintenance status` reports publication bookkeeping and catalog age without a collection signal.
- **Why.** Mirrors were 95% of tracked bytes, made fresh clones fail `check`, and needed a daily Codex-investigated publisher with two repository secrets. Rollback is now `git revert`.
- **Refresh and discovery.** The [phase 3 follow-up](../journal/2026-10-18-phase-3-follow-up.md) introduced weekly refresh/discovery and the now-disabled manual **Brain catalog sync** workflow. Refresh now runs nightly locally; coverage review remains weekly against the README watch list, with new registrations separately reviewed.
- **Coverage.** TypeScript, accessibility (WCAG 2.2, WAI-ARIA) and Optimizely CMS 13 catalogs were [registered](../journal/2026-10-18-coverage-registrations.md). The initial Sitecore and Contentful runner failures remain historical evidence. The [Sitecore follow-up](../journal/2026-10-18-sitecore-catalogs-and-runner-policy.md) records two locally generated developer-manual catalogs on PR 65; Contentful's documentation catalog remains pending.
- **Runner policy and local retrieval.** [PR 63](https://github.com/JFusco/brain/pull/63) added `runnerBlockedHosts`, hosted sync skips and hosted link-sample exclusions. Hosted skips do not refresh those catalogs or establish healthy links. On [PR 65](https://github.com/JFusco/brain/pull/65), explicit index Accept headers and product-specific sitemaps enabled local Sitecore sync: 407 SitecoreAI platform links and 393 Experience Manager 10.4 links. These selected manuals do not represent all Sitecore documentation. Direct Contentful requests still returned an HTTP 429 challenge while Chrome opened its indexes. Local execution is a client/network distinction, not a macOS requirement. [Issue 66](../journal/2026-10-19-sitecore-refresh-in-ci.md) then showed that the runners' Sitecore 403 had been the missing Accept header. A hosted Brain catalog sync refreshed both catalogs unchanged, so doc.sitecore.com left `runnerBlockedHosts` and only www.contentful.com remains.
- **Merged-branch cleanup.** PR 65 adds delivery step 8: remove a merged PR's branch and worktree only after checking the branch tip against its merged head and preserving dirty or unmerged work. The previous eight merged remote branches, seven local branches and five old worktrees were removed with those checks; the open PR 65 branch remains until its own merge.

## Capture from working projects

Historical: phase 2 removed this integration.


The explicitly authorized project integration adds automatic lesson-submission instructions at substantive planning, investigation, and implementation checkpoints. It supports Codex, Claude, and Cursor through project-local adapters; installation is previewed and requires a scoped `--yes` operation for the selected Git repository. Shared instructions ask agents to distinguish documented facts, observed results, and proposed practices. This is agent-directed capture, not transcript ingestion or a guaranteed completion hook.

The standalone helper keeps an ignored, private retry queue before calling Brain's existing scanned inbox capture with a validated domain. Exact duplicate receipts suppress retries, uncertain delivery retains bytes, and quarantined material is retained without automatic retry. Private queued text is agent-sanitized and remains unverified until Brain's scanner runs. The daily curator still determines whether material becomes published guidance.

Integration ownership is separate from vendor-skill management. Changed managed content and unmanaged conflicts block replacement; private transaction journals support cautious recovery. Removal preserves unrelated text and pending private evidence plus its ignore rule. Brain itself is not enrolled. No other project enrollment, global installation, or background project mutation is implied by implementing this capability. See [the local implementation journal](../journal/2026-10-16-project-lesson-capture.md).

## Curation and publication

Historical: phase 2 replaced this with ordinary note PRs, and phase 3 removed the remaining registry-only `inbox propose`/`apply`.

A private proposal binds exact replacement text, destination hashes, candidate hashes, privacy policy, and the explicit subset of candidates ready for acceptance. `curation export` writes the proposal, exact-content records, and curated links into a clean issue-linked worktree of this same repository. Partial source candidates remain pending. The CLI performs no Git commits, pushes, PR creation, or merges.

The authorized agent documents practical effect, applicability, sanitized evidence, source revisions, limitations, actual verification, digest, and rollback in the issue and PR. After passing runtime and wiki checks and verifying the saved PR/head, it merges the scoped maintenance PR. `curation record-merge` verifies repository/base/digest, fetched main ancestry, and immutable exported file hashes before accepting the selected candidates.

## Candidate rejection policy

[Issue 24](https://github.com/JFusco/brain/issues/24) makes nightly disposition explicit within the existing 12-candidate budget. The curator rejects only fully reviewed material with no reusable guidance or evidence, saving candidate ID, current content hash, review coverage, decision, batch time, and a concrete reason privately before resolution and the actual command outcome afterward. Failure to save the audit record or a changed hash leaves the item pending. Status-only updates, one-off task lists, or repository instructions can qualify; their format, length, age, or tags alone cannot establish low value.

Mixed, partly useful, uncertain, inaccessible, unsupported, and partly reviewed candidates remain pending with useful portions and remaining review needs recorded. Rejection preserves bodies and provenance; quarantined bodies are excluded. This refines the existing publisher prompt without adding another schedule or changing exact-content proposals, issue-linked PRs, automatic merge, or immutable merge verification. See [the rejection-policy journal](../journal/2026-10-17-curator-rejections.md).

## Freshness and source coverage

Historical: phase 3 replaced the LaunchAgent, the snapshots and the private object cache with link catalogs and a weekly hosted check. Catalog-first lookup and selective `--fetch` remain.

The existing 02:30 local LaunchAgent performs collection and due official refresh. Official references are due after 20 hours. Changed license material is recorded automatically rather than awaiting manual approval. Content, origin, hashes, size limits, privacy screening, and last-good preservation still apply. A separate 03:15 local agent can publish at most one documentation PR and review at most 12 candidates per run.

Joe subsequently chose catalog-first discovery rather than full-page mirroring. Vercel and Contentstack catalogs use official sitemap metadata, React and Tailwind use pinned repository trees, and Optimizely CMS SaaS and Graph catalogs select links from the official index. Tailwind's rights are recorded accurately rather than labeled open source. Existing snapshots remain historical references. Contentful API/JavaScript SDK lookup uses the supported Markdown references described below; earlier landing/index rate-limit observations remain historical evidence. Sitecore pages are retrieved through the verified GET fallback described below; their earlier HEAD failures remain historical evidence.

The initial six catalogs contain 4,790 distinct links. Superseded full exports and oversized catalog files retain exact hashes and local bytes through the existing private object cache; they are restored explicitly when absent. Normal current catalogs remain tracked metadata, and their refresh never downloads every linked page.

`lookup` ranks official links and curated notes without downloading page bodies. Optional `--fetch` retrieves only selected pages and returns focused excerpts with content hashes and timestamps; its 24-hour private cache retains excerpts and receipts, not full bodies. Pinned repository fetches verify Git blob identities. A catalog revision records discovery metadata, not a product version or a claim that the current remote page has been checked.

## On-demand reliability and private recovery

The [issue 5 follow-up](https://github.com/JFusco/brain/issues/5) adds explicit package/version context to on-demand lookup, without adopting Brain instructions into consuming projects. Installed Next.js documentation is preferred when available in the selected application. Notes declare narrow package-prefix or minimum-version constraints; incompatible notes leave results and uncertain compatibility stays labeled. Sibling workspace dependency sets are never combined.

`curation stale` queues exact published pages affected by source revision drift or review age (30 days by default). Revalidation requires checking the relevant claims, not replacing a revision or date alone. Retirement and supersession metadata preserve history while removing recommendations. The Next.js bundled-doc note was checked against the actual official agent guide and scoped to Next.js 16.2 onward.

`links check` samples 24 approved-host destinations by default, maximum 100, favoring used references and rotating across sources. It retains HTTP/redirect/access/network classifications without page bodies or automatic registry rewrites. Two daily 404 observations confirm dead; HTTP 410 is immediate. Sample size and total coverage remain visible. The network-enabled implementation batch observed 23 healthy destinations and one Sitecore HTTP 403; earlier sandbox-network failures remain evidence, not dead-link proof.

`maintenance status` separates collection/publication attempt and success, source failures, unfinished runs, stale notes, link coverage, and backup availability. A configured schedule or a manual run is not proof of unattended execution. The existing local 03:15 publisher records its actual trigger and outcome, prioritizes stale notes, and retains the one-PR/12-candidate limits. A sleeping/offline Mac can report a missed run only after it resumes and checks status.

Encrypted backups cover eligible private configuration, inbox, proposals, receipts, failure evidence, and cached objects, while excluding auth/environment/session/raw-memory files, worktrees, tools, recovery copies, excerpt caches, and the separate key. Creation authenticates and checks every file before recording success; recovery stages into an empty directory and never overwrites active state or executes restored code. Local retention keeps seven owned archives, preserving unknown or modified files. Managed excerpt cleanup uses ownership/hash checks, a 24-hour lifetime, and 1,000-file/8-MiB bounds; historical source objects and publication receipts are unaffected.

The actual encrypted archive and recovery verified 6,625 files. Off-device protection requires an explicitly authorized encrypted upload and readback; a configured Drive folder alone is not proof. Keep the recovery key securely off the Mac and separate from archives. The connector records cloud presence through metadata readback, distinctly from downloaded-byte verification. Cloud sharing and deletion are outside maintenance operations.

## Audit findings and practical limits

- Whole-candidate acceptance was replaced by an explicit acceptance subset; citation alone no longer implies the rest was curated.
- Nested upstream skill copies produced repeated identities. Cataloging now limits entry points to the source's mapped skill root and retains nested material as references.
- Three authority links pointed outside the Git repository, and a Next.js link pointed to an ignored large snapshot. Authority URLs now identify their repositories; cached references use clearly labeled upstream links and local restoration instructions.
- The prior privacy hook used `exec`, preventing appended wiki lifecycle work. The blocking guard now returns before the advisory wiki block.
- A canonical wiki audit heuristic contained a project identifier covered by Brain privacy rules. That single heuristic was generalized locally; this is an intentional privacy adaptation, not an unmodified canonical asset. Future kit reconciliation must preserve that adaptation.
- Wiki discovery is scoped through `WIKI_HOME` to avoid excluded home session stores.
- The follow-up matcher uses one explicitly selected application workspace, including its required scripts and paths. Installed versions and declared-only ranges remain distinct; suggestions are not a complete API compatibility proof.
- Keyword tagging can classify incidental mentions as domain evidence. Curation must assess the actual subject rather than accepting tags as relevance proof.
- Runtime checks establish structure, privacy, integrity, and exact publication bytes. They do not prove every technical claim or the usefulness of every harvested excerpt.

The audit covered maintained core runtime modules, CLI/setup, public configuration, source registry/catalog logic, schedule, hook integration, and wiki navigation code. Snapshot hashes and runtime content were checked separately. Inbox inspection was a bounded cross-domain sample, not a semantic audit of every candidate or all upstream documentation. Tests, fixtures, fresh-session tests, dedicated QA, and review-agent audits remain deferred; the explicitly requested wiki workflows are installed.

See [the delivery journal](../journal/2026-10-15-automatic-knowledge-maintenance.md) and [JFusco/brain issue 1](https://github.com/JFusco/brain/issues/1).

See [the on-demand reliability journal](../journal/2026-10-15-on-demand-reliability.md) for this follow-up.

## Backup requirement withdrawn

After the initial upload, Joe explicitly said no backup was needed. [Issue 8](https://github.com/JFusco/brain/issues/8) disables automatic backup creation, inventory previews, pruning and Drive uploads. Status exposes `automaticEnabled: false` and does not raise backup-requirement alerts while disabled. Existing archives, keys, Drive files and receipts are preserved; explicit manual recovery remains available. Daily learning/reference maintenance and the one-time 4 a.m. verification stay enabled, with disabled backups treated as the expected outcome. Re-enabling backup work requires Joe’s instruction.

The [October 16 scheduled curation journal](../journal/2026-10-16-first-scheduled-curation.md) records the first publisher heartbeat after setup: a bounded 12-candidate review, one source-checked React 19.3 note and knowledge-index wording correction. Partial source use keeps its candidate pending. Collection and publication timestamps/triggers distinguish scheduled activity from prior manual setup. Backups remain disabled; healthy link sampling is partial coverage and does not erase earlier failures.

## Warning retries and initial Tailwind guidance

The [issue 12 repair](https://github.com/JFusco/brain/issues/12) separates failed-link backoff from daily healthy sampling. Due failures take priority within their source bucket, and `--retry-failures` limits a run to due warnings. The checker archives selected prior observations privately before replacement. Healthy links and 404/410 observations remain daily, preserving the separate-day evidence required to confirm a 404.

A bounded recheck of all 25 outstanding warnings recovered 24 destinations; Sitecore remained HTTP 403 for automated requests while the official page was accessible through a separate documentation retrieval path. No dead-link rewrite was warranted. Current sampled coverage is 72 of 5,753 links; the retained restriction is not proof of a dead destination.

Tailwind's catalog contains 197 links. Reviewing six of 34 pending tagged candidates produced one scoped Tailwind 4 token note. Official theme mechanics are grounded in a pinned Git-blob-verified page; responsibility-based folder names remain an optional observed convention. Its partially used candidate remains pending. The completed one-time overnight verification was paused, with daily maintenance active and backups disabled. See [the warning and Tailwind journal](../journal/2026-10-16-link-warning-tailwind.md).

## Sitecore retrieval correction

The [issue 14 follow-up](https://github.com/JFusco/brain/issues/14) identified the earlier Sitecore access classification as a request-format failure. HEAD receives 403, while GET with an explicit documentation-compatible Accept header receives 200. The probe now sends that header and permits one GET fallback after HEAD 403/405/501; its final method and original HEAD status remain recorded. Genuine GET failures stay visible, and host/redirect, timeout, concurrency and sampling boundaries remain unchanged. The existing `website-pointers` bucket can be selected for bounded checks.

The verified SitecoreAI canonical page and Sitecore Experience Manager 10.4 `index-en.html` replace directory URLs and obsolete restriction text. A correctly formed request exposed a real 404 at the old 10.4 directory. Exact registry proposal digest: `10eb8492bef0890241ec633088b13f7300561cf3fb454c58849b58550d7804a7`; source identities and version scope are unchanged. Earlier observations remain historical evidence rather than current link guidance.

Focused HTML lookup prefers an explicit `main-content` landmark, excludes empty formatting lines and uses a new excerpt-cache key to avoid reusing assistant-footer extracts. Successful live retrieval of both official pages returned article text and stored no full bodies. The five-pointer check also retained the known Contentful rate limit as distinct evidence. See [the Sitecore retrieval journal](../journal/2026-10-16-sitecore-retrieval.md).

## Tailwind application review follow-up

[Issue 19](https://github.com/JFusco/brain/issues/19) complements the token-organization note with five proposed review practices for Tailwind 4 application/Storybook parity. A bounded one-candidate review verified the supporting source-detection, theme-variable, upgrade, responsive and interaction mechanisms against official pages. Review suggestions are not framework acceptance requirements or evidence that any consuming project passed. Fully reviewed evidence is accepted only after the exact exported bytes are verified in merged main.

The maintenance follow-up treats PRs 13 and 15 as completed deliveries and preserves the dirty checkout. No integration implementation, adapters or enrollment are part of this work; further integration design and project adoption are deferred. See [the follow-up journal](../journal/2026-10-16-tailwind-application-review.md).

## October 17 source-claim revalidation

The [October 17 journal](../journal/2026-10-17-source-refresh-guidance.md) records the five-source collector refresh and two stale-note corrections. Revalidation checks the actual claim text and current matcher before changing provenance or review dates. In this pass, it corrected an obsolete combined-workspace statement and narrowed Sitecore template and vendor-preference applicability. Four pinned entry points supplied bounded evidence; Sitecore raw/archived representations agree only after newline normalization, which is not exact-byte parity. Six new candidates were deferred rather than promoted on incidental tags or historical reports.

Refreshed Contentful license observations remain in manifest/change evidence without a manual gate. Backups remain disabled. The publisher's twelve-link sample had no new failures while the known Contentful rate-limit record remained explicit; neither establishes whole-catalog health. [Issue 22](https://github.com/JFusco/brain/issues/22) and its PR contain exact digest, actual checks and rollback.

## Project cleanup and selective collection

The [October 17 project cleanup](../journal/2026-10-17-project-cleanup.md) narrows automatic collection to topic notes and authored skill sources, excludes raw memory roots and implementation journals, and versions collection separately from candidate privacy approvals. Explicit capture and project integrations remain available. The Vercel plugin catalog has one complete hub; React and Next.js use focused links. Current implementation status is separate from preserved incident history.

Local source inspection removed four unused core exports, eight unused imports and redundant directory placeholders. Snapshot copies remain immutable evidence. The initial pass resolved eighteen irrelevant inbox records; a further twelve-candidate review resolved five more and retained seven mixed records. Cumulative rejections are 23, with 3,052 candidates still pending. All candidates were structurally screened, but the remaining inbox is not fully semantically curated. Git delivery is tracked in issue 27 on a branch from refreshed remote main; merge and publication are not implied.

The [cleanup reconciliation](../journal/2026-10-17-cleanup-reconciliation.md) records merged PR 28 and safe primary-checkout reconciliation with the original local state retained in a recovery stash. Final cleanup accounting is 38 rejected, 28 superseded and 3,009 pending from the original 3,075. Supersession requires full duplicate review and a retained replacement; all original bodies and provenance remain. The complete structural screen is separate from full semantic curation, which remains outstanding for retained evidence. Issue 30 updates the delivery record without changing collection policy or publishing new guidance.

## Retained inbox semantic curation

The [manual continuation](../journal/2026-10-17-retained-inbox-curation.md) fully reviews 117 additional candidates in ten bounded batches, rejecting 52 records with no reusable guidance/evidence, superseding one verified duplicate and retaining 64 useful or mixed records at the pre-publication checkpoint. Two officially verified lessons about React hydration and Next.js route parameters use one exact proposal; acceptance follows merged-byte verification. This begins semantic curation rather than completing the retained backlog. The ongoing plan and private coverage/disposition records remain explicit.

## Completed retained semantic audit

The [completion journal](../journal/2026-10-17-semantic-audit-complete.md) closes the manual review of all 2,955 post-publication retained baseline candidates. Final original-cohort accounting is 283 rejected, 65 superseded, one accepted and 2,726 useful or uncertain candidates pending. All 3,075 original bodies are unchanged; all duplicate replacement bodies and subsequent dispositions remain preserved. Earlier partial archives/counts are dated checkpoints, not the current outstanding-review state.

Completed semantic review does not imply publication or verification of every claim. Mixed evidence keeps specific useful portions and unresolved needs privately. Whole-candidate supersession preserves unique failure/version evidence; overlapping fragments remain separate when no complete replacement exists. The two verified React/Next.js lessons were accepted only after PR 34's exact merged bytes were checked.

Prevention combines selective automatic collection, exact capture deduplication, overlap checks and stale-first daily curation within the existing twelve-candidate budget. It reduces recurring noise; it does not promise zero future overlap, universal package compatibility or unattended operation while the local host is unavailable. Project queries use the selected application's dependencies and reviewed knowledge/official references without automatic project enrollment or instruction injection.

## October 18 claim conflict and bounded triage

The [October 18 journal](../journal/2026-10-18-cms-preview-guidance.md) records the two-source collector refresh and CMS-note revalidation. The copied Contentful skill's Preview/Sync claim conflicts with the official API contract. Curated guidance now states the API limitation and correct host/token selection, while preserving the vendor snapshot and distinguishing valid hashes from valid claims. No installed application or SDK was exercised.

Six individually reviewed candidates remain pending with exact-hash private triage records, concrete usefulness/uncertainty reasons and further evidence needed. None was rejected merely because it was historical, formatted as instructions or tagged incidentally. The heartbeat arrived about two minutes early; actual scheduled-agent timing and outcomes remain explicit. Backups remain disabled. [Issue 39](https://github.com/JFusco/brain/issues/39) holds exact digest, bounded link coverage, verification and rollback.

## Contentful documentation access repair

[Issue 41](https://github.com/JFusco/brain/issues/41) replaces a persistently throttled HTML landing-page pointer with two supported official Markdown references: API basics and JavaScript client libraries. Ordinary GET and the unchanged HEAD checker both return 200 for these pages. HTML landing/index routes still return real 429 responses to this client; no provider-wide cause or API-quota diagnosis is inferred. The official docs advertise Markdown as a page representation.

The exact registry proposal digest is `406d2573c1ed028a4db28ccced3494764ce680538c14446e5853e22bf6ebf366`. Existing source registrations, snapshots, license observations and reference-only skill status remain unchanged. The new links are scoped entry points, not a full catalog or installed-SDK compatibility guarantee. Prior failures stay retained; the retired unused URL leaves active coverage through normal registry reconciliation. No checker special case, retry exception, identity change or alert suppression is introduced. See [the access-repair journal](../journal/2026-10-18-contentful-documentation-access.md).

## Investigate recurring official-link warnings

Historical: phase 3 removed the investigator; warnings now appear in the weekly reference health issue.

[Issue 43](https://github.com/JFusco/brain/issues/43) extends the existing publisher with a documented investigation step, separate from the CLI checker: at most 12 new/due warning URLs, a private durable disposition/evidence ledger, semantic notification fingerprints, and narrow verified routing fixes in the existing single checked PR. Real access limits remain visible, but unchanged observations do not generate duplicate issues or alerts. No new source/host registration or code change is authorized. See the [runbook](link-warning-investigation.md) and [delivery journal](../journal/2026-10-18-daily-link-investigation.md). Configuration/readback and manual checks do not establish future unattended repair.

## Hosted official maintenance

Historical: phase 3 replaced this with the weekly reference health workflow.

[Issue 45](https://github.com/JFusco/brain/issues/45) moves official-reference refresh, bounded link investigation/publication and completion-linked verification to trusted GitHub-hosted runners. Private project collection and unpublished curation remain local; no private-state export or backup is part of the migration. See [hosted maintenance](hosted-maintenance.md) for the three-job boundary, optional historical-cache coverage, operational checkpoint retention, local handoff and separate manual/scheduled proof.

## Phase 1 simplification

[Issue 52](https://github.com/JFusco/brain/issues/52) removes upkeep that no longer earned its keep. The private `.state/registry-approval.json` receipt is gone: it made `lookup` fail on fresh clones and after merged registry PRs, while hosted setup rewrote it for whatever was checked out. Git history, PR review and the lock's per-source `policySha256` check now guard the registry (phase 3 later replaced `policySha256` with a registry-drift check). The disabled backup subsystem (module, CLI commands, maintenance hooks and config keys) is removed; existing private archives and keys were not touched, and the earlier backup sections above are historical. The wiki merge and issue reconciliation workflows are removed; the same-delivery rule records history. Other projects now use the [opt-in Brain skill](brain-skill.md). See the [phase 1 journal](../journal/2026-10-18-simplification-phase-1.md).

## October 19 Vercel plugin catalog refresh

The [catalog refresh journal](../journal/2026-10-19-vercel-plugin-refresh.md) records the existing approved source advancing to commit `e3219f801658b0488eb56a6cc49725be56f451d2`. Vercel Flags links enter the catalog as references; no skill installation, package compatibility claim or source registration follows from the refresh.

The [nested CMS hub repair](../journal/2026-10-19-nested-catalog-hubs.md) permits generated official sections in nested domain hubs while retaining the catalog-only prose guard.

The [shared CMS content journal](../journal/2026-10-19-shared-cms-content-guidance.md) records the first real manual rerun's capture-to-knowledge delivery, with documented block behavior separated from proposed migration practices and source-change warnings retained.

The [October 20 Contentful revalidation](../journal/2026-10-20-contentful-note-revalidation.md) preserves the Preview Sync conflict at the current pinned revision and corrects the CMS routing table using actual claim-level source review.

The [Contentstack skill-scope findings](../journal/2026-10-20-contentstack-skill-scope.md) distinguish starter-specific conventions from independently documented practices, with no automatic installation or cross-project compatibility assertion.

The [October 20 scheduled note review](../journal/2026-10-20-scheduled-note-revalidation.md) rechecks four existing React/CMS notes against refreshed references, retains the verified Preview conflict, and records an empty pending capture queue without inventing additions.

## October 22 asset migration guidance

The [asset migration journal](../journal/2026-10-22-asset-migration-guidance.md) records source-grounded CMS media/CMP boundaries, placement alt text, proposed asset organization and a version/path-specific correction to Contentstack CLI recovery advice. Native mapping retention does not itself establish duplicate-safe asset reruns. Proposal publication does not claim connected execution, and capture acceptance follows successful publication and run completion.

## npm installation guard

The [npm installation journal](../journal/2026-10-23-npm-install-guard.md) records root and viewer npm declarations to prevent ordinary accidental pnpm installs from generating competing lockfiles or symlinked dependencies. The installed pnpm refused both bounded install attempts before lockfile generation. Explicit overrides remain outside this guard; nightly cleanliness and managed-path checks stay enabled.

## October 23 native asset verification

The [native asset verification journal](../journal/2026-10-23-native-asset-verification.md) records independent native placement, original-byte and editor evidence; uncertainty settlement without rewriting history; and distinct branch/credential cleanup. Current official passages support seven note revalidations. Historical pilot outcomes remain unverified reports, and procedures remain proposed until exercised in their target projects.

## October 24 Sitecore migration evidence

The [Sitecore migration journal](../journal/2026-10-24-sitecore-migration-guidance.md) records one playbook for transport choice, planned media dependencies and mapping-evidence boundaries. Documented mechanisms support explicitly proposed workflows; unverified private experiment outcomes are not public success claims. Contentful Preview Sync guidance was rechecked against the new pin and live API contract. This was an explicitly requested manual pnpm verification run; it does not prove unattended execution or change the daily 5 p.m. schedule.

## October 24 SitecoreAI backlog batch 1

The [SitecoreAI batch 1 journal](../journal/2026-10-24-sitecore-ai-backlog-batch-1.md) records the first requested thin-domains-first backlog session: twelve SitecoreAI captures reviewed individually, one new playbook on REST update semantics and read-only inspection, and one browser-evidence capture left pending for a frontend batch. Proposed practices were not exercised against a connected environment.

## October 24 backlog batch 2

The [batch 2 journal](../journal/2026-10-24-backlog-batch-2.md) records twelve more individually reviewed captures: one new SitecoreAI playbook on verifying imports against native state, an upload-route extension to the migration playbook, and one agent-SDK capture left pending for an `_unsorted` batch.

## Compressed documentation index validation

The [October 25 repair journal](../journal/2026-10-25-compressed-documentation-indexes.md) records bounded gzip decoding independent of index URL extensions. A controlled response reproduced the binary-validator failure; live Schema.org verification succeeded with unchanged content but did not establish the original transient response encoding. Failure history and the daily schedule remain unchanged.

## October 25 accessible Motion loading

The [Motion loading journal](../journal/2026-10-25-motion-loading-guidance.md) records a recovered Schema.org refresh and one React lesson combining documented Motion/ARIA contracts with explicitly proposed loading practices. No package compatibility or browser acceptance is asserted.

The [Motion follow-up journal](../journal/2026-10-25-motion-loading-follow-up.md) records a manual capture review extending that note with preference composition, visible-shell loading and a proposed browser verification recipe; historical success claims remain unverified.

## October 26 CMS and tooling curation

The [CMS/tooling curation journal](../journal/2026-10-26-cms-and-tooling-curation.md) records an eight-source catalog refresh, nine CMS revalidations and five individually accounted-for captures. Graphify artifact/native-hook policy and agent-guidance portability remain version-scoped or proposed; live renderer-setting checks do not certify historical browser results.

## October 29 agent judgment contracts

The [agent judgment journal](../journal/2026-10-29-agent-judgment-guidance.md) separates explicit CLI invocation, effective screenshot resolution and Opus API output contracts. Live source checks support proposed harness practices without claiming executed integrations. Four React/frontend notes were revalidated while other stale signals remain visible. Original capture bodies and claim accounting remain private; independent content review and nightly completion still govern publication and acceptance.


## October 30 capacity and naming preflights

The [capacity and naming journal](../journal/2026-10-30-capacity-and-naming-preflights.md) distinguishes CLI transport limits, model context/output capacity and authorized read-only recovery. A separate Sitecore preflight keeps archived naming defaults, current target configuration and URL acceptance distinct. Two OpenAI notes are source-revalidated while other stale signals remain visible. Historical reports and proposed procedures do not become runtime acceptance claims; private whole-capture accounting and the existing independent-review/completion gates remain required.


## October 31 Contentful Preview revalidation

The [Preview revalidation journal](../journal/2026-10-31-contentful-preview-revalidation.md) records a current claim comparison after catalog refresh. The live Preview API contract still excludes Sync while the pinned skill retains a conflicting example. One existing note now separates documented API behavior from proposed application verification; earlier reviews remain in Git history.


## November 1 UI capture and request budgets

The [UI capture journal](../journal/2026-11-01-ui-capture-and-request-budgets.md) records source-checked control relationships, CSS hover methods, request/schema budgeting and proposed guarded browser capture. Conflicting vendor limits stay explicit, historical pilot counts remain unverified and one SitecoreAI note is revalidated without clearing other stale signals. Related captures share existing or focused notes; capture acceptance still requires independent review, guarded publication and successful nightly completion.


## November 2 checkpoints, profiling and refactors

The [checkpoint and refactor journal](../journal/2026-11-02-checkpoint-and-refactor-guidance.md) records nine individually reviewed captures, six focused new playbooks, an extension distinguishing Authoring and Delivery limits, and two source-revalidated model-selection notes. SQLite storage/rollback, isolated replay, batch attribution, feature layout, test pruning and file moves remain bounded proposed workflows with documented supporting mechanisms. Historical benchmark and completion claims are deliberately omitted; full private claim accounting and final nightly completion still govern capture acceptance. Other stale-note signals remain visible.


## November 3 dependency update and bot contracts

The [dependency automation journal](../journal/2026-11-03-dependency-update-guidance.md) records two linked tooling playbooks for first-party package updates and dependency-bot PR compatibility, plus claim-level revalidation of Claude model selection and explicit per-model effort defaults. Documented mechanisms support proposed adoption decisions; no bot installation, dispatch, workflow exception, package upgrade or model evaluation is implied. Private whole-capture accounting, independent content review and successful final completion remain the acceptance boundary; other stale guidance remains flagged.

## November 4 design handoff and browser gates

The [design handoff journal](../journal/2026-11-04-design-handoff-and-browser-gates.md) records image-fill retrieval, complete page-placement composition and consolidated Storybook/Vitest/Playwright verification guidance. Source bitmaps, rendered screenshots, executed tests and accessibility results have distinct evidence boundaries. Generator identity, download budgets and capture procedures remain proposed practices; incident counts and success reports are not generalized. The overdue Claude authoring note is revalidated with explicit loader version/session limits. Whole-capture accounting, fresh independent content review and successful final completion continue to govern acceptance.

## November 5 token and story names

The [naming journal](../journal/2026-11-05-token-and-story-naming.md) separates Tailwind spacing/container collisions from token ownership, and Storybook display names from template identity. Versioned source supports the limited lookup-order observation; naming and generator checks remain proposed practices. OpenAI authoring guidance is revalidated with host, invocation and trusted-rule boundaries. Private original evidence, separate content review and successful nightly completion remain the capture acceptance contract.

## November 6 durability and workflow contracts

The [durability and workflow journal](../journal/2026-11-06-durability-and-workflow-guidance.md) records SQLite connection/durable-intent choices, Husky/Graphify activation order, behavioral refusal assertions, Node test timing/isolation, CI cache scope, durable agent ownership and measured prompt-cache reuse. Versioned and rolling evidence remain distinct; private performance outcomes and incidental versions do not become guarantees. Next.js route-parameter guidance is revalidated against actual official pages. Proposed optimizations remain eligible for publication with explicit limits, while independent content review and final successful completion continue to precede capture acceptance.

## November 7 asset naming and accounting

The [asset naming and accounting journal](../journal/2026-11-07-asset-naming-and-accounting.md) records product-specific filename preflight, identity-supported CMP reconciliation, Sitecore media-name pilots, explicit timing denominators, accounting cost bases and honest vendor-operation telemetry. Documented mechanisms support bounded proposals; no upload, benchmark, billing reconciliation or implementation success is inferred. One Next.js note is source-revalidated while other stale signals remain. Private claim accounting, fresh separate content review and successful nightly completion continue to govern capture acceptance.

## November 8 CMS contracts and bot coordination

The [content journal](../journal/2026-11-08-cms-contracts-and-bot-coordination.md) records schema-to-component guidance, preview and browser-story boundaries, vocabulary provenance and dependency-bot coordination. Official evidence narrows blanket cache and validation claims. Proposed integrations and historical reports retain their limits; repository merge ownership remains authoritative. Private individual capture accounting and fresh exact-head content review precede final completion and acceptance.

## November 9 CMS delivery and operational evidence

The [delivery evidence journal](../journal/2026-11-09-cms-delivery-and-operational-evidence.md) records rendering-cost measurements, webhook selection, search freshness, Graph compatibility and Contracts, CSP reporting, browser API boundaries, connector identity and Launch allowance scope. Documented mechanisms support bounded proposals; historical incident claims and private commercial figures do not become current guarantees. Partial source checks retain older stale signals, and independent review plus successful final completion remain the capture-acceptance boundary.

## November 12 image contracts and model selection

The [image/model journal](../journal/2026-11-12-image-contracts-and-model-selection.md) distinguishes constrained CMS Image expansion, purpose-based alternatives and missing-data policy. Current model guidance corrects the Claude lineup and separates reasoning settings from endpoint tool support. Historical fixture outcomes are unverified reports, and production fallback remains a project decision. Partial stale checks retain their signals; independent content review and successful final completion continue to gate capture acceptance.


## November 14 OpenAI authoring revalidation

The [authoring revalidation journal](../journal/2026-11-14-openai-authoring-revalidation.md) records claim-level comparison against four official pages. The existing note separates duplicate skill selection from instruction merging and trusted command-rule configuration from prose discovery. No runtime loader, rule or API test is implied; other stale signals remain visible. The pending capture list was empty, so this run adds no capture disposition.


## November 15 publication acceptance and agent handoffs

The [publication and handoff journal](../journal/2026-11-15-publication-acceptance-and-handoffs.md) records SitecoreAI lifecycle-specific acceptance, identity-control diagnosis and workflow-effect scope, plus extensions to the existing agent-concurrency playbook. Shared role evidence, bounded recovery and lesson-exposure distinctions remain proposed practices. Documented API/protocol mechanisms do not establish connected CMS acceptance, live recovery or improved outcomes. Private capture accounting, independent exact-head content review and successful nightly completion still precede capture acceptance. Existing stale signals remain visible.


## November 16 Claude authoring revalidation

The [Claude authoring journal](../journal/2026-11-16-claude-authoring-revalidation.md) records source verification of the overdue skills/rules note. Invocation controls, temporary tool grants and instruction-loading hook evidence are distinct decisions. Existing portability guidance is linked rather than duplicated. No loader, permission or skill execution result is implied; other stale signals remain visible. There were no eligible pending captures at the review cutoff.


## November 17 component fit and model selection

The [component-fit journal](../journal/2026-11-17-component-fit-and-model-selection.md) distinguishes legal component placement, deployed behavior, author controls and active-feature measurement. Responsive artwork review separately checks meaning after delivery. Verified vendor mechanisms support proposed procedures without promoting historical pilots or incidental versions into general guarantees. Current OpenAI model/endpoint guidance replaces the older selection table while retaining dated history. Private whole-capture accounting, fresh separate review and successful nightly completion remain the acceptance boundary; unrelated stale signals remain flagged.


## November 18 security review revalidation

The [security review journal](../journal/2026-11-18-security-review-revalidation.md) records full source revalidation of the existing playbook. Version-qualified ASVS identifiers and CSP delivery mechanisms clarify evidence collection without implying application security acceptance. No captures were pending at the review cutoff; unrelated stale signals remain. Independent content review and successful nightly completion retain their separate publication roles.


## November 20 model and editor guidance

The [model and editor journal](../journal/2026-11-20-model-editor-revalidation.md) records source revalidation of three existing notes. Reusable API guidance, request-specific instructions and conversation continuity remain distinct contracts. Evaluation checklists and generator mappings stay explicitly proposed where the vendor sources do not establish them. Contentstack property references resolve the curriculum's instruction/help shorthand. Documentation checks do not establish runtime, CMS or accessibility acceptance; other stale signals remain visible.

## November 21 CMS branch and publishing decisions

The [CMS branch and publishing journal](../journal/2026-11-21-cms-branch-and-publishing-guidance.md) separates Contentstack schema merges from entry migration, publication environments and token cleanup. Revalidated Optimizely guidance distinguishes shared-block publication visibility from folder availability and editor access. Existing notes are extended rather than duplicated; historical reports and proposed verification procedures retain their limits. Fresh independent review and successful native completion still precede capture acceptance.


## November 22 CMP upload revalidation

The [CMP revalidation journal](../journal/2026-11-22-cmp-upload-revalidation.md) records current multipart transport/completion requirements and role-specific access boundaries. Full official HTML can contain a parameter table omitted by condensed excerpts; absence from an excerpt does not establish removal. Existing proposals and historical reports retain their limits, and direct CMP references remain outside catalog tracking. No technical contradiction or withdrawal was established by this bounded review.

## December 4 publication scope

Capture and review keep the technical condition, action and evidence another team can use. Engagement decisions and outcomes stay private even when names have been removed. The [cleanup journal](../journal/2026-12-04-general-guidance.md) records the audit and the publication criteria.

## December 4 map publication evidence

The [map and model journal](../journal/2026-12-04-map-publication-evidence.md) separates executed publishing from skipped jobs and source stamps from semantic graph checks. Upstream test assertions support proposed qualification, not a reproduced publisher result. The current Claude selection references were compared with the existing note; other stale signals remain. Engagement outcomes stay private, and capture acceptance follows independent review and final native completion.

## December 5 design handoff and model guidance

The [handoff and model journal](../journal/2026-12-05-design-handoff-and-model-guidance.md) separates native design bindings, selection context and nested sizing from generated application acceptance. Current OpenAI sources support dated model choices and instruction placement; no execution or cache result is implied. Existing notes are extended, and independent review plus successful final completion continue to gate capture acceptance.

## December 6 SitecoreAI contract revalidation

The [SitecoreAI contract journal](../journal/2026-12-06-sitecore-contract-revalidation.md) records terminal transfer acceptance, explicit REST target selection and archive-extraction limits. Official mechanisms support proposed checks; no connected CMS behavior is claimed. Existing playbooks are extended and unrelated stale signals remain visible.


## December 7 Motion container revalidation

The [Motion container journal](../journal/2026-12-07-motion-container-guidance.md) records the distinction between layout measurement in scrollable/fixed containers and viewport-trigger selection. Current official references support the API contracts; proposed application checks do not imply runtime or performance acceptance. The existing playbook is extended, while unrelated stale signals remain visible.


## December 8 design evidence and React cleanup

The [design evidence journal](../journal/2026-12-08-design-evidence-and-react-cleanup.md) separates design reuse from code reuse, semantic tokens from capture geometry, and export bounds from rendered-content verification. Existing notes are extended with labeled proposals; engagement outcomes stay private. React cleanup guidance was revalidated without claiming application execution. Exact-head independent review and successful native completion continue to gate acceptance.


## December 9 Claude skill retention

The [skill retention journal](../journal/2026-12-09-claude-skill-retention.md) records full source revalidation of the existing Claude authoring playbook. Compaction retention and tool-grant duration are separate documented contracts. Proposed checks remain unexercised, version limits stay explicit, and unrelated stale signals remain visible. Independent review and native merged-byte verification continue to gate publication acceptance.

## December 10 fresh review after privacy repair

The [privacy repair journal](../journal/2026-12-10-fresh-review-after-privacy-repair.md) records that a privacy-rejected head is never prepared or pushed. The repaired commit needs a fresh content review. That review approves every changed note or hub prose again and confirms that the rejected material is absent from the public diff. Existing exact-head and per-note validation already enforce the review shape, and a focused regression now covers it.

## December 10 capture coverage records

The [coverage record journal](../journal/2026-12-10-capture-coverage-records.md) defines the private record behind a fully accounted-for capture: original body hash, claim-to-note-section mappings by evidence type and explicit exclusion reasons. Unreproduced historical outcomes stay separate from proposed practices, and acceptance still follows publication verification and completion. The README holds the detail; AGENTS.md points to it.


## December 11 hydration storage scope

The [hydration scope journal](../journal/2026-12-11-hydration-storage-scope.md) distinguishes stored state applied after hydration from an entire browser-only component. Current React references support the narrower action and its version limits; no application result is claimed. Other stale signals remain visible, and exact-head independent review and native completion continue to gate publication.

## December 13 asset folder revalidation

The [asset folder journal](../journal/2026-12-13-asset-folder-revalidation.md) records support-reviewed folder limits, local-folder copy boundaries and AEM version-specific guidance. Existing proposals remain distinct from documented mechanisms. Other stale signals remain visible; no pending captures were selected. Independent review and native verification continue to gate publication acceptance.

## Reviewing relationships

The [nightly comparison](../journal/2026-12-14-relationship-review.md) proposes
connections between published notes without touching the inbox. Only a reviewed
knowledge change adds a real link. Private analysis can fail without invalidating
a claim. Preserve the gap instead of treating it as a neutral assessment.

The [reading direction experiment](../journal/2026-12-20-reading-directions.md)
checks one missing return link at a time outside nightly curation. Use
`node scripts/relationships.mjs --directions` to inspect reach and rank.
An improvement in a fixed question does not establish better task outcomes.
The [suggested reading preview](../journal/2026-12-20-suggested-reading.md)
shows which decision a candidate might support and where version checks
remain open. Keep these simulations separate from completed nightly evidence.
The [reading gap preview](../journal/2026-12-20-reading-gaps.md) uses the
fixed answer key to identify missed support and lists explicitly marked
documentation conflicts separately. Neither observation justifies an edit on its own.
The [agent decision trial](../journal/2026-12-20-agent-decisions.md) found
more supporting reads and a tie on all six decisions. Keep the current
nightly behavior. Assess decisions separately from reach and consultation.

The [nightly review shortlist](../journal/2026-12-20-stale-review-rotation.md)
is [selected on refreshed main](../journal/2026-12-21-refreshed-shortlist.md)
after the catalog and link stage. The earlier claim remains the comparison baseline.
The shortlist rotates with completed scheduled runs so persistent source changes leave room
for overdue notes. This changes which warnings the curator sees. The curator
still decides what the evidence supports.

[File comparisons](../journal/2026-12-20-cited-file-changes.md) refine the
curator's priority when a repository changes outside the pinned citations.
Keep the warning and the original evidence date until the claims are reviewed.


## December 14 asset capability limits

The [asset capability journal](../journal/2026-12-14-asset-capability-limits.md) records the distinction between illustrated and supported metadata fields, and conflicting published folder counts. A documented conflict stays due for review; it is not resolved by choosing a number or advancing a hash. Existing proposals retain their limits, and independent content review plus native merged-byte verification continue to gate publication.

## December 15 local event and timing contracts

The [timing and event journal](../journal/2026-12-15-local-event-and-timing-contracts.md) separates response loss from latency, hook completion from delivery, exported shape from cross-field validity, and validation from privacy projection. Procedures remain proposed and historical experiments stay private. CLI settings were revalidated against current primary references; unrelated stale signals remain visible. Fresh independent review and successful native completion still precede capture acceptance.

## December 16 desktop and event guidance

The [desktop and event journal](../journal/2026-12-16-desktop-and-event-guidance.md) separates reachable controls, process access, artifact identity and input attribution from application acceptance. Existing validation and SQLite notes gain focused extensions; two frontend playbooks are revalidated. Proposed procedures retain their limits, unchanged dated advice retains its review signals, and independent review plus native merged-byte verification remain required.

## December 18 scoped session evidence

The [scoped session journal](../journal/2026-12-18-scoped-session-evidence.md) records versioned CCX discovery and evidence boundaries, disclosure command distinctions and the continuing Contentful Preview/Sync documentation conflict. Source inspection does not establish runtime reproduction. Private histories remain separate from reusable guidance, and fresh independent review plus native completion still gate acceptance.

## December 20 input and result authority

The [input and result journal](../journal/2026-12-20-input-and-result-authority.md) distinguishes input delivery, editable draft ownership, disclosure authorization and completed-run saves. Proposed controls retain their application-specific limits. Capacity guidance uses current primary references; unrelated stale flags remain. Historical outcomes stay private, and independent content review plus native completion continue to precede capture acceptance.

## December 20 framework guidance review

The [Tailwind review](../journal/2026-12-20-tailwind-review.md) records the source checks for stylesheet loading, token emission and sizing lookup order.

The [Next.js review](../journal/2026-12-20-nextjs-review.md) records the source checks for route parameters, documentation versions and registered mock files.

## December 20 Contentstack review

The [Contentstack review](../journal/2026-12-20-contentstack-review.md) records the source checks for editor instructions, site fallbacks and CLI import recovery.

The [Contentstack modeling review](../journal/2026-12-20-contentstack-modeling.md) records the source checks for delivery types, field visibility and asset ownership.

The [Contentstack operations review](../journal/2026-12-20-contentstack-operations.md) records the source checks for Kickstart, Launch capacity and branch isolation.

## December 20 Optimizely review

The [Optimizely ownership review](../journal/2026-12-20-optimizely-ownership.md) records the source checks for media placement and shared editorial ownership.

The [Optimizely contract review](../journal/2026-12-20-optimizely-contracts.md) records the source checks for Graph contracts, component selection and fixture validation.

## December 20 SitecoreAI review

The [SitecoreAI planning review](../journal/2026-12-20-sitecore-migration-planning.md) records the source checks for variants, naming and transfer dependencies.

The [SitecoreAI import review](../journal/2026-12-20-sitecore-native-state.md) records the source checks for REST scope and native field readback.

The [SitecoreAI publication review](../journal/2026-12-20-sitecore-publication.md) records the source checks for workflow restrictions, webhook decisions and search evidence.

## December 20 CMS source selection

The [CMS routing review](../journal/2026-12-20-cms-preview-routing.md) records the source checks for Contentful Preview and product-specific SDK guidance.

## December 20 asset and design reviews

The [asset and interaction review](../journal/2026-12-20-asset-placement.md) records the source checks for folder scope, image references and hover behavior.

## December 20 Storybook review

The [Storybook review](../journal/2026-12-20-storybook-evidence.md) records the source checks for story names, template content and browser tests.

## December 20 accessibility review

The [accessibility review](../journal/2026-12-20-accessible-controls.md) records the source checks for focus visibility and image alternatives.

## December 20 design handoff review

The [frontend review](../journal/2026-12-20-design-context.md) records the source checks for design evidence and artwork placement.

## December 20 React review

The [React review](../journal/2026-12-20-react-loading.md) records the source checks for loading boundaries and motion features.

## December 20 TypeScript review

The [TypeScript review](../journal/2026-12-20-typescript-layout.md) records the source checks for import ownership and package optimization.

## December 20 rendering review

The [rendering review](../journal/2026-12-20-rendering-cost.md) records the source checks for CMS contracts and responsive image loading.

## December 20 SQLite review

The [SQLite review](../journal/2026-12-20-sqlite-replay.md) records the source checks for connections, replay and immutable checkpoints.

## December 20 application security review

The [application review](../journal/2026-12-20-security-scope.md) records the source checks for versioned requirements and CSP delivery.

## December 20 OpenAI review

The [OpenAI review](../journal/2026-12-20-openai-guidance.md) records the source checks for model selection and skill discovery.

## December 20 Claude model review

The [Claude output review](../journal/2026-12-20-claude-output.md) records the source checks for model selection and structured responses.

## December 20 Claude context review

The [Claude context review](../journal/2026-12-20-claude-context.md) records the source checks for rule discovery and cache accounting.

## December 20 agent workflow review

The [agent workflow review](../journal/2026-12-20-agent-contracts.md) records the source checks for CLI contracts, shared guidance and concurrency.

## December 20 repository tools review

The [repository tools review](../journal/2026-12-20-tooling-layout.md) records the source checks for code maps, file moves and hooks.

## December 20 delivery review

The [delivery review](../journal/2026-12-20-delivery-checks.md) records the source checks for dependency updates, bot PRs and CI evidence.

## December 21 testing review

The [test evidence review](../journal/2026-12-21-test-cost.md) records the source checks for behavioral coverage, Node and batch timing.

## December 21 capture review

The [capture review](../journal/2026-12-21-capture-boundaries.md) records the source checks for UI state, vision inputs and navigation.

## December 21 operations review

The [operations review](../journal/2026-12-21-workflow-counts.md) records the source checks for vendor operations and workflow accounting.

## December 21 CMS hub review

The [CMS hub review](../journal/2026-12-21-cms-hub-guidance.md) records the source checks for WordPress coverage and Webflow setup.

The [four CMS decisions](../journal/2026-12-21-cms-decisions.md) record the remaining folder limit conflict and the SDK query caveat.

The [catalog tracking procedure](../journal/2026-12-21-catalog-tracking.md) separates a reusable refresh issue from the evidence for each attempt.


## December 21 model and desktop guidance

The [model and desktop journal](../journal/2026-12-21-model-and-desktop-guidance.md) records a source-grounded Claude lineup correction, proposed packaged web-view and access/activity checks, and focused Next.js clarifications. Existing notes retain the lessons; private incident outcomes stay out of published guidance. Partial stale-note review does not clear unrelated flags, and documentation comparison is distinct from application or model acceptance.
