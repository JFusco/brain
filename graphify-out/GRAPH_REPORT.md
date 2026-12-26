# Graph Report - brain  (2026-12-26)

## Corpus Check
- 300 files · ~93,396 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1499 nodes · 5820 edges · 52 communities (50 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 236 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ffdbcbc9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $
- nightly.mjs
- styleguide.js
- hosted/setup.mjs
- button
- setup-clients.js
- at
- refresh-issue-state.cjs
- archive-plan.cjs
- plans.cjs
- sha
- lib/controls.js
- explore.js
- memory.mjs
- wiki-graph.cjs
- snapshot
- reading.mjs
- common.cjs
- pending.js
- audit-plan-candidates.cjs
- tree/hosted/weekly.mjs
- graphify-publish-refresh.cjs
- routing.cjs
- office.js
- vocabulary.mjs
- readJSON
- context.mjs
- plans.cjs
- dates.cjs
- ref_node_fs
- element
- on-merge-sync.cjs
- cli/commands.mjs
- memory-hooks.mjs
- submitButton
- memory/activity.js
- reconcile-merges.cjs
- route.mjs
- projectContext
- time.mjs
- lesson-evidence.js
- retired-links.cjs
- private-paths.mjs
- validate_pr_body.cjs
- sections.mjs
- revision-contract.js
- scripts/setup.mjs
- json.mjs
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
7. `config()` - 51 edges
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
Cohesion: 0.15
Nodes (37): CHECKS, checks(), approvalFile(), branchFile(), privateFile(), approved(), completionChecks(), verifyApproval() (+29 more)

### Community 2 - "styleguide.js"
Cohesion: 0.07
Nodes (55): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, active, bindMotion(), settle(), cancelMotion() (+47 more)

### Community 3 - "hosted/setup.mjs"
Cohesion: 0.06
Nodes (51): binary, expected, files, gh, profile, result, buildCatalog(), relativeProblems() (+43 more)

### Community 4 - "button"
Cohesion: 0.17
Nodes (22): button(), submitButton(), connections(), edges(), flow(), draw(), svg(), graph() (+14 more)

### Community 5 - "setup-clients.js"
Cohesion: 0.09
Nodes (45): switchInput(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object(), pendingJob() (+37 more)

### Community 6 - "at"
Cohesion: 0.32
Nodes (13): publicationMappings(), refreshSummary(), summary(), pinnedPackage(), file(), identity(), at(), candidate() (+5 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.16
Nodes (19): verifyWithdrawal(), knowledgeProblems(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote(), allowed() (+11 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+20 more)

### Community 9 - "plans.cjs"
Cohesion: 0.10
Nodes (27): captions, detail(), flowMap(), draw(), node(), place(), steps, vector() (+19 more)

### Community 10 - "sha"
Cohesion: 0.13
Nodes (38): cleanExcerptCache(), candidateFor(), MAX_CANDIDATE_BYTES, profiles, validateCandidate(), domainFor(), existingRequest(), receiptFrom() (+30 more)

### Community 11 - "lib/controls.js"
Cohesion: 0.16
Nodes (28): picker(), choices(), lessonPanel(), supportsLessons(), projectState(), recordActions(), mutate(), disableButton() (+20 more)

### Community 12 - "explore.js"
Cohesion: 0.15
Nodes (26): project(), explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts() (+18 more)

### Community 13 - "memory.mjs"
Cohesion: 0.11
Nodes (28): allowed, baselineSections, calendarDay(), confirmations, digest(), privateActions, provenance, setupCandidateKey() (+20 more)

### Community 14 - "wiki-graph.cjs"
Cohesion: 0.17
Nodes (26): fs, main(), path, digest(), ensureInside(), hasSymlinkComponent(), remoteSlug(), slash() (+18 more)

### Community 15 - "snapshot"
Cohesion: 0.23
Nodes (15): pendingIntake(), snapshot(), brief(), feedback(), values, playbooks(), getApi(), note() (+7 more)

### Community 16 - "reading.mjs"
Cohesion: 0.20
Nodes (18): directions(), compatibleNotes(), gaps(), link(), plain(), previewStamp(), reading(), readingRole() (+10 more)

### Community 17 - "common.cjs"
Cohesion: 0.20
Nodes (13): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+5 more)

### Community 18 - "pending.js"
Cohesion: 0.17
Nodes (22): continuation(), handoff(), reviewError(), commit(), decisionKey(), onCommit(), outcomeDetail(), proposalDecision() (+14 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 20 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (18): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+10 more)

### Community 21 - "graphify-publish-refresh.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 22 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 23 - "office.js"
Cohesion: 0.17
Nodes (23): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+15 more)

### Community 24 - "vocabulary.mjs"
Cohesion: 0.19
Nodes (15): linkSummary(), packageReleaseStatus(), uiPatternsStatus(), constraints(), domains, { file: packageFile, identity: packageIdentity }, profileInfo(), release (+7 more)

### Community 25 - "readJSON"
Cohesion: 0.19
Nodes (25): activeAttempt(), claimRefusal(), LEDGER, loadLedger(), MAX_ATTEMPTS, REASON_CODE, saveLedger(), git() (+17 more)

### Community 26 - "context.mjs"
Cohesion: 0.18
Nodes (16): projectDirectory(), packageName, versionConstraint(), versionFit(), compatible(), connectingPath(), current(), describe() (+8 more)

### Community 27 - "plans.cjs"
Cohesion: 0.19
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 28 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 29 - "ref_node_fs"
Cohesion: 0.15
Nodes (24): readExcerpt(), storeExcerpt(), CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered() (+16 more)

### Community 30 - "element"
Cohesion: 0.16
Nodes (27): sources(), element(), confirmAction(), checkResult(), labels, correction(), pendingOutcomes(), changed() (+19 more)

### Community 31 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 32 - "cli/commands.mjs"
Cohesion: 0.20
Nodes (9): args(), BARE_FLAGS, BOOLEAN_FLAGS, COMMANDS, HELP, plan(), knowledgeCommands, maintenanceCommands (+1 more)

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
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 37 - "route.mjs"
Cohesion: 0.20
Nodes (23): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+15 more)

### Community 38 - "projectContext"
Cohesion: 0.38
Nodes (7): emitted(), publishedMap(), publishedRead(), publishedSnapshot(), publishedSearch(), projectContext(), officeCommands

### Community 39 - "time.mjs"
Cohesion: 0.40
Nodes (7): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), DAY, checkLinks()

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

