# Graph Report - brain  (2026-12-26)

## Corpus Check
- 315 files · ~98,148 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1583 nodes · 6164 edges · 53 communities (51 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 241 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4f676bd3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- metrics.js
- nightly.mjs
- styleguide.js
- hosted/setup.mjs
- button
- stage.mjs
- $
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- config
- switch.js
- revisions.js
- memory.mjs
- wiki-graph.cjs
- network.js
- projectContext
- common.cjs
- outcome-review.js
- audit-plan-candidates.cjs
- main.js
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- sha
- now
- guidance-graph.mjs
- plans.cjs
- api
- time.mjs
- element
- on-merge-sync.cjs
- lock.mjs
- ref_node_path
- submitButton
- workspace.js
- reconcile-merges.cjs
- snapshot
- ref_node_fs
- at
- tree/hosted/weekly.mjs
- retired-links.cjs
- private-paths.mjs
- validate_pr_body.cjs
- inbox/commands.mjs
- revision-contract.js
- dates.cjs
- writeJSON
- is-pin-courier-pr.cjs
- snapshot.mjs
- details.js
- connectReports

## God Nodes (most connected - your core abstractions)
1. `element()` - 164 edges
2. `$` - 118 edges
3. `at()` - 103 edges
4. `sha()` - 92 edges
5. `button()` - 90 edges
6. `readJSON()` - 69 edges
7. `now()` - 52 edges
8. `config()` - 50 edges
9. `writeJSON()` - 48 edges
10. `noSymlinks()` - 39 edges

## Surprising Connections (you probably didn't know these)
- `show()` --indirect_call--> `checks()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/branch/nightly/checks.mjs
- `draw()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/flow.js → scripts/lib/branch/official/fetch.mjs
- `forget()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/selection.js → scripts/lib/branch/official/fetch.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `committed()` --indirect_call--> `entry()`  [INFERRED]
  scripts/lib/tree/receiver/stage.mjs → web/brain/ui/memory/revisions.js

## Import Cycles
- None detected.

## Communities (53 total, 2 thin omitted)

### Community 0 - "metrics.js"
Cohesion: 0.15
Nodes (27): activityText(), domainCoverage(), neighborhood(), overviewReferences(), usageText(), emitActiveParticles(), eventStream(), markActivity() (+19 more)

### Community 1 - "nightly.mjs"
Cohesion: 0.16
Nodes (38): approvedCaptures(), declaredCaptures(), remotePR(), CHECKS, checks(), approvalFile(), branchFile(), privateFile() (+30 more)

### Community 2 - "styleguide.js"
Cohesion: 0.08
Nodes (45): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+37 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (51): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+43 more)

### Community 4 - "button"
Cohesion: 0.13
Nodes (31): button(), submitButton(), connections(), edges(), flow(), draw(), svg(), showFolderCounts() (+23 more)

### Community 5 - "stage.mjs"
Cohesion: 0.08
Nodes (37): here, receive(), root, sha(), verified(), visit(), ./scripts/lib/branch/capture/automatic-request.mjs, ./scripts/lib/branch/platform/config.mjs (+29 more)

### Community 6 - "$"
Cohesion: 0.20
Nodes (28): $, navigate(), opener(), setNavigator(), adoptSession(), renderComparison(), renderFeedback(), bindGuidanceActions() (+20 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.12
Nodes (23): verifyWithdrawal(), knowledgeProblems(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote(), emitted() (+15 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (26): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+18 more)

### Community 9 - "plans.cjs"
Cohesion: 0.10
Nodes (28): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+20 more)

### Community 10 - "config"
Cohesion: 0.12
Nodes (33): authorizeAutomatic(), ownerOnly(), readGrants(), automaticRequest(), hex(), MAX_REQUEST_BYTES, transportEnvelope(), uuid() (+25 more)

### Community 11 - "switch.js"
Cohesion: 0.18
Nodes (25): picker(), acknowledge(), isWrite(), projectState(), recordActions(), mutate(), missingProject(), notice() (+17 more)

### Community 12 - "revisions.js"
Cohesion: 0.17
Nodes (23): project(), explore(), dispose(), mode(), show(), view(), figures(), close() (+15 more)

### Community 13 - "memory.mjs"
Cohesion: 0.09
Nodes (34): allowed, baselineSections, calendarDay(), confirmations, digest(), privateActions, provenance, setupCandidateKey() (+26 more)

### Community 14 - "wiki-graph.cjs"
Cohesion: 0.28
Nodes (15): ensureInside(), slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+7 more)

### Community 15 - "network.js"
Cohesion: 0.19
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, state, animate() (+15 more)

### Community 16 - "projectContext"
Cohesion: 0.13
Nodes (32): publishedSearch(), projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), directions(), common (+24 more)

### Community 17 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 18 - "outcome-review.js"
Cohesion: 0.11
Nodes (37): sources(), confirmAction(), checkResult(), labels, continuation(), handoff(), line(), outcomeInspector() (+29 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 20 - "main.js"
Cohesion: 0.16
Nodes (18): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hash(), addBackgroundStars(), addNebulae(), converge (+10 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (22): input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle(), showResults() (+14 more)

### Community 24 - "sha"
Cohesion: 0.17
Nodes (26): installedEntries(), visit(), pinnedPackage(), file(), identity(), checkPackageRelease(), catalog(), { file: packageFile, identity: packageIdentity } (+18 more)

### Community 25 - "now"
Cohesion: 0.16
Nodes (26): reconcileAutomaticMerges(), activeAttempt(), attemptSummary(), claimRefusal(), LEDGER, MAX_ATTEMPTS, REASON_CODE, saveLedger() (+18 more)

### Community 26 - "guidance-graph.mjs"
Cohesion: 0.47
Nodes (8): current(), describe(), nodeOf(), priority(), reason, section(), compare(), explain()

### Community 27 - "plans.cjs"
Cohesion: 0.17
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+12 more)

### Community 28 - "api"
Cohesion: 0.14
Nodes (22): hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible(), position(), externalActivity(), newSession() (+14 more)

### Community 29 - "time.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

### Community 30 - "element"
Cohesion: 0.11
Nodes (44): actionRow(), switchInput(), element(), acknowledgements, activated(), named(), object(), pendingJob() (+36 more)

### Community 31 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (37): require, fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern() (+29 more)

### Community 32 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 33 - "ref_node_path"
Cohesion: 0.15
Nodes (27): approvedDesktop(), checkDashboard(), fileHash(), fingerprint(), visit(), launcherHash(), desktopRegistration(), hook() (+19 more)

### Community 34 - "submitButton"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 35 - "workspace.js"
Cohesion: 0.10
Nodes (30): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+22 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "snapshot"
Cohesion: 0.14
Nodes (32): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+24 more)

### Community 38 - "ref_node_fs"
Cohesion: 0.17
Nodes (20): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+12 more)

### Community 39 - "at"
Cohesion: 0.17
Nodes (25): cleanExcerptCache(), readExcerpt(), storeExcerpt(), guidanceState(), publishedGuidance(), linkPool(), linkSummary(), excerpt() (+17 more)

### Community 40 - "tree/hosted/weekly.mjs"
Cohesion: 0.31
Nodes (11): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, deliver() (+3 more)

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "inbox/commands.mjs"
Cohesion: 0.15
Nodes (29): liveAuthority(), pendingCapture(), queueHealth(), publicationMappings(), refreshSummary(), summary(), exclusions, matches() (+21 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 47 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 48 - "writeJSON"
Cohesion: 0.17
Nodes (24): bounded(), keepLink(), officialHosts(), restorePrevious(), STATES, lookupEntries(), webURL(), catalogBytes() (+16 more)

### Community 50 - "snapshot.mjs"
Cohesion: 0.17
Nodes (16): indexLookupLinks(), rankEntries(), index, indexLinks(), indexNote(), searchID(), sectionMatch(), sectionTokens() (+8 more)

### Community 51 - "details.js"
Cohesion: 0.25
Nodes (11): resolveLink(), renderMarkdown(), blocks(), inline(), currentSession(), dropSession(), choose(), healthText() (+3 more)

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `metrics.js`, `styleguide.js`, `workspace.js`, `button`, `submitButton`, `$`, `plans.cjs`, `switch.js`, `revisions.js`, `network.js`, `outcome-review.js`, `details.js`, `office.js`, `api`?**
  _High betweenness centrality (0.212) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08357685563997662 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `revisions.js` to `nightly.mjs`, `workspace.js`, `button`, `switch.js`, `element`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05960755275823769 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `switch.js` to `workspace.js`, `$`, `outcome-review.js`, `sha`, `element`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `button` be split into smaller, more focused modules?**
  _Cohesion score 0.12659698025551683 - nodes in this community are weakly interconnected._
- **Should `stage.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07751937984496124 - nodes in this community are weakly interconnected._