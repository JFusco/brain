# Graph Report - brain  (2026-12-21)

## Corpus Check
- 294 files · ~90,147 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1455 nodes · 5649 edges · 43 communities (42 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6f63e10e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $
- now
- styleguide.js
- hosted/setup.mjs
- memory/graph.js
- check-architecture.mjs
- plans.cjs
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- ui-patterns.mjs
- archive-plan.cjs
- element
- snapshot
- on-merge-sync.cjs
- registry.mjs
- reading.mjs
- outcome-graph.js
- record.js
- audit-plan-candidates.cjs
- fs-safe.mjs
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- lookup.mjs
- lock.mjs
- refresh-issue-state.cjs
- plans.cjs
- lock.mjs
- reconcile-merges.cjs
- private-paths.mjs
- common.cjs
- setup.js
- validate_pr_body.cjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- wiki-graph.cjs
- record.js
- retired-links.cjs
- validate_pr_body.cjs
- revision-contract.js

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

## Communities (43 total, 1 thin omitted)

### Community 0 - "$"
Cohesion: 0.05
Nodes (121): hubDomain(), $, hash(), activityText(), domainCoverage(), edgeKey(), endpoint(), needsAttention() (+113 more)

### Community 1 - "now"
Cohesion: 0.08
Nodes (79): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), linkSummary(), CHECKS, checks() (+71 more)

### Community 2 - "styleguide.js"
Cohesion: 0.07
Nodes (54): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, active, bindMotion(), settle(), cancelMotion() (+46 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.07
Nodes (40): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+32 more)

### Community 4 - "memory/graph.js"
Cohesion: 0.31
Nodes (9): connections(), edges(), flow(), draw(), svg(), graph(), select(), recordCount() (+1 more)

### Community 5 - "check-architecture.mjs"
Cohesion: 0.21
Nodes (10): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+2 more)

### Community 6 - "plans.cjs"
Cohesion: 0.14
Nodes (39): cleanExcerptCache(), readExcerpt(), storeExcerpt(), domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest() (+31 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.12
Nodes (27): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), publishedGuidance() (+19 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (38): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+30 more)

### Community 9 - "plans.cjs"
Cohesion: 0.11
Nodes (28): captions, detail(), draw(), node(), place(), steps, vector(), corners (+20 more)

### Community 10 - "ui-patterns.mjs"
Cohesion: 0.16
Nodes (24): pinnedPackage(), file(), identity(), catalog(), { file: packageFile, identity: packageIdentity }, release, uiPatternEntries(), uiPatternGuidance() (+16 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.18
Nodes (24): picker(), projectState(), recordActions(), disableButton(), notice(), pair(), mountReviews(), projectChoices() (+16 more)

### Community 12 - "element"
Cohesion: 0.15
Nodes (31): element(), explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts() (+23 more)

### Community 13 - "snapshot"
Cohesion: 0.06
Nodes (69): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+61 more)

### Community 14 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 15 - "registry.mjs"
Cohesion: 0.20
Nodes (20): markdownLinks(), officialSections(), catalogHosts(), catalogPath(), readCatalog(), runnerBlocked(), SOURCE_ID, verifiedCatalog() (+12 more)

### Community 16 - "reading.mjs"
Cohesion: 0.17
Nodes (21): directions(), common, compatible(), compatibleNotes(), discover(), key(), phrases(), gaps() (+13 more)

### Community 17 - "outcome-graph.js"
Cohesion: 0.14
Nodes (17): flowMap(), pendingOutcomes(), changed(), removesSource(), mutate(), relationshipView(), clearLinks(), read() (+9 more)

### Community 18 - "record.js"
Cohesion: 0.13
Nodes (33): button(), checkResult(), labels, continuation(), handoff(), correction(), trackOutcome(), action() (+25 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 20 - "fs-safe.mjs"
Cohesion: 0.15
Nodes (22): fs, CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE (+14 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.12
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (24): actionRow(), confirmAction(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding() (+16 more)

### Community 24 - "lookup.mjs"
Cohesion: 0.14
Nodes (27): linkPool(), excerpt(), indexLookupLinks(), installedEntries(), visit(), lookupEntries(), webURL(), publishedSearch() (+19 more)

### Community 25 - "lock.mjs"
Cohesion: 0.47
Nodes (8): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), mkdir()

### Community 26 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 27 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 28 - "lock.mjs"
Cohesion: 0.18
Nodes (10): args(), BARE_FLAGS, BOOLEAN_FLAGS, COMMANDS, HELP, plan(), knowledgeCommands, maintenanceCommands (+2 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.17
Nodes (21): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+13 more)

### Community 30 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 31 - "common.cjs"
Cohesion: 0.18
Nodes (15): main(), parse(), fs, main(), parse(), path, atomicWrite(), crypto (+7 more)

### Community 32 - "setup.js"
Cohesion: 0.11
Nodes (40): acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob(), rotated() (+32 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.30
Nodes (14): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+6 more)

### Community 34 - "submitButton"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.29
Nodes (10): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+2 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 38 - "wiki-graph.cjs"
Cohesion: 0.36
Nodes (12): ensureInside(), slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+4 more)

### Community 40 - "record.js"
Cohesion: 0.28
Nodes (12): submitButton(), recordKey(), kinds, detail(), editButton(), labels, previewCheckpoint(), recordStatus() (+4 more)

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `$`, `setup.js`, `styleguide.js`, `memory/activity.js`, `submitButton`, `memory/graph.js`, `record.js`, `plans.cjs`, `archive-plan.cjs`, `outcome-graph.js`, `record.js`, `office.js`?**
  _High betweenness centrality (0.222) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.05139751552795031 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `element` to `now`, `memory/graph.js`, `archive-plan.cjs`, `record.js`, `fs-safe.mjs`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Should `now` be split into smaller, more focused modules?**
  _Cohesion score 0.07734553775743708 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `ui-patterns.mjs` to `archive-plan.cjs`, `plans.cjs`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0726775956284153 - nodes in this community are weakly interconnected._