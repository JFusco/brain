# Graph Report - brain  (2026-12-27)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1581 nodes · 6154 edges · 57 communities (54 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 241 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6764557e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- nightly.mjs
- styleguide.js
- styleguide.js
- outcome-graph.js
- readJSON
- config
- api-post.mjs
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- registry.mjs
- button
- archive-plan.cjs
- metrics.js
- $
- stage.mjs
- workspace.js
- on-merge-sync.cjs
- lib/controls.js
- audit-plan-candidates.cjs
- memory-hooks.mjs
- permission-contract.js
- routing.cjs
- office.js
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- plans.cjs
- inbox/commands.mjs
- projectContext
- main.js
- relationships/report.mjs
- tree/hosted/weekly.mjs
- refresh-issue-state.cjs
- submitButton
- route.mjs
- reconcile-merges.cjs
- lock.mjs
- private-paths.mjs
- sections.mjs
- common.cjs
- retired-links.cjs
- reconcile-merges.cjs
- validate_pr_body.cjs
- snapshot.mjs
- revision-contract.js
- memory/activity.js
- retired-links.cjs
- capture-nebula.js
- validate_pr_body.cjs
- lesson-evidence.js
- connectReports
- renderMarkdown
- vite.config.js
- revision-contract.js
- is-pin-courier-pr.cjs
- pnpm-workspace.yaml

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
- `inspect()` --indirect_call--> `sources()`  [INFERRED]
  web/brain/ui/memory/outcome-review.js → scripts/quality/check-architecture.mjs
- `committed()` --indirect_call--> `entry()`  [INFERRED]
  scripts/lib/tree/receiver/stage.mjs → web/brain/ui/memory/revisions.js
- `stageReceiver()` --indirect_call--> `entry()`  [INFERRED]
  scripts/lib/tree/receiver/stage.mjs → web/brain/ui/memory/revisions.js
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js

## Import Cycles
- None detected.

## Communities (57 total, 3 thin omitted)

### Community 0 - "nightly.mjs"
Cohesion: 0.13
Nodes (45): approvedCaptures(), declaredCaptures(), remotePR(), CHECKS, checks(), git(), verifyMerged(), approvalFile() (+37 more)

### Community 1 - "styleguide.js"
Cohesion: 0.08
Nodes (46): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+38 more)

### Community 2 - "styleguide.js"
Cohesion: 0.08
Nodes (38): binary, expected, files, gh, profile, result, ACCEPT, fetchDocumentationCatalog() (+30 more)

### Community 3 - "outcome-graph.js"
Cohesion: 0.07
Nodes (40): sources(), captions, detail(), flowMap(), draw(), node(), place(), steps (+32 more)

### Community 4 - "readJSON"
Cohesion: 0.14
Nodes (36): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), linkSummary(), reconcileAutomaticMerges(), activeAttempt() (+28 more)

### Community 5 - "config"
Cohesion: 0.12
Nodes (37): authorizeAutomatic(), ownerOnly(), readGrants(), automaticRequest(), hex(), MAX_REQUEST_BYTES, transportEnvelope(), uuid() (+29 more)

### Community 6 - "api-post.mjs"
Cohesion: 0.09
Nodes (37): note(), PINNED, postApi(), allowed, baselineSections, calendarDay(), confirmations, digest() (+29 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.11
Nodes (29): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+21 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (37): cleanExcerptCache(), readExcerpt(), storeExcerpt(), excerpt(), fetchExcerpt(), reviewState(), current(), read() (+29 more)

### Community 9 - "plans.cjs"
Cohesion: 0.15
Nodes (24): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+16 more)

### Community 10 - "registry.mjs"
Cohesion: 0.12
Nodes (33): publishedGuidance(), linkPool(), lookupEntries(), webURL(), officialSections(), catalogBytes(), catalogHosts(), catalogPath() (+25 more)

### Community 11 - "button"
Cohesion: 0.14
Nodes (32): button(), confirmAction(), checkResult(), labels, continuation(), handoff(), correction(), trackOutcome() (+24 more)

### Community 12 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (38): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+30 more)

### Community 13 - "metrics.js"
Cohesion: 0.14
Nodes (31): domainCoverage(), neighborhood(), overviewReferences(), usageText(), loadGraph(), renderInventory(), tween(), navigate() (+23 more)

### Community 14 - "$"
Cohesion: 0.19
Nodes (30): $, api(), currentSession(), dropSession(), renderComparison(), choose(), healthText(), loadNote() (+22 more)

### Community 15 - "stage.mjs"
Cohesion: 0.09
Nodes (30): here, receive(), root, sha(), verified(), visit(), canonical(), digest() (+22 more)

