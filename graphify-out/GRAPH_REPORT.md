# Graph Report - brain  (2026-12-17)

## Corpus Check
- 279 files · ~84,160 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1353 nodes · 5201 edges · 53 communities (52 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 217 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1015bda5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- sha
- hosted/setup.mjs
- button
- hosted/setup.mjs
- ref_node_path
- blobs.mjs
- plans.cjs
- refresh-issue-state.cjs
- blobs.mjs
- plans.cjs
- routing.cjs
- archive-plan.cjs
- refresh-issue-state.cjs
- projectContext
- plans.cjs
- routing.cjs
- check.cjs
- refresh-issue-state.cjs
- snapshot
- lock.mjs
- private-paths.mjs
- validate_pr_body.cjs
- route.mjs
- main.js
- sections.mjs
- rebuild
- memory-hooks.mjs
- setup.js
- snapshot
- reconcile-merges.cjs
- dates.cjs
- element
- links/check.mjs
- validate_pr_body.cjs
- lib/activity.js
- renderMarkdown
- is-pin-courier-pr.cjs
- ref_node_fs
- json.mjs
- at
- writeJSON
- panel.js
- switch.js
- office.js
- outcome-graph.js
- memory/activity.js
- baseline.js
- memory/graph.js
- revisions.js
- flow-map.js
- record.js
- connectReports
- revision-contract.js

## God Nodes (most connected - your core abstractions)
1. `element()` - 158 edges
2. `$` - 100 edges
3. `at()` - 99 edges
4. `sha()` - 83 edges
5. `readJSON()` - 67 edges
6. `button()` - 67 edges
7. `config()` - 49 edges
8. `now()` - 48 edges
9. `writeJSON()` - 46 edges
10. `snapshot()` - 36 edges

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

## Communities (53 total, 1 thin omitted)

### Community 0 - "sha"
Cohesion: 0.15
Nodes (30): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+22 more)

### Community 1 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (51): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+43 more)

### Community 2 - "button"
Cohesion: 0.21
Nodes (19): explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts(), missingChat() (+11 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.15
Nodes (38): CHECKS, checks(), loadLedger(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks() (+30 more)

### Community 4 - "ref_node_path"
Cohesion: 0.18
Nodes (23): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.17
Nodes (25): edgeKey(), endpoint(), needsAttention(), nodeDomains(), metricDisplays, nodeObjects, reduced, starLabels (+17 more)

### Community 6 - "plans.cjs"
Cohesion: 0.17
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+12 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 8 - "blobs.mjs"
Cohesion: 0.18
Nodes (17): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+9 more)

### Community 9 - "plans.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 10 - "routing.cjs"
Cohesion: 0.18
Nodes (21): domainCoverage(), overviewReferences(), loadGraph(), renderInventory(), api(), navigate(), opener(), setNavigator() (+13 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (25): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+17 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.11
Nodes (34): connections(), fs, main(), path, fs, main(), parse(), path (+26 more)

### Community 13 - "projectContext"
Cohesion: 0.21
Nodes (14): packageName, versionFit(), connectingPath(), current(), describe(), nodeOf(), priority(), reason (+6 more)

### Community 14 - "plans.cjs"
Cohesion: 0.19
Nodes (16): hash(), displayPosition(), domainAnchor(), INDEX_ID, position(), addBackgroundStars(), addNebulae(), createGalaxy() (+8 more)

### Community 15 - "routing.cjs"
Cohesion: 0.11
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 16 - "check.cjs"
Cohesion: 0.16
Nodes (17): emitted(), publishedMap(), publishedRead(), publishedSnapshot(), publishedSearch(), projectContext(), measure(), replay() (+9 more)

### Community 17 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 18 - "snapshot"
Cohesion: 0.09
Nodes (35): snapshot(), brief(), feedback(), values, note(), PINNED, postApi(), allowed (+27 more)

### Community 19 - "lock.mjs"
Cohesion: 0.16
Nodes (16): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+8 more)

### Community 20 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 21 - "validate_pr_body.cjs"
Cohesion: 0.33
Nodes (17): $, state, renderComparison(), renderFeedback(), bindGuidanceActions(), cancelActions(), renderBrief(), showPlaybooks() (+9 more)

### Community 22 - "route.mjs"
Cohesion: 0.18
Nodes (23): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+15 more)

### Community 23 - "main.js"
Cohesion: 0.23
Nodes (13): neighborhood(), usageText(), currentSession(), dropSession(), focusNode(), motion(), resizeScene(), bindControls() (+5 more)

### Community 24 - "sections.mjs"
Cohesion: 0.17
Nodes (18): versionConstraint(), common, compatible(), discover(), key(), phrases(), changed(), comparison() (+10 more)

### Community 25 - "rebuild"
Cohesion: 0.25
Nodes (15): hubDomain(), activityText(), isVisible(), emitActiveParticles(), eventStream(), markActivity(), externalActivity(), newSession() (+7 more)

### Community 26 - "memory-hooks.mjs"
Cohesion: 0.15
Nodes (23): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+15 more)

### Community 27 - "setup.js"
Cohesion: 0.10
Nodes (44): acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob(), rotated() (+36 more)

### Community 28 - "snapshot"
Cohesion: 0.27
Nodes (7): indexLookupLinks(), indexLinks(), addCatalogs(), addPointers(), createGraph(), https(), addLinks()

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 30 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 31 - "element"
Cohesion: 0.15
Nodes (27): sources(), element(), checkResult(), labels, correction(), pendingOutcomes(), changed(), removesSource() (+19 more)

### Community 32 - "links/check.mjs"
Cohesion: 0.15
Nodes (24): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+16 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 34 - "lib/activity.js"
Cohesion: 0.28
Nodes (7): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, createCaptureNebula(), SECTOR, SPREAD

### Community 35 - "renderMarkdown"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

### Community 37 - "ref_node_fs"
Cohesion: 0.15
Nodes (24): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+16 more)

### Community 38 - "json.mjs"
Cohesion: 0.15
Nodes (29): cleanExcerptCache(), readExcerpt(), storeExcerpt(), excerpt(), fetchExcerpt(), pinnedPackage(), file(), identity() (+21 more)

### Community 39 - "at"
Cohesion: 0.19
Nodes (26): linkSummary(), activeAttempt(), claimRefusal(), LEDGER, MAX_ATTEMPTS, REASON_CODE, saveLedger(), STAGES (+18 more)

### Community 40 - "writeJSON"
Cohesion: 0.20
Nodes (19): publishedGuidance(), linkPool(), lookupEntries(), webURL(), officialSections(), catalogBytes(), catalogPath(), lock() (+11 more)

### Community 41 - "panel.js"
Cohesion: 0.18
Nodes (21): continuation(), handoff(), reviewError(), commit(), decisionKey(), onCommit(), outcomeDetail(), proposalDecision() (+13 more)

### Community 42 - "switch.js"
Cohesion: 0.18
Nodes (22): projectState(), recordActions(), panelMotion(), show(), stop(), notice(), pair(), picker() (+14 more)

### Community 43 - "office.js"
Cohesion: 0.19
Nodes (20): input(), officePanel(), boundOffice(), disconnect(), results(), settle(), showResults(), busy() (+12 more)

### Community 44 - "outcome-graph.js"
Cohesion: 0.17
Nodes (13): flowMap(), arrow(), listRow(), outcomeDisplay(), draw(), relationshipView(), clearLinks(), read() (+5 more)

### Community 45 - "memory/activity.js"
Cohesion: 0.21
Nodes (13): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+5 more)

### Community 46 - "baseline.js"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 47 - "memory/graph.js"
Cohesion: 0.31
Nodes (9): connections(), edges(), flow(), draw(), svg(), graph(), select(), recordCount() (+1 more)

### Community 48 - "revisions.js"
Cohesion: 0.32
Nodes (12): badge(), distinctPrefix(), entry(), format, group(), labels, lastCheck(), readRevisions() (+4 more)

### Community 49 - "flow-map.js"
Cohesion: 0.26
Nodes (10): captions, detail(), draw(), node(), place(), steps, vector(), corners (+2 more)

### Community 50 - "record.js"
Cohesion: 0.30
Nodes (10): mutate(), recordKey(), detail(), editButton(), labels, recordStatus(), recordWarnings(), relatedCheckpoint() (+2 more)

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

- **Why does `element()` connect `element` to `button`, `blobs.mjs`, `panel.js`, `routing.cjs`, `office.js`, `outcome-graph.js`, `memory/activity.js`, `plans.cjs`, `baseline.js`, `memory/graph.js`, `flow-map.js`, `switch.js`, `record.js`, `revisions.js`, `validate_pr_body.cjs`, `main.js`, `rebuild`, `setup.js`?**
  _High betweenness centrality (0.245) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05960755275823769 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `button` to `hosted/setup.mjs`, `ref_node_fs`, `switch.js`, `memory/graph.js`, `revisions.js`, `element`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `refresh-issue-state.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1350806451612903 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `json.mjs` to `sha`, `switch.js`, `ref_node_fs`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `plans.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12561576354679804 - nodes in this community are weakly interconnected._
- **Should `archive-plan.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.14814814814814814 - nodes in this community are weakly interconnected._