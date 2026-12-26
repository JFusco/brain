# Graph Report - brain  (2026-12-26)

## Corpus Check
- 299 files · ~92,694 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1494 nodes · 5801 edges · 53 communities (51 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 236 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3a2cef52`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- metrics.js
- writeJSON
- styleguide.js
- config
- lib/controls.js
- permission-contract.js
- plans.cjs
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- sha
- workspace.js
- explore.js
- api-post.mjs
- on-merge-sync.cjs
- snapshot
- reading.mjs
- common.cjs
- button
- audit-plan-candidates.cjs
- stale.mjs
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- $
- now
- projectContext
- plans.cjs
- network.js
- ref_node_fs
- element
- refresh-issue-state.cjs
- main.js
- memory-hooks.mjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- route.mjs
- wiki-graph.cjs
- events.js
- lesson-evidence.js
- retired-links.cjs
- private-paths.mjs
- validate_pr_body.cjs
- discover.mjs
- revision-contract.js
- capture-nebula.js
- readJSON
- renderMarkdown
- snapshot.mjs
- connectReports
- is-pin-courier-pr.cjs

## God Nodes (most connected - your core abstractions)
1. `element()` - 164 edges
2. `$` - 118 edges
3. `at()` - 99 edges
4. `button()` - 90 edges
5. `sha()` - 83 edges
6. `readJSON()` - 67 edges
7. `config()` - 49 edges
8. `now()` - 48 edges
9. `writeJSON()` - 46 edges
10. `snapshot()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `show()` --indirect_call--> `checks()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/branch/nightly/checks.mjs
- `draw()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/flow.js → scripts/lib/branch/official/fetch.mjs
- `forget()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/selection.js → scripts/lib/branch/official/fetch.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `show()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (53 total, 2 thin omitted)

### Community 0 - "metrics.js"
Cohesion: 0.14
Nodes (31): domainCoverage(), neighborhood(), overviewReferences(), usageText(), loadGraph(), renderInventory(), tween(), navigate() (+23 more)

### Community 1 - "writeJSON"
Cohesion: 0.22
Nodes (30): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+22 more)

### Community 2 - "styleguide.js"
Cohesion: 0.08
Nodes (46): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+38 more)

### Community 3 - "config"
Cohesion: 0.06
Nodes (53): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+45 more)

### Community 4 - "lib/controls.js"
Cohesion: 0.15
Nodes (23): submitButton(), connections(), edges(), flow(), draw(), svg(), graph(), select() (+15 more)

### Community 5 - "permission-contract.js"
Cohesion: 0.14
Nodes (26): project(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob() (+18 more)

### Community 6 - "plans.cjs"
Cohesion: 0.19
Nodes (24): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+16 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.08
Nodes (37): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), publishedGuidance() (+29 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (38): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+30 more)

### Community 9 - "plans.cjs"
Cohesion: 0.07
Nodes (40): sources(), captions, detail(), flowMap(), draw(), node(), place(), steps (+32 more)

### Community 10 - "sha"
Cohesion: 0.11
Nodes (44): cleanExcerptCache(), readExcerpt(), storeExcerpt(), fetchExcerpt(), installedEntries(), visit(), pinnedPackage(), file() (+36 more)

### Community 11 - "workspace.js"
Cohesion: 0.16
Nodes (28): picker(), choices(), lessonPanel(), supportsLessons(), projectState(), recordActions(), disableButton(), missingProject() (+20 more)

### Community 12 - "explore.js"
Cohesion: 0.15
Nodes (26): explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts(), missingChat() (+18 more)

### Community 13 - "api-post.mjs"
Cohesion: 0.10
Nodes (32): note(), PINNED, postApi(), allowed, baselineSections, calendarDay(), confirmations, digest() (+24 more)

### Community 14 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 15 - "snapshot"
Cohesion: 0.26
Nodes (11): eventsAfter(), latestSequence(), pendingIntake(), snapshot(), events(), getApi(), assetFile(), isLocalRequest() (+3 more)

### Community 16 - "reading.mjs"
Cohesion: 0.19
Nodes (19): directions(), compatibleNotes(), gaps(), link(), plain(), previewStamp(), reading(), readingRole() (+11 more)