### Community 16 - "workspace.js"
Cohesion: 0.16
Nodes (28): picker(), choices(), lessonPanel(), supportsLessons(), projectState(), recordActions(), disableButton(), missingProject() (+20 more)

### Community 17 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 18 - "lib/controls.js"
Cohesion: 0.15
Nodes (23): submitButton(), connections(), edges(), flow(), draw(), svg(), graph(), select() (+15 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.18
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, animate(), motion() (+15 more)

### Community 20 - "memory-hooks.mjs"
Cohesion: 0.19
Nodes (25): approvedDesktop(), checkDashboard(), fileHash(), fingerprint(), visit(), launcherHash(), desktopRegistration(), hook() (+17 more)

### Community 21 - "permission-contract.js"
Cohesion: 0.14
Nodes (26): project(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob() (+18 more)

### Community 22 - "routing.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 23 - "office.js"
Cohesion: 0.15
Nodes (26): explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts(), missingChat() (+18 more)

### Community 24 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 25 - "routing.cjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 26 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 27 - "plans.cjs"
Cohesion: 0.22
Nodes (22): switchInput(), element(), checkout(), clients, folderCoverage(), permission(), showEmpty(), hasPlan() (+14 more)

### Community 28 - "inbox/commands.mjs"
Cohesion: 0.17
Nodes (20): liveAuthority(), pendingCapture(), queueHealth(), publicationMappings(), refreshSummary(), summary(), exclusions, matches() (+12 more)

### Community 29 - "projectContext"
Cohesion: 0.20
Nodes (17): projectContext(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current(), describe() (+9 more)

### Community 30 - "main.js"
Cohesion: 0.21
Nodes (15): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+7 more)

### Community 31 - "relationships/report.mjs"
Cohesion: 0.20
Nodes (19): directions(), compatibleNotes(), gaps(), link(), plain(), previewStamp(), reading(), readingRole() (+11 more)

### Community 32 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (18): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+10 more)

### Community 33 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 34 - "submitButton"
Cohesion: 0.20
Nodes (18): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+10 more)

### Community 35 - "route.mjs"
Cohesion: 0.31
Nodes (16): captureLookup(), metricsWarning(), record(), beginLookupActivity(), checkedEvent(), domainHub(), lookupActivityFailed(), recordCaptureActivity() (+8 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 37 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 38 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 39 - "sections.mjs"
Cohesion: 0.24
Nodes (13): common, discover(), key(), phrases(), rankEntries(), index, indexNote(), noteAliases() (+5 more)

### Community 40 - "common.cjs"
Cohesion: 0.18
Nodes (15): main(), parse(), fs, main(), parse(), path, atomicWrite(), crypto (+7 more)

### Community 41 - "retired-links.cjs"
Cohesion: 0.26
Nodes (11): database(), day(), eventsAfter(), latestSequence(), summary(), pendingIntake(), snapshot(), feedback() (+3 more)

### Community 42 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 44 - "snapshot.mjs"
Cohesion: 0.27
Nodes (8): indexLookupLinks(), indexLinks(), addCatalogs(), addPointers(), createGraph(), https(), nodeID(), addLinks()

### Community 45 - "revision-contract.js"
Cohesion: 0.36
Nodes (12): ensureInside(), slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+4 more)

### Community 46 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 47 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 48 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

### Community 49 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 50 - "lesson-evidence.js"
Cohesion: 0.33
Nodes (8): clients, date, evidence, evidenceList(), freshness, item(), label(), topic()

### Community 51 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

### Community 52 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 54 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `plans.cjs` to `styleguide.js`, `submitButton`, `outcome-graph.js`, `button`, `validate_pr_body.cjs`, `metrics.js`, `$`, `memory/activity.js`, `workspace.js`, `lib/controls.js`, `audit-plan-candidates.cjs`, `lesson-evidence.js`, `permission-contract.js`, `office.js`, `office.js`, `main.js`?**
  _High betweenness centrality (0.194) - this node is a cross-community bridge._
- **Should `nightly.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12540792540792542 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `office.js` to `nightly.mjs`, `button`, `workspace.js`, `lib/controls.js`, `permission-contract.js`, `plans.cjs`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08248587570621468 - nodes in this community are weakly interconnected._
- **Why does `$` connect `$` to `styleguide.js`, `submitButton`, `outcome-graph.js`, `button`, `validate_pr_body.cjs`, `metrics.js`, `memory/activity.js`, `workspace.js`, `lib/controls.js`, `audit-plan-candidates.cjs`, `lesson-evidence.js`, `permission-contract.js`, `office.js`, `office.js`, `plans.cjs`, `main.js`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._
- **Should `outcome-graph.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07402031930333818 - nodes in this community are weakly interconnected._