# Graph Report - brain  (2026-12-24)

## Corpus Check
- 299 files · ~92,684 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1493 nodes · 5792 edges · 47 communities (45 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 236 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `effd8f95`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $
- writeJSON
- styleguide.js
- config
- memory/graph.js
- setup-clients.js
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
- knowledge-commands.mjs
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- check-architecture.mjs
- readJSON
- projectContext
- plans.cjs
- proposal-context.js
- reconcile-merges.cjs
- refresh-issue-state.cjs
- outcome-graph.js
- check/check.mjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- route.mjs
- wiki-graph.cjs
- lesson-evidence.js
- retired-links.cjs
- validate_pr_body.cjs
- revision-contract.js
- time.mjs
- snapshot.mjs
- connectReports
- is-pin-courier-pr.cjs

## God Nodes (most connected - your core abstractions)
1. `element()` - 163 edges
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

## Communities (47 total, 2 thin omitted)

### Community 0 - "$"
Cohesion: 0.05
Nodes (122): hubDomain(), $, hash(), activityText(), domainCoverage(), edgeKey(), endpoint(), needsAttention() (+114 more)

### Community 1 - "writeJSON"
Cohesion: 0.23
Nodes (29): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+21 more)

### Community 2 - "styleguide.js"
Cohesion: 0.07
Nodes (53): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, active, bindMotion(), settle(), cancelMotion() (+45 more)

### Community 3 - "config"
Cohesion: 0.05
Nodes (63): binary, expected, files, gh, profile, result, run, body() (+55 more)

### Community 4 - "memory/graph.js"
Cohesion: 0.31
Nodes (9): connections(), edges(), flow(), draw(), svg(), graph(), select(), recordCount() (+1 more)

### Community 5 - "setup-clients.js"
Cohesion: 0.11
Nodes (39): project(), actionRow(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object() (+31 more)

### Community 6 - "plans.cjs"
Cohesion: 0.17
Nodes (27): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+19 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.08
Nodes (35): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+27 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (37): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+29 more)

### Community 9 - "plans.cjs"
Cohesion: 0.12
Nodes (32): element(), checkout(), captions, detail(), draw(), node(), place(), steps (+24 more)

### Community 10 - "sha"
Cohesion: 0.14
Nodes (35): cleanExcerptCache(), readExcerpt(), storeExcerpt(), fetchExcerpt(), installedEntries(), visit(), pinnedPackage(), file() (+27 more)

### Community 11 - "workspace.js"
Cohesion: 0.15
Nodes (29): picker(), choices(), lessonPanel(), supportsLessons(), projectState(), recordActions(), mutate(), disableButton() (+21 more)

### Community 12 - "explore.js"
Cohesion: 0.16
Nodes (24): explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts(), close() (+16 more)

### Community 13 - "api-post.mjs"
Cohesion: 0.09
Nodes (37): note(), PINNED, postApi(), allowed, baselineSections, calendarDay(), confirmations, digest() (+29 more)

### Community 14 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 15 - "snapshot"
Cohesion: 0.24
Nodes (11): database(), day(), eventsAfter(), latestSequence(), summary(), pendingIntake(), snapshot(), feedback() (+3 more)

### Community 16 - "reading.mjs"
Cohesion: 0.15
Nodes (24): directions(), common, compatibleNotes(), discover(), key(), phrases(), gaps(), link() (+16 more)

### Community 17 - "common.cjs"
Cohesion: 0.21
Nodes (14): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+6 more)

### Community 18 - "button"
Cohesion: 0.12
Nodes (42): button(), submitButton(), confirmAction(), checkResult(), labels, continuation(), handoff(), recordKey() (+34 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.13
Nodes (30): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+22 more)

### Community 20 - "knowledge-commands.mjs"
Cohesion: 0.21
Nodes (15): publishedGuidance(), linkSummary(), coordinatorLedger(), uiPatterns(), uiPatternsStatus(), vocabularyStatus(), overdue(), activity() (+7 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), path, frontmatterProblems(), adjacency(), edgeCost(), edgeKey(), edgeType() (+19 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (22): input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle(), showResults() (+14 more)

### Community 24 - "check-architecture.mjs"
Cohesion: 0.24
Nodes (9): analyze(), findCycles(), importsOf(), layerOf(), LAYERS, MAX_LINES, ROOT, RULES (+1 more)

### Community 25 - "readJSON"
Cohesion: 0.14
Nodes (27): activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger(), git() (+19 more)

### Community 26 - "projectContext"
Cohesion: 0.18
Nodes (20): projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current() (+12 more)

### Community 27 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 28 - "proposal-context.js"
Cohesion: 0.60
Nodes (4): digest(), named(), sections, validProposal()

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.12
Nodes (34): bounded(), keepLink(), officialHosts(), restorePrevious(), STATES, markdownLinks(), catalogBytes(), catalogPath() (+26 more)

### Community 31 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 32 - "outcome-graph.js"
Cohesion: 0.13
Nodes (18): sources(), flowMap(), pendingOutcomes(), changed(), removesSource(), mutate(), relationshipView(), clearLinks() (+10 more)

### Community 33 - "check/check.mjs"
Cohesion: 0.07
Nodes (56): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), approvedDesktop(), checkDashboard(), fileHash() (+48 more)

### Community 34 - "submitButton"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.18
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "route.mjs"
Cohesion: 0.35
Nodes (15): captureLookup(), metricsWarning(), record(), beginLookupActivity(), checkedEvent(), domainHub(), lookupActivityFailed(), recordCaptureActivity() (+7 more)

### Community 38 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): remoteSlug(), slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot() (+9 more)

### Community 40 - "lesson-evidence.js"
Cohesion: 0.33
Nodes (8): clients, date, evidence, evidenceList(), freshness, item(), label(), topic()

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 48 - "time.mjs"
Cohesion: 0.31
Nodes (9): classify(), retryDelay(), linkPool(), dueBuckets(), HEALTHY, roundRobin(), DAY, HOUR (+1 more)

### Community 50 - "snapshot.mjs"
Cohesion: 0.15
Nodes (19): excerpt(), indexLookupLinks(), lookupEntries(), webURL(), publishedSearch(), rankEntries(), index, indexLinks() (+11 more)

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `plans.cjs` to `$`, `outcome-graph.js`, `styleguide.js`, `memory/activity.js`, `submitButton`, `setup-clients.js`, `memory/graph.js`, `lesson-evidence.js`, `workspace.js`, `explore.js`, `button`, `office.js`?**
  _High betweenness centrality (0.202) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.050443081117927745 - nodes in this community are weakly interconnected._
- **Why does `sha()` connect `sha` to `writeJSON`, `config`, `route.mjs`, `plans.cjs`, `refresh-issue-state.cjs`, `time.mjs`, `snapshot.mjs`, `knowledge-commands.mjs`, `readJSON`, `reconcile-merges.cjs`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07033248081841433 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `writeJSON`, `memory/graph.js`, `setup-clients.js`, `plans.cjs`, `workspace.js`, `button`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `config` be split into smaller, more focused modules?**
  _Cohesion score 0.05158324821246169 - nodes in this community are weakly interconnected._
- **Should `setup-clients.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10531400966183575 - nodes in this community are weakly interconnected._