### Community 17 - "common.cjs"
Cohesion: 0.18
Nodes (15): main(), parse(), fs, main(), parse(), path, atomicWrite(), crypto (+7 more)

### Community 18 - "button"
Cohesion: 0.14
Nodes (32): button(), confirmAction(), checkResult(), labels, continuation(), handoff(), correction(), trackOutcome() (+24 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 20 - "stale.mjs"
Cohesion: 0.32
Nodes (11): coordinatorLedger(), markdownLinks(), catalogPath(), readCatalog(), verifiedCatalog(), citedFiles(), compareCitations(), fileHash() (+3 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.09
Nodes (29): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+21 more)

### Community 22 - "routing.cjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 24 - "$"
Cohesion: 0.19
Nodes (30): $, api(), currentSession(), dropSession(), renderComparison(), choose(), healthText(), loadNote() (+22 more)

### Community 25 - "now"
Cohesion: 0.14
Nodes (28): activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger(), git() (+20 more)

### Community 26 - "projectContext"
Cohesion: 0.22
Nodes (17): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current() (+9 more)

### Community 27 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 28 - "network.js"
Cohesion: 0.18
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, animate(), motion() (+15 more)

### Community 29 - "ref_node_fs"
Cohesion: 0.16
Nodes (24): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+16 more)

### Community 30 - "element"
Cohesion: 0.22
Nodes (22): switchInput(), element(), checkout(), clients, folderCoverage(), permission(), showEmpty(), hasPlan() (+14 more)

### Community 31 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 32 - "main.js"
Cohesion: 0.21
Nodes (15): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+7 more)

### Community 33 - "memory-hooks.mjs"
Cohesion: 0.12
Nodes (34): approvedDesktop(), checkDashboard(), fileHash(), fingerprint(), visit(), launcherHash(), desktopRegistration(), hook() (+26 more)

### Community 34 - "submitButton"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 37 - "route.mjs"
Cohesion: 0.18
Nodes (21): database(), day(), captureLookup(), metricsWarning(), record(), beginLookupActivity(), checkedEvent(), domainHub() (+13 more)

### Community 38 - "wiki-graph.cjs"
Cohesion: 0.36
Nodes (12): ensureInside(), slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+4 more)

### Community 39 - "events.js"
Cohesion: 0.20
Nodes (18): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+10 more)

### Community 40 - "lesson-evidence.js"
Cohesion: 0.33
Nodes (8): clients, date, evidence, evidenceList(), freshness, item(), label(), topic()

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "discover.mjs"
Cohesion: 0.23
Nodes (11): excerpt(), publishedSearch(), common, discover(), key(), phrases(), rankEntries(), noteAliases() (+3 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 47 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

### Community 48 - "readJSON"
Cohesion: 0.15
Nodes (26): bounded(), keepLink(), officialHosts(), restorePrevious(), STATES, classify(), retryDelay(), linkPool() (+18 more)

### Community 49 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 50 - "snapshot.mjs"
Cohesion: 0.22
Nodes (14): indexLookupLinks(), lookupEntries(), webURL(), index, indexLinks(), indexNote(), searchID(), sectionTokens() (+6 more)

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `metrics.js`, `main.js`, `styleguide.js`, `memory/activity.js`, `lib/controls.js`, `submitButton`, `permission-contract.js`, `events.js`, `lesson-evidence.js`, `plans.cjs`, `workspace.js`, `explore.js`, `button`, `office.js`, `$`, `network.js`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **Should `metrics.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13765182186234817 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `writeJSON`, `lib/controls.js`, `permission-contract.js`, `workspace.js`, `button`, `element`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08248587570621468 - nodes in this community are weakly interconnected._
- **Why does `sha()` connect `sha` to `writeJSON`, `config`, `plans.cjs`, `refresh-issue-state.cjs`, `discover.mjs`, `readJSON`, `snapshot.mjs`, `stale.mjs`, `now`, `ref_node_fs`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `config` be split into smaller, more focused modules?**
  _Cohesion score 0.061754385964912284 - nodes in this community are weakly interconnected._
- **Should `lib/controls.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14838709677419354 - nodes in this community are weakly interconnected._