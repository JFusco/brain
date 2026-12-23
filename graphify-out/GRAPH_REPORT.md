# Graph Report - brain  (2026-12-23)

## Corpus Check
- 299 files · ~92,549 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1492 nodes · 5788 edges · 52 communities (50 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 236 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `797b8249`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $
- nightly.mjs
- styleguide.js
- config
- button
- setup.js
- plans.cjs
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- ui-patterns.mjs
- workspace.js
- revisions.js
- api-post.mjs
- on-merge-sync.cjs
- sha
- reading.mjs
- common.cjs
- record.js
- audit-plan-candidates.cjs
- fs-safe.mjs
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- sections.mjs
- readJSON
- projectContext
- plans.cjs
- lock.mjs
- reconcile-merges.cjs
- private-paths.mjs
- check.cjs
- element
- validate_pr_body.cjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- route.mjs
- wiki-graph.cjs
- setup-clients.js
- lesson-evidence.js
- retired-links.cjs
- dates.cjs
- validate_pr_body.cjs
- index-links.mjs
- revision-contract.js
- time.mjs
- snapshot
- validate.mjs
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
- `activation()` --indirect_call--> `project()`  [INFERRED]
  web/brain/ui/memory/setup.js → scripts/lib/tree/skills/suggest.mjs

## Import Cycles
- None detected.

## Communities (52 total, 2 thin omitted)

### Community 0 - "$"
Cohesion: 0.05
Nodes (120): hubDomain(), $, hash(), activityText(), domainCoverage(), edgeKey(), endpoint(), needsAttention() (+112 more)

### Community 1 - "nightly.mjs"
Cohesion: 0.17
Nodes (35): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+27 more)

### Community 2 - "styleguide.js"
Cohesion: 0.07
Nodes (55): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, active, bindMotion(), settle(), cancelMotion() (+47 more)

### Community 3 - "config"
Cohesion: 0.10
Nodes (31): binary, expected, files, gh, profile, result, ACCEPT, fetchDocumentationCatalog() (+23 more)

### Community 4 - "button"
Cohesion: 0.15
Nodes (25): button(), submitButton(), connections(), edges(), flow(), draw(), svg(), showFolderCounts() (+17 more)

### Community 5 - "setup.js"
Cohesion: 0.16
Nodes (25): acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob(), rotated() (+17 more)

### Community 6 - "plans.cjs"
Cohesion: 0.19
Nodes (23): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+15 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.10
Nodes (30): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+22 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (26): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+18 more)

### Community 9 - "plans.cjs"
Cohesion: 0.10
Nodes (27): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+19 more)

### Community 10 - "ui-patterns.mjs"
Cohesion: 0.13
Nodes (25): linkSummary(), pinnedPackage(), file(), identity(), checkPackageRelease(), packageReleaseStatus(), checkUiPatternsRelease(), { file: packageFile, identity: packageIdentity } (+17 more)

### Community 11 - "workspace.js"
Cohesion: 0.14
Nodes (32): picker(), choices(), lessonPanel(), supportsLessons(), projectState(), recordActions(), disableButton(), missingProject() (+24 more)

### Community 12 - "revisions.js"
Cohesion: 0.18
Nodes (22): project(), explore(), dispose(), mode(), show(), view(), figures(), close() (+14 more)

### Community 13 - "api-post.mjs"
Cohesion: 0.10
Nodes (33): note(), PINNED, postApi(), allowed, baselineSections, calendarDay(), confirmations, digest() (+25 more)

### Community 14 - "on-merge-sync.cjs"
Cohesion: 0.23
Nodes (21): splitFrontmatter(), closingIssues(), githubRefs(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref(), withoutFencedCode() (+13 more)

### Community 15 - "sha"
Cohesion: 0.23
Nodes (22): cleanExcerptCache(), readExcerpt(), storeExcerpt(), excerpt(), fetchExcerpt(), lookupEntries(), webURL(), catalog() (+14 more)

### Community 16 - "reading.mjs"
Cohesion: 0.19
Nodes (19): directions(), compatibleNotes(), gaps(), link(), plain(), previewStamp(), reading(), readingRole() (+11 more)

### Community 17 - "common.cjs"
Cohesion: 0.11
Nodes (26): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+18 more)