### Community 44 - "sections.mjs"
Cohesion: 0.24
Nodes (13): common, discover(), key(), phrases(), rankEntries(), index, indexNote(), noteAliases() (+5 more)

### Community 45 - "revision-contract.js"
Cohesion: 0.52
Nodes (6): checkout(), event(), revision(), revisionRows(), states, time()

### Community 47 - "scripts/setup.mjs"
Cohesion: 0.44
Nodes (8): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), mkdir()

### Community 48 - "json.mjs"
Cohesion: 0.15
Nodes (25): guidanceState(), publishedGuidance(), linkPool(), lookupEntries(), webURL(), officialSections(), catalogBytes(), catalogPath() (+17 more)

### Community 50 - "snapshot.mjs"
Cohesion: 0.27
Nodes (7): indexLookupLinks(), indexLinks(), addCatalogs(), addPointers(), createGraph(), https(), addLinks()

### Community 52 - "connectReports"
Cohesion: 0.46
Nodes (7): arrowhead(), connector(), connectReports(), disconnect(), draw(), connect(), svg()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `element()` connect `element` to `$`, `styleguide.js`, `memory/activity.js`, `button`, `setup-clients.js`, `submitButton`, `lesson-evidence.js`, `plans.cjs`, `lib/controls.js`, `explore.js`, `pending.js`, `office.js`?**
  _High betweenness centrality (0.227) - this node is a cross-community bridge._
- **Should `$` be split into smaller, more focused modules?**
  _Cohesion score 0.05196540880503145 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `nightly.mjs`, `lib/controls.js`, `button`, `element`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `nightly.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.14912280701754385 - nodes in this community are weakly interconnected._
- **Why does `checks()` connect `nightly.mjs` to `readJSON`, `sha`, `explore.js`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06651017214397496 - nodes in this community are weakly interconnected._
- **Should `hosted/setup.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05960755275823769 - nodes in this community are weakly interconnected._