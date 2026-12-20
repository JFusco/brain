# Graph Report - brain  (2026-12-20)

## Corpus Check
- 293 files · ~89,135 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1446 nodes · 5606 edges · 49 communities (47 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 233 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a896447`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- at
- documentation/fetch.mjs
- explore.js
- readJSON
- wiki-graph.cjs
- lib/controls.js
- plans.cjs
- refresh-issue-state.cjs
- published.mjs
- plans.cjs
- rebuild
- archive-plan.cjs
- animate.js
- hosted/setup.mjs
- metrics.js
- routing.cjs
- retired-links.cjs
- refresh-issue-state.cjs
- styleguide.js
- network.js
- reading.mjs
- dns.mjs
- snapshot
- model/motion.js
- flow
- private-paths.mjs
- memory-hooks.mjs
- setup.js
- main.js
- reconcile-merges.cjs
- common.cjs
- track
- tree/hosted/weekly.mjs
- validate_pr_body.cjs
- dates.cjs
- fs-safe.mjs
- capture-nebula.js
- sha
- is-pin-courier-pr.cjs
- $
- office.js
- outcome-graph.js
- memory/activity.js
- baseline.js
- registry.mjs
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

### Community 0 - "at"
Cohesion: 0.16
Nodes (28): domainFor(), publicationMappings(), existingRequest(), receiptFrom(), recordRequest(), requestBinding(), refreshSummary(), summary() (+20 more)

### Community 1 - "documentation/fetch.mjs"
Cohesion: 0.13
Nodes (27): buildCatalog(), relativeProblems(), skillPolicy(), skillsOf(), ACCEPT, fetchDocumentationCatalog(), codePoint(), decode() (+19 more)

### Community 2 - "explore.js"
Cohesion: 0.12
Nodes (30): connections(), explore(), dispose(), mode(), show(), view(), figures(), showFolderCounts() (+22 more)

### Community 3 - "readJSON"
Cohesion: 0.07
Nodes (87): classify(), retryDelay(), dueBuckets(), HEALTHY, roundRobin(), linkSummary(), CHECKS, checks() (+79 more)

### Community 4 - "wiki-graph.cjs"
Cohesion: 0.17
Nodes (26): fs, main(), path, digest(), ensureInside(), hasSymlinkComponent(), remoteSlug(), slash() (+18 more)

### Community 5 - "lib/controls.js"
Cohesion: 0.16
Nodes (24): picker(), continuation(), handoff(), disableButton(), reviewError(), commit(), decisionKey(), mountReviews() (+16 more)

### Community 6 - "plans.cjs"
Cohesion: 0.19
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 7 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 8 - "published.mjs"
Cohesion: 0.14
Nodes (25): knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), publishedGuidance(), compareCurrentNote() (+17 more)

### Community 9 - "plans.cjs"
Cohesion: 0.13
Nodes (19): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+11 more)

### Community 10 - "rebuild"
Cohesion: 0.26
Nodes (16): domainCoverage(), neighborhood(), overviewReferences(), loadGraph(), renderInventory(), tween(), resetSession(), focusNode() (+8 more)

### Community 11 - "archive-plan.cjs"
Cohesion: 0.13
Nodes (28): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+20 more)

### Community 12 - "animate.js"
Cohesion: 0.24
Nodes (18): edgeKey(), endpoint(), needsAttention(), animate(), motion(), orbitGalaxy(), origin, pulseCorona() (+10 more)

### Community 13 - "hosted/setup.mjs"
Cohesion: 0.17
Nodes (11): binary, expected, files, gh, profile, result, archive(), checksumFor() (+3 more)

### Community 14 - "metrics.js"
Cohesion: 0.11
Nodes (43): usageText(), resolveLink(), renderMarkdown(), api(), navigate(), opener(), adoptSession(), currentSession() (+35 more)

### Community 15 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 16 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 17 - "refresh-issue-state.cjs"
Cohesion: 0.21
Nodes (23): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+15 more)

### Community 18 - "styleguide.js"
Cohesion: 0.19
Nodes (12): disabled, filter, preference(), preview, reset, respond(), sample(), size() (+4 more)

### Community 19 - "network.js"
Cohesion: 0.12
Nodes (30): hubDomain(), activityText(), displayPosition(), domainAnchor(), INDEX_ID, isVisible(), position(), emitActiveParticles() (+22 more)

### Community 20 - "reading.mjs"
Cohesion: 0.06
Nodes (48): emitted(), publishedMap(), publishedSnapshot(), publishedSearch(), acquire(), alive(), breakStale(), ownerPid() (+40 more)

### Community 21 - "dns.mjs"
Cohesion: 0.43
Nodes (3): addresses, lookup(), probe()

### Community 22 - "snapshot"
Cohesion: 0.06
Nodes (69): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+61 more)

### Community 23 - "model/motion.js"
Cohesion: 0.12
Nodes (32): active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal(), staggerIn() (+24 more)

### Community 24 - "flow"
Cohesion: 0.67
Nodes (4): edges(), flow(), draw(), svg()

### Community 25 - "private-paths.mjs"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 26 - "memory-hooks.mjs"
Cohesion: 0.15
Nodes (23): approvedMemoryHooks(), files, location, verifyTerminal(), approvedRuntime(), bundleHash(), add(), visit() (+15 more)

### Community 27 - "setup.js"
Cohesion: 0.09
Nodes (43): blocks(), inline(), acknowledge(), acknowledgements, activated(), isWrite(), named(), object() (+35 more)

### Community 28 - "main.js"
Cohesion: 0.31
Nodes (10): hash(), setNavigator(), addBackgroundStars(), addNebulae(), createGalaxy(), glowSprite(), glowTexture(), createAfterglow() (+2 more)

### Community 29 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 30 - "common.cjs"
Cohesion: 0.12
Nodes (23): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+15 more)

### Community 31 - "track"
Cohesion: 1.00
Nodes (3): track(), cancel(), finish()

### Community 32 - "tree/hosted/weekly.mjs"
Cohesion: 0.21
Nodes (16): run, body(), driftLine(), localLine(), MARKER, short(), TITLE, bounded() (+8 more)

### Community 33 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 35 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 37 - "fs-safe.mjs"
Cohesion: 0.14
Nodes (29): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), localLinkProblems(), discovered(), PRIVATE_STORAGE, repositoryProblems() (+21 more)

### Community 39 - "capture-nebula.js"
Cohesion: 0.24
Nodes (8): BURST_MS, CAPTURE_MS, captureDuration(), CATCH_UP_MS, converge, createCaptureNebula(), SECTOR, SPREAD

### Community 40 - "sha"
Cohesion: 0.14
Nodes (34): cleanExcerptCache(), readExcerpt(), storeExcerpt(), linkPool(), excerpt(), fetchExcerpt(), indexLookupLinks(), installedEntries() (+26 more)

### Community 42 - "$"
Cohesion: 0.20
Nodes (22): $, projectState(), recordActions(), mutate(), recordKey(), notice(), pair(), clientNames (+14 more)

### Community 43 - "office.js"
Cohesion: 0.16
Nodes (24): actionRow(), input(), officePanel(), boundOffice(), disconnect(), results(), revokeBinding(), settle() (+16 more)

### Community 44 - "outcome-graph.js"
Cohesion: 0.08
Nodes (36): sources(), captions, detail(), flowMap(), draw(), node(), place(), steps (+28 more)

### Community 45 - "memory/activity.js"
Cohesion: 0.26
Nodes (11): activity(), show(), lengths(), loadActivity(), reasons(), days(), labels, localDay() (+3 more)

### Community 46 - "baseline.js"
Cohesion: 0.25
Nodes (12): baseline(), labels, loadBaseline(), reason(), mountBaseline(), refresh(), valid(), digest() (+4 more)

### Community 49 - "registry.mjs"
Cohesion: 0.20
Nodes (21): officialSections(), catalogBytes(), catalogHosts(), catalogPath(), lock(), readCatalog(), registry(), runnerBlocked() (+13 more)

### Community 50 - "element"
Cohesion: 0.17
Nodes (31): button(), submitButton(), element(), confirmAction(), checkResult(), labels, correction(), changed() (+23 more)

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

- **Why does `element()` connect `element` to `explore.js`, `lib/controls.js`, `rebuild`, `$`, `office.js`, `animate.js`, `metrics.js`, `memory/activity.js`, `baseline.js`, `outcome-graph.js`, `styleguide.js`, `network.js`, `model/motion.js`, `setup.js`?**
  _High betweenness centrality (0.228) - this node is a cross-community bridge._
- **Should `documentation/fetch.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12660028449502134 - nodes in this community are weakly interconnected._
- **Why does `show()` connect `explore.js` to `element`, `readJSON`, `$`, `fs-safe.mjs`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `explore.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12063492063492064 - nodes in this community are weakly interconnected._
- **Why does `notice()` connect `$` to `sha`, `element`, `lib/controls.js`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `readJSON` be split into smaller, more focused modules?**
  _Cohesion score 0.06838709677419355 - nodes in this community are weakly interconnected._
- **Should `refresh-issue-state.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1350806451612903 - nodes in this community are weakly interconnected._