### Community 18 - "record.js"
Cohesion: 0.20
Nodes (19): continuation(), handoff(), reviewError(), commit(), decisionKey(), onCommit(), outcomeDetail(), proposalDecision() (+11 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 20 - "fs-safe.mjs"
Cohesion: 0.17
Nodes (18): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+10 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 24 - "sections.mjs"
Cohesion: 0.21
Nodes (14): publishedSearch(), common, discover(), key(), phrases(), rankEntries(), index, indexNote() (+6 more)

### Community 25 - "readJSON"
Cohesion: 0.17
Nodes (24): activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger(), git() (+16 more)

### Community 26 - "projectContext"
Cohesion: 0.20
Nodes (17): projectContext(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current(), describe() (+9 more)

### Community 27 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 28 - "lock.mjs"
Cohesion: 0.16
Nodes (16): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+8 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.12
Nodes (33): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+25 more)

### Community 30 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 31 - "check.cjs"
Cohesion: 0.24
Nodes (14): fs, main(), path, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+6 more)

### Community 32 - "element"
Cohesion: 0.17
Nodes (25): sources(), element(), confirmAction(), checkResult(), labels, correction(), removesSource(), trackOutcome() (+17 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.12
Nodes (33): approvedDesktop(), checkDashboard(), fileHash(), fingerprint(), visit(), desktopRegistration(), hook(), quote() (+25 more)

### Community 34 - "submitButton"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 35 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 36 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "route.mjs"
Cohesion: 0.30
Nodes (17): captureLookup(), metricsWarning(), record(), beginLookupActivity(), checkedEvent(), domainHub(), lookupActivityFailed(), recordCaptureActivity() (+9 more)

### Community 38 - "wiki-graph.cjs"
Cohesion: 0.30
Nodes (14): ensureInside(), remoteSlug(), slash(), collect(), add(), frontmatterTarget(), fs, kind() (+6 more)

### Community 39 - "setup-clients.js"
Cohesion: 0.19
Nodes (20): checkout(), digest(), endpoints, hasPlan(), matches(), pair(), path(), paths() (+12 more)

### Community 40 - "lesson-evidence.js"
Cohesion: 0.33
Nodes (8): clients, date, evidence, evidenceList(), freshness, item(), label(), topic()

### Community 41 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 42 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 43 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 44 - "index-links.mjs"
Cohesion: 0.48
Nodes (6): codePoint(), decode(), ENTITIES, htmlLinks(), pathTitle(), sitemapLinks()

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 48 - "time.mjs"
Cohesion: 0.21
Nodes (14): publishedGuidance(), classify(), retryDelay(), linkPool(), dueBuckets(), HEALTHY, roundRobin(), officialSections() (+6 more)

### Community 50 - "snapshot"
Cohesion: 0.12
Nodes (23): database(), day(), eventsAfter(), latestSequence(), summary(), indexLookupLinks(), indexLinks(), pendingIntake() (+15 more)

### Community 51 - "validate.mjs"
Cohesion: 0.30
Nodes (12): indexLimit(), catalogHosts(), SOURCE_ID, catalogProblems(), officialProblems(), COMMON, FIELDS, POLICIES (+4 more)

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `$`, `styleguide.js`, `memory/activity.js`, `button`, `submitButton`, `setup.js`, `setup-clients.js`, `lesson-evidence.js`, `plans.cjs`, `workspace.js`, `revisions.js`, `record.js`, `office.js`?**
  _High betweenness centrality (0.234) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.05196540880503145 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `revisions.js` to `element`, `nightly.mjs`, `workspace.js`, `button`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06651017214397496 - nodes in this community are weakly interconnected._
- **Why does `checks()` connect `nightly.mjs` to `readJSON`, `revisions.js`, `sha`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `config` be split into smaller, more focused modules?**
  _Cohesion score 0.09803921568627451 - nodes in this community are weakly interconnected._
- **Should `refresh-issue-state.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.10034013605442177 - nodes in this community are weakly interconnected._