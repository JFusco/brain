# Graph Report - brain  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1451 nodes · 5635 edges · 48 communities (46 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cd67e3ac`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $
- now
- styleguide.js
- hosted/setup.mjs
- setup.js
- snapshot
- plans.cjs
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- readJSON
- archive-plan.cjs
- button
- route.mjs
- on-merge-sync.cjs
- routing.cjs
- reading.mjs
- element
- record.js
- audit-plan-candidates.cjs
- fs-safe.mjs
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- snapshot.mjs
- projectContext
- refresh-issue-state.cjs
- plans.cjs
- lock.mjs
- reconcile-merges.cjs
- private-paths.mjs
- common.cjs
- lookup.mjs
- validate_pr_body.cjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- registry.mjs
- wiki-graph.cjs
- revisions.js
- check-architecture.mjs
- retired-links.cjs
- links/check.mjs
- validate_pr_body.cjs
- connectReports
- revision-contract.js
- is-pin-courier-pr.cjs

## God Nodes (most connected - your core abstractions)
1. `element()` - 156 edges
2. `$` - 115 edges
3. `at()` - 99 edges
4. `button()` - 90 edges
5. `sha()` - 83 edges
6. `readJSON()` - 67 edges
7. `config()` - 49 edges
8. `now()` - 48 edges
9. `writeJSON()` - 46 edges
10. `snapshot()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `show()` --indirect_call--> `checks()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/branch/nightly/checks.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `readHistory()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/workspace.js → scripts/lib/tree/skills/suggest.mjs
- `readHistory()` --indirect_call--> `kind()`  [INFERRED]
  web/brain/ui/memory/workspace.js → scripts/wiki/lib/wiki-graph.cjs
- `show()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (48 total, 2 thin omitted)

### Community 0 - "$"
Cohesion: 0.05
Nodes (120): hubDomain(), $, hash(), activityText(), domainCoverage(), edgeKey(), endpoint(), needsAttention() (+112 more)

### Community 1 - "now"
Cohesion: 0.10
Nodes (59): CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE (+51 more)

### Community 2 - "styleguide.js"
Cohesion: 0.07
Nodes (55): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, active, bindMotion(), settle(), cancelMotion() (+47 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.07
Nodes (42): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+34 more)

### Community 4 - "setup.js"
Cohesion: 0.10
Nodes (43): acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob(), rotated() (+35 more)

### Community 5 - "snapshot"
Cohesion: 0.09
Nodes (36): eventsAfter(), latestSequence(), pendingIntake(), snapshot(), events(), getApi(), note(), postApi() (+28 more)

### Community 6 - "plans.cjs"
Cohesion: 0.14
Nodes (31): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+23 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.12
Nodes (24): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+16 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (38): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+30 more)

### Community 9 - "plans.cjs"
Cohesion: 0.10
Nodes (28): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+20 more)

### Community 10 - "readJSON"
Cohesion: 0.15
Nodes (28): linkSummary(), pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus(), catalog(), checkUiPatternsRelease() (+20 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (28): picker(), projectState(), recordActions(), mutate(), recordKey(), disableButton(), notice(), pair() (+20 more)

### Community 12 - "button"
Cohesion: 0.14
Nodes (25): button(), connections(), edges(), explore(), dispose(), mode(), show(), view() (+17 more)

### Community 13 - "route.mjs"
Cohesion: 0.20
Nodes (20): database(), day(), captureLookup(), metricsWarning(), record(), beginLookupActivity(), domainHub(), lookupActivityFailed() (+12 more)

### Community 14 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 15 - "routing.cjs"
Cohesion: 0.20
Nodes (23): publishedGuidance(), linkPool(), lookupEntries(), officialSections(), catalogBytes(), catalogPath(), lock(), readCatalog() (+15 more)

### Community 16 - "reading.mjs"
Cohesion: 0.15
Nodes (24): publishedSearch(), directions(), common, compatibleNotes(), discover(), key(), phrases(), gaps() (+16 more)

### Community 17 - "element"
Cohesion: 0.17
Nodes (25): sources(), element(), confirmAction(), checkResult(), labels, correction(), removesSource(), trackOutcome() (+17 more)

### Community 18 - "record.js"
Cohesion: 0.16
Nodes (23): continuation(), handoff(), reviewError(), commit(), decisionKey(), onCommit(), outcomeDetail(), proposalDecision() (+15 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 20 - "fs-safe.mjs"
Cohesion: 0.21
Nodes (19): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+11 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 24 - "snapshot.mjs"
Cohesion: 0.18
Nodes (16): indexLookupLinks(), rankEntries(), index, indexLinks(), indexNote(), searchID(), sectionMatch(), sectionTokens() (+8 more)

### Community 25 - "projectContext"
Cohesion: 0.23
Nodes (17): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current() (+9 more)

### Community 26 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 27 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 28 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (16): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+8 more)

### Community 30 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 31 - "common.cjs"
Cohesion: 0.18
Nodes (15): main(), parse(), fs, main(), parse(), path, atomicWrite(), crypto (+7 more)

### Community 32 - "lookup.mjs"
Cohesion: 0.31
Nodes (13): cleanExcerptCache(), readExcerpt(), storeExcerpt(), excerpt(), fetchExcerpt(), installedEntries(), visit(), webURL() (+5 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.30
Nodes (14): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+6 more)

### Community 34 - "submitButton"
Cohesion: 0.24
Nodes (13): submitButton(), baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid() (+5 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.20
Nodes (14): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+6 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 37 - "registry.mjs"
Cohesion: 0.32
Nodes (11): catalogHosts(), runnerBlocked(), SOURCE_ID, catalogProblems(), COMMON, FIELDS, POLICIES, registryProblems() (+3 more)

### Community 38 - "wiki-graph.cjs"
Cohesion: 0.36
Nodes (12): ensureInside(), slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+4 more)

### Community 39 - "revisions.js"
Cohesion: 0.32
Nodes (12): badge(), distinctPrefix(), entry(), format, group(), labels, lastCheck(), readRevisions() (+4 more)

### Community 40 - "check-architecture.mjs"
Cohesion: 0.24
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "links/check.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `$`, `styleguide.js`, `memory/activity.js`, `submitButton`, `setup.js`, `revisions.js`, `plans.cjs`, `archive-plan.cjs`, `button`, `record.js`, `office.js`?**
  _High betweenness centrality (0.234) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.05196540880503145 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `button` to `now`, `memory/activity.js`, `revisions.js`, `archive-plan.cjs`, `element`, `fs-safe.mjs`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `now` be split into smaller, more focused modules?**
  _Cohesion score 0.10057471264367816 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `archive-plan.cjs` to `$`, `element`, `readJSON`, `record.js`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06651017214397496 - nodes in this community are weakly interconnected._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07168458781362007 - nodes in this community are weakly interconnected._