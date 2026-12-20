# Graph Report - brain  (2026-12-20)

## Corpus Check
- 293 files · ~88,685 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1441 nodes · 5580 edges · 46 communities (45 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `41946d34`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
- config
- button
- hosted/setup.mjs
- ref_node_path
- documentation/fetch.mjs
- plans.cjs
- refresh-issue-state.cjs
- blobs.mjs
- plans.cjs
- $
- archive-plan.cjs
- refresh-issue-state.cjs
- projectContext
- lock.mjs
- routing.cjs
- retired-links.cjs
- refresh-issue-state.cjs
- memory.mjs
- validate.mjs
- replay.mjs
- revisions.js
- route.mjs
- styleguide.js
- sections.mjs
- private-paths.mjs
- setup.js
- reconcile-merges.cjs
- common.cjs
- snapshot
- atomic
- validate_pr_body.cjs
- fs-safe.mjs
- json.mjs
- lookup.mjs
- workspace.js
- office.js
- outcome-graph.js
- memory/activity.js
- submitButton
- element
- sha
- record.js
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

## Communities (46 total, 1 thin omitted)

### Community 0 - "at"
Cohesion: 0.16
Nodes (27): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+19 more)

### Community 1 - "config"
Cohesion: 0.14
Nodes (20): binary, expected, files, gh, profile, result, fetchCatalog(), resolve() (+12 more)

### Community 2 - "button"
Cohesion: 0.14
Nodes (25): button(), connections(), edges(), explore(), dispose(), mode(), show(), view() (+17 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.10
Nodes (64): CHECKS, checks(), activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE (+56 more)

### Community 4 - "ref_node_path"
Cohesion: 0.15
Nodes (29): fs, main(), path, hasSymlinkComponent(), slugify(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 5 - "documentation/fetch.mjs"
Cohesion: 0.17
Nodes (17): ACCEPT, fetchDocumentationCatalog(), codePoint(), decode(), ENTITIES, htmlLinks(), markdownLinks(), pathTitle() (+9 more)

### Community 6 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 8 - "blobs.mjs"
Cohesion: 0.16
Nodes (20): knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote(), publishedRead() (+12 more)

### Community 9 - "plans.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 10 - "$"
Cohesion: 0.05
Nodes (120): hubDomain(), $, hash(), activityText(), domainCoverage(), edgeKey(), endpoint(), needsAttention() (+112 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (37): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+29 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.33
Nodes (13): ensureInside(), remoteSlug(), slash(), collect(), add(), frontmatterTarget(), fs, kind() (+5 more)

### Community 13 - "projectContext"
Cohesion: 0.25
Nodes (15): projectContext(), projectDirectory(), packageName, versionFit(), connectingPath(), current(), describe(), nodeOf() (+7 more)

### Community 14 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 15 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 16 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 17 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 18 - "memory.mjs"
Cohesion: 0.11
Nodes (27): note(), postApi(), allowed, baselineSections, calendarDay(), confirmations, digest(), privateActions (+19 more)

### Community 19 - "validate.mjs"
Cohesion: 0.22
Nodes (16): buildCatalog(), relativeProblems(), skillPolicy(), skillsOf(), officialSections(), catalogHosts(), SOURCE_ID, catalogProblems() (+8 more)

### Community 20 - "replay.mjs"
Cohesion: 0.22
Nodes (13): directions(), compatible(), compatibleNotes(), link(), reading(), readingRole(), measure(), replay() (+5 more)

### Community 21 - "revisions.js"
Cohesion: 0.32
Nodes (12): badge(), distinctPrefix(), entry(), format, group(), labels, lastCheck(), readRevisions() (+4 more)

### Community 22 - "route.mjs"
Cohesion: 0.17
Nodes (22): database(), day(), captureLookup(), metricsWarning(), record(), beginLookupActivity(), domainHub(), lookupActivityFailed() (+14 more)

### Community 23 - "styleguide.js"
Cohesion: 0.07
Nodes (55): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, active, bindMotion(), settle(), cancelMotion() (+47 more)

### Community 24 - "sections.mjs"
Cohesion: 0.13
Nodes (22): emitted(), publishedMap(), publishedSnapshot(), publishedSearch(), common, discover(), key(), phrases() (+14 more)

### Community 26 - "private-paths.mjs"
Cohesion: 0.08
Nodes (42): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+34 more)

### Community 27 - "setup.js"
Cohesion: 0.10
Nodes (43): acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob(), rotated() (+35 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 30 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, crypto, { execFileSync }, fs, path (+4 more)

### Community 31 - "snapshot"
Cohesion: 0.24
Nodes (10): eventsAfter(), latestSequence(), indexLinks(), pendingIntake(), createGraph(), snapshot(), events(), getApi() (+2 more)

### Community 32 - "atomic"
Cohesion: 0.29
Nodes (11): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, atomic() (+3 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 37 - "fs-safe.mjs"
Cohesion: 0.16
Nodes (20): fs, CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE (+12 more)

### Community 38 - "json.mjs"
Cohesion: 0.14
Nodes (23): linkSummary(), checkPackageRelease(), packageReleaseStatus(), checkUiPatternsRelease(), { file: packageFile, identity: packageIdentity }, release, uiPatterns(), uiPatternsStatus() (+15 more)

### Community 40 - "lookup.mjs"
Cohesion: 0.18
Nodes (26): cleanExcerptCache(), readExcerpt(), storeExcerpt(), publishedGuidance(), linkPool(), excerpt(), fetchExcerpt(), indexLookupLinks() (+18 more)

### Community 42 - "workspace.js"
Cohesion: 0.16
Nodes (28): picker(), projectState(), recordActions(), mutate(), recordKey(), disableButton(), notice(), pair() (+20 more)

### Community 43 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 44 - "outcome-graph.js"
Cohesion: 0.10
Nodes (28): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+20 more)

### Community 45 - "memory/activity.js"
Cohesion: 0.20
Nodes (14): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+6 more)

### Community 46 - "submitButton"
Cohesion: 0.24
Nodes (13): submitButton(), baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid() (+5 more)

### Community 47 - "element"
Cohesion: 0.17
Nodes (25): sources(), element(), confirmAction(), checkResult(), labels, correction(), removesSource(), trackOutcome() (+17 more)

### Community 49 - "sha"
Cohesion: 0.16
Nodes (24): bounded(), keepLink(), officialHosts(), restorePrevious(), STATES, classify(), retryDelay(), dueBuckets() (+16 more)

### Community 50 - "record.js"
Cohesion: 0.16
Nodes (23): continuation(), handoff(), reviewError(), commit(), decisionKey(), onCommit(), outcomeDetail(), proposalDecision() (+15 more)

### Community 51 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

### Community 52 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `button`, `$`, `office.js`, `workspace.js`, `memory/activity.js`, `submitButton`, `outcome-graph.js`, `record.js`, `revisions.js`, `styleguide.js`, `setup.js`?**
  _High betweenness centrality (0.232) - this node is a cross-community bridge._
- **Should `config` be split into smaller, more focused modules?**
  _Cohesion score 0.1408199643493761 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `button` to `hosted/setup.mjs`, `fs-safe.mjs`, `workspace.js`, `memory/activity.js`, `element`, `revisions.js`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Should `button` be split into smaller, more focused modules?**
  _Cohesion score 0.14393939393939395 - nodes in this community are weakly interconnected._
- **Why does `project()` connect `fs-safe.mjs` to `button`, `lookup.mjs`, `workspace.js`, `projectContext`, `setup.js`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09723175474719743 - nodes in this community are weakly interconnected._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.14717741935483872 - nodes in this community are weakly interconnected._