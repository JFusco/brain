# Graph Report - brain  (2026-12-20)

## Corpus Check
- 294 files · ~89,537 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1452 nodes · 5636 edges · 49 communities (47 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4535de2d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sha
- hosted/setup.mjs
- button
- ref_node_path
- wiki-graph.cjs
- panel.js
- plans.cjs
- refresh-issue-state.cjs
- blobs.mjs
- plans.cjs
- readJSON
- archive-plan.cjs
- server.mjs
- setup-clients.js
- $
- routing.cjs
- retired-links.cjs
- on-merge-sync.cjs
- projectContext
- refresh-issue-state.cjs
- reading.mjs
- at
- snapshot
- styleguide.js
- record.js
- private-paths.mjs
- memory-hooks.mjs
- setup.js
- published-read.mjs
- reconcile-merges.cjs
- common.cjs
- revisions.js
- tree/hosted/weekly.mjs
- validate_pr_body.cjs
- cli/commands.mjs
- time.mjs
- fs-safe.mjs
- snapshot.mjs
- is-pin-courier-pr.cjs
- lib/controls.js
- office.js
- outcome-graph.js
- memory/activity.js
- baseline.js
- writeJSON
- element
- connectReports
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
10. `snapshot()` - 37 edges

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

## Communities (49 total, 2 thin omitted)

### Community 0 - "sha"
Cohesion: 0.16
Nodes (32): cleanExcerptCache(), readExcerpt(), storeExcerpt(), domainFor(), existingRequest(), receiptFrom(), recordRequest(), requestBinding() (+24 more)

### Community 1 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (52): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+44 more)

### Community 2 - "button"
Cohesion: 0.15
Nodes (24): button(), connections(), edges(), explore(), dispose(), mode(), show(), view() (+16 more)

### Community 3 - "ref_node_path"
Cohesion: 0.10
Nodes (53): CHECKS, checks(), activeAttempt(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger() (+45 more)

### Community 4 - "wiki-graph.cjs"
Cohesion: 0.36
Nodes (12): ensureInside(), slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+4 more)

### Community 5 - "panel.js"
Cohesion: 0.18
Nodes (21): continuation(), handoff(), reviewError(), commit(), decisionKey(), onCommit(), outcomeDetail(), proposalDecision() (+13 more)

### Community 6 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 8 - "blobs.mjs"
Cohesion: 0.18
Nodes (17): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+9 more)

### Community 9 - "plans.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 10 - "readJSON"
Cohesion: 0.12
Nodes (31): linkSummary(), claimRefusal(), checkPackageRelease(), packageReleaseStatus(), checkUiPatternsRelease(), { file: packageFile, identity: packageIdentity }, release, uiPatterns() (+23 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (38): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+30 more)

### Community 12 - "server.mjs"
Cohesion: 0.10
Nodes (30): note(), postApi(), allowed, baselineSections, calendarDay(), confirmations, digest(), privateActions (+22 more)

### Community 13 - "setup-clients.js"
Cohesion: 0.18
Nodes (21): checkout(), digest(), endpoints, hasPlan(), matches(), pair(), path(), paths() (+13 more)

### Community 14 - "$"
Cohesion: 0.05
Nodes (120): hubDomain(), $, hash(), activityText(), domainCoverage(), edgeKey(), endpoint(), needsAttention() (+112 more)

### Community 15 - "routing.cjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 16 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 17 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 18 - "projectContext"
Cohesion: 0.25
Nodes (16): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current() (+8 more)

### Community 19 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 20 - "reading.mjs"
Cohesion: 0.20
Nodes (18): directions(), compatibleNotes(), gaps(), link(), plain(), previewStamp(), reading(), readingRole() (+10 more)

### Community 21 - "at"
Cohesion: 0.30
Nodes (14): publicationMappings(), refreshSummary(), summary(), pinnedPackage(), file(), identity(), policyHash(), at() (+6 more)

### Community 22 - "snapshot"
Cohesion: 0.17
Nodes (27): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+19 more)

### Community 23 - "styleguide.js"
Cohesion: 0.07
Nodes (55): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, active, bindMotion(), settle(), cancelMotion() (+47 more)

### Community 24 - "record.js"
Cohesion: 0.29
Nodes (12): submitButton(), mutate(), recordKey(), detail(), editButton(), labels, previewCheckpoint(), recordStatus() (+4 more)

### Community 25 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 26 - "memory-hooks.mjs"
Cohesion: 0.15
Nodes (23): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+15 more)

### Community 27 - "setup.js"
Cohesion: 0.17
Nodes (24): project(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob() (+16 more)

### Community 28 - "published-read.mjs"
Cohesion: 0.27
Nodes (8): emitted(), publishedMap(), publishedRead(), publishedSnapshot(), decodeNote(), NOTE_BYTE_LIMIT, boundedStdin(), officeCommands

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 30 - "common.cjs"
Cohesion: 0.18
Nodes (15): main(), parse(), fs, main(), parse(), path, atomicWrite(), crypto (+7 more)

### Community 31 - "revisions.js"
Cohesion: 0.32
Nodes (12): badge(), distinctPrefix(), entry(), format, group(), labels, lastCheck(), readRevisions() (+4 more)

### Community 32 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (18): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+10 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 34 - "cli/commands.mjs"
Cohesion: 0.20
Nodes (9): args(), BARE_FLAGS, BOOLEAN_FLAGS, COMMANDS, HELP, plan(), knowledgeCommands, maintenanceCommands (+1 more)

### Community 35 - "time.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

### Community 37 - "fs-safe.mjs"
Cohesion: 0.14
Nodes (23): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+15 more)

### Community 40 - "snapshot.mjs"
Cohesion: 0.14
Nodes (20): publishedSearch(), common, discover(), key(), phrases(), rankEntries(), index, indexLinks() (+12 more)

### Community 42 - "lib/controls.js"
Cohesion: 0.19
Nodes (23): picker(), projectState(), recordActions(), disableButton(), notice(), pair(), mountReviews(), projectChoices() (+15 more)

### Community 43 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 44 - "outcome-graph.js"
Cohesion: 0.10
Nodes (28): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+20 more)

### Community 45 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 46 - "baseline.js"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 49 - "writeJSON"
Cohesion: 0.16
Nodes (27): publishedGuidance(), linkPool(), indexLookupLinks(), lookupEntries(), webURL(), officialSections(), catalogBytes(), catalogPath() (+19 more)

### Community 50 - "element"
Cohesion: 0.18
Nodes (24): sources(), element(), confirmAction(), checkResult(), labels, correction(), removesSource(), trackOutcome() (+16 more)

### Community 51 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

### Community 52 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `button`, `panel.js`, `lib/controls.js`, `office.js`, `outcome-graph.js`, `memory/activity.js`, `$`, `baseline.js`, `setup-clients.js`, `styleguide.js`, `record.js`, `setup.js`, `revisions.js`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05945945945945946 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `sha` to `hosted/setup.mjs`, `readJSON`, `lib/controls.js`, `writeJSON`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.1002921129503408 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `lib/controls.js` to `sha`, `element`, `panel.js`, `$`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `refresh-issue-state.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.14482758620689656 - nodes in this community are weakly interconnected._
- **Should `plans.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12561576354679804 - nodes in this community are weakly interconnected._