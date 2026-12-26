# Graph Report - brain  (2026-12-26)

## Corpus Check
- 309 files · ~96,583 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1543 nodes · 6076 edges · 52 communities (51 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 238 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e94f9ab6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- details.js
- readJSON
- styleguide.js
- config
- record.js
- snapshot
- $
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- knowledge-commands.mjs
- workspace.js
- explore.js
- api-post.mjs
- wiki-graph.cjs
- network.js
- projectContext
- common.cjs
- button
- audit-plan-candidates.cjs
- main.js
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- json.mjs
- complete.mjs
- visual-commands.mjs
- plans.cjs
- metrics.js
- time.mjs
- element
- on-merge-sync.cjs
- lock.mjs
- ref_node_fs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- route.mjs
- refresh-issue-state.cjs
- sha
- lesson-evidence.js
- retired-links.cjs
- private-paths.mjs
- validate_pr_body.cjs
- inbox/commands.mjs
- revision-contract.js
- at
- capture-nebula.js
- snapshot.mjs
- renderMarkdown
- connectReports

## God Nodes (most connected - your core abstractions)
1. `element()` - 164 edges
2. `$` - 118 edges
3. `at()` - 101 edges
4. `sha()` - 90 edges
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
- `show()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (52 total, 1 thin omitted)

### Community 0 - "details.js"
Cohesion: 0.17
Nodes (26): domainCoverage(), neighborhood(), overviewReferences(), usageText(), loadGraph(), renderInventory(), currentSession(), dropSession() (+18 more)

### Community 1 - "readJSON"
Cohesion: 0.18
Nodes (38): approvedCaptures(), declaredCaptures(), remotePR(), CHECKS, checks(), approvalFile(), branchFile(), privateFile() (+30 more)

### Community 2 - "styleguide.js"
Cohesion: 0.08
Nodes (47): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+39 more)

### Community 3 - "config"
Cohesion: 0.06
Nodes (61): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+53 more)

### Community 4 - "record.js"
Cohesion: 0.15
Nodes (23): submitButton(), connections(), edges(), flow(), draw(), svg(), graph(), select() (+15 more)

### Community 5 - "snapshot"
Cohesion: 0.15
Nodes (17): database(), day(), eventsAfter(), latestSequence(), summary(), pendingIntake(), healthOverlay(), snapshot() (+9 more)

### Community 6 - "$"
Cohesion: 0.19
Nodes (30): $, api(), navigate(), opener(), setNavigator(), adoptSession(), renderComparison(), LABELS (+22 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.12
Nodes (25): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+17 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (38): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+30 more)

### Community 9 - "plans.cjs"
Cohesion: 0.08
Nodes (35): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+27 more)

### Community 10 - "knowledge-commands.mjs"
Cohesion: 0.14
Nodes (29): automaticRequest(), hex(), MAX_REQUEST_BYTES, transportEnvelope(), candidateFor(), MAX_CANDIDATE_BYTES, profiles, validateCandidate() (+21 more)

### Community 11 - "workspace.js"
Cohesion: 0.14
Nodes (32): picker(), acknowledge(), isWrite(), choices(), lessonPanel(), supportsLessons(), projectState(), recordActions() (+24 more)

### Community 12 - "explore.js"
Cohesion: 0.16
Nodes (25): explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts(), close() (+17 more)

### Community 13 - "api-post.mjs"
Cohesion: 0.10
Nodes (34): brief(), note(), PINNED, postApi(), allowed, baselineSections, calendarDay(), confirmations (+26 more)

### Community 14 - "wiki-graph.cjs"
Cohesion: 0.36
Nodes (12): ensureInside(), slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+4 more)

### Community 15 - "network.js"
Cohesion: 0.17
Nodes (24): edgeKey(), endpoint(), needsAttention(), externalSessions, nodeObjects, reduced, starLabels, animate() (+16 more)

### Community 16 - "projectContext"
Cohesion: 0.14
Nodes (30): publishedSearch(), projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), directions(), common (+22 more)

### Community 17 - "common.cjs"
Cohesion: 0.18
Nodes (15): main(), parse(), fs, main(), parse(), path, atomicWrite(), crypto (+7 more)

### Community 18 - "button"
Cohesion: 0.12
Nodes (38): sources(), button(), confirmAction(), checkResult(), labels, continuation(), handoff(), correction() (+30 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 20 - "main.js"
Cohesion: 0.21
Nodes (15): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+7 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.09
Nodes (28): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+20 more)

### Community 22 - "routing.cjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 24 - "json.mjs"
Cohesion: 0.17
Nodes (23): linkSummary(), pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus(), { file: packageFile, identity: packageIdentity }, release (+15 more)

### Community 25 - "complete.mjs"
Cohesion: 0.13
Nodes (29): reconcileAutomaticMerges(), activeAttempt(), attemptSummary(), claimRefusal(), LEDGER, MAX_ATTEMPTS, REASON_CODE, saveLedger() (+21 more)

### Community 26 - "visual-commands.mjs"
Cohesion: 0.28
Nodes (10): current(), describe(), nodeOf(), priority(), reason, section(), GRAPH_FLAGS, GUIDANCE (+2 more)

### Community 27 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 28 - "metrics.js"
Cohesion: 0.17
Nodes (21): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+13 more)

### Community 29 - "time.mjs"
Cohesion: 0.33
Nodes (9): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), probe(), DAY, HOUR (+1 more)

### Community 30 - "element"
Cohesion: 0.12
Nodes (43): switchInput(), element(), acknowledgements, activated(), named(), object(), pendingJob(), rotated() (+35 more)

### Community 31 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 32 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 33 - "ref_node_fs"
Cohesion: 0.07
Nodes (51): fs, CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), approvedDesktop(), checkDashboard() (+43 more)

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
Cohesion: 0.31
Nodes (16): captureLookup(), metricsWarning(), record(), beginLookupActivity(), checkedEvent(), domainHub(), lookupActivityFailed(), recordCaptureActivity() (+8 more)

### Community 38 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 39 - "sha"
Cohesion: 0.25
Nodes (17): cleanExcerptCache(), readExcerpt(), storeExcerpt(), excerpt(), fetchExcerpt(), catalog(), uiPatternEntries(), uiPatternGuidance() (+9 more)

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

### Community 44 - "inbox/commands.mjs"
Cohesion: 0.13
Nodes (32): authorizeAutomatic(), liveAuthority(), ownerOnly(), readGrants(), pendingCapture(), queueHealth(), uuid(), publicationMappings() (+24 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 48 - "at"
Cohesion: 0.19
Nodes (24): run, bounded(), keepLink(), officialHosts(), restorePrevious(), STATES, officialSections(), catalogBytes() (+16 more)

### Community 49 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

### Community 50 - "snapshot.mjs"
Cohesion: 0.19
Nodes (16): publishedGuidance(), linkPool(), indexLookupLinks(), lookupEntries(), webURL(), index, indexLinks(), indexNote() (+8 more)

### Community 51 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `details.js`, `styleguide.js`, `memory/activity.js`, `submitButton`, `record.js`, `$`, `lesson-evidence.js`, `plans.cjs`, `workspace.js`, `explore.js`, `network.js`, `button`, `main.js`, `office.js`, `metrics.js`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08249603384452671 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `readJSON`, `ref_node_fs`, `record.js`, `workspace.js`, `button`, `element`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `config` be split into smaller, more focused modules?**
  _Cohesion score 0.05873340143003064 - nodes in this community are weakly interconnected._
- **Why does `sha()` connect `sha` to `readJSON`, `config`, `snapshot`, `refresh-issue-state.cjs`, `knowledge-commands.mjs`, `inbox/commands.mjs`, `at`, `snapshot.mjs`, `json.mjs`, `complete.mjs`, `time.mjs`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `record.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14838709677419354 - nodes in this community are weakly interconnected._
- **Should `refresh-issue-state.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1226215644820296 - nodes in this community are weakly interconnected._