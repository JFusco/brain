# Graph Report - brain  (2026-12-20)

## Corpus Check
- 291 files · ~88,059 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1434 nodes · 5549 edges · 51 communities (49 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `473f13ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
- hosted/setup.mjs
- element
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
- retired-links.cjs
- refresh-issue-state.cjs
- server.mjs
- lock.mjs
- private-paths.mjs
- $
- route.mjs
- styleguide.js
- sections.mjs
- rebuild
- memory-hooks.mjs
- setup.js
- snapshot
- reconcile-merges.cjs
- dates.cjs
- registry.mjs
- validate_pr_body.cjs
- details.js
- is-pin-courier-pr.cjs
- fs-safe.mjs
- now
- writeJSON
- readJSON
- workspace.js
- switch.js
- lib/controls.js
- outcome-graph.js
- memory/activity.js
- baseline.js
- setup-clients.js
- time.mjs
- button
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
10. `snapshot()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `show()` --indirect_call--> `checks()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/branch/nightly/checks.mjs
- `forget()` --indirect_call--> `selected()`  [INFERRED]
  web/brain/ui/memory/selection.js → scripts/lib/branch/official/fetch.mjs
- `catalog()` --indirect_call--> `notice()`  [INFERRED]
  scripts/lib/branch/packages/ui-patterns.mjs → web/brain/ui/memory/panel.js
- `show()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs
- `view()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/explore.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (51 total, 2 thin omitted)

### Community 0 - "at"
Cohesion: 0.17
Nodes (31): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+23 more)

### Community 1 - "hosted/setup.mjs"
Cohesion: 0.05
Nodes (55): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+47 more)

### Community 2 - "element"
Cohesion: 0.11
Nodes (42): element(), connections(), explore(), dispose(), mode(), show(), view(), figures() (+34 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.20
Nodes (30): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+22 more)

### Community 4 - "ref_node_path"
Cohesion: 0.16
Nodes (24): require, slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render() (+16 more)

### Community 5 - "blobs.mjs"
Cohesion: 0.19
Nodes (23): edgeKey(), endpoint(), needsAttention(), nodeObjects, reduced, starLabels, state, animate() (+15 more)

### Community 6 - "plans.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+25 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (30): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+22 more)

### Community 8 - "blobs.mjs"
Cohesion: 0.13
Nodes (22): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+14 more)

### Community 9 - "plans.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 10 - "routing.cjs"
Cohesion: 0.15
Nodes (27): activityText(), domainCoverage(), neighborhood(), overviewReferences(), usageText(), emitActiveParticles(), eventStream(), markActivity() (+19 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (25): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+17 more)

### Community 12 - "refresh-issue-state.cjs"
Cohesion: 0.23
Nodes (17): slash(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+9 more)

### Community 13 - "projectContext"
Cohesion: 0.21
Nodes (18): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), current(), describe(), nodeOf() (+10 more)

### Community 14 - "plans.cjs"
Cohesion: 0.16
Nodes (18): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, hash(), addBackgroundStars(), addNebulae(), converge (+10 more)

### Community 15 - "routing.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), path, frontmatterProblems(), adjacency(), edgeCost(), edgeKey(), edgeType() (+19 more)

### Community 16 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 17 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 18 - "server.mjs"
Cohesion: 0.10
Nodes (30): note(), postApi(), allowed, baselineSections, calendarDay(), confirmations, digest(), privateActions (+22 more)

### Community 19 - "lock.mjs"
Cohesion: 0.18
Nodes (10): args(), BARE_FLAGS, BOOLEAN_FLAGS, COMMANDS, HELP, plan(), knowledgeCommands, maintenanceCommands (+2 more)

### Community 20 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 21 - "$"
Cohesion: 0.20
Nodes (28): $, navigate(), opener(), setNavigator(), adoptSession(), renderComparison(), renderFeedback(), bindGuidanceActions() (+20 more)

### Community 22 - "route.mjs"
Cohesion: 0.17
Nodes (24): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+16 more)

### Community 23 - "styleguide.js"
Cohesion: 0.08
Nodes (45): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+37 more)

### Community 24 - "sections.mjs"
Cohesion: 0.14
Nodes (21): publishedSearch(), common, compatible(), discover(), key(), phrases(), measure(), replay() (+13 more)

### Community 25 - "rebuild"
Cohesion: 0.14
Nodes (22): hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible(), position(), externalActivity(), newSession() (+14 more)

### Community 26 - "memory-hooks.mjs"
Cohesion: 0.15
Nodes (23): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+15 more)

### Community 27 - "setup.js"
Cohesion: 0.17
Nodes (24): project(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob() (+16 more)

### Community 28 - "snapshot"
Cohesion: 0.22
Nodes (12): indexLookupLinks(), indexLinks(), searchID(), addCatalogs(), addPointers(), createGraph(), https(), addKnowledge() (+4 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 30 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 32 - "registry.mjs"
Cohesion: 0.15
Nodes (26): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+18 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 35 - "details.js"
Cohesion: 0.25
Nodes (11): resolveLink(), renderMarkdown(), blocks(), inline(), currentSession(), dropSession(), choose(), healthText() (+3 more)

### Community 37 - "fs-safe.mjs"
Cohesion: 0.16
Nodes (26): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+18 more)

### Community 38 - "now"
Cohesion: 0.17
Nodes (28): excerpt(), fetchExcerpt(), webURL(), pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus() (+20 more)

### Community 39 - "writeJSON"
Cohesion: 0.12
Nodes (31): activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger(), git() (+23 more)

### Community 40 - "readJSON"
Cohesion: 0.19
Nodes (19): cleanExcerptCache(), readExcerpt(), storeExcerpt(), publishedGuidance(), linkPool(), linkSummary(), lookupEntries(), officialSections() (+11 more)

### Community 41 - "workspace.js"
Cohesion: 0.14
Nodes (26): continuation(), handoff(), disableButton(), reviewError(), commit(), decisionKey(), mountReviews(), onCommit() (+18 more)

### Community 42 - "switch.js"
Cohesion: 0.24
Nodes (19): picker(), projectState(), recordActions(), notice(), pair(), projectChoices(), bindMemory(), connect() (+11 more)

### Community 43 - "lib/controls.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 44 - "outcome-graph.js"
Cohesion: 0.10
Nodes (25): sources(), captions, detail(), flowMap(), draw(), node(), place(), steps (+17 more)

### Community 45 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 46 - "baseline.js"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 48 - "setup-clients.js"
Cohesion: 0.18
Nodes (21): checkout(), digest(), endpoints, hasPlan(), matches(), pair(), path(), paths() (+13 more)

### Community 49 - "time.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

### Community 50 - "button"
Cohesion: 0.15
Nodes (29): button(), submitButton(), confirmAction(), checkResult(), labels, mutate(), recordKey(), correction() (+21 more)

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

- **Why does `element()` connect `element` to `details.js`, `blobs.mjs`, `workspace.js`, `routing.cjs`, `lib/controls.js`, `switch.js`, `memory/activity.js`, `baseline.js`, `outcome-graph.js`, `setup-clients.js`, `button`, `$`, `styleguide.js`, `rebuild`, `setup.js`?**
  _High betweenness centrality (0.208) - this node is a cross-community bridge._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05443037974683544 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `element` to `setup.js`, `button`, `hosted/setup.mjs`, `switch.js`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `element` be split into smaller, more focused modules?**
  _Cohesion score 0.10667634252539913 - nodes in this community are weakly interconnected._
- **Why does `catalog()` connect `now` to `at`, `switch.js`, `fs-safe.mjs`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `plans.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.11379800853485064 - nodes in this community are weakly interconnected._
- **Should `refresh-issue-state.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._