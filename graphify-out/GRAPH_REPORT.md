# Graph Report - brain  (2027-01-01)

## Corpus Check
- 249 files · ~72,320 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1192 nodes · 4759 edges · 42 communities (39 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `701ba20a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- nightly.mjs
- ref_node_path
- styleguide.js
- published.mjs
- projectContext
- config
- stage.mjs
- sha
- leaf/paths.mjs
- plans.cjs
- registry.mjs
- audit-plan-candidates.cjs
- archive-plan.cjs
- $
- plans.cjs
- graphify-publish-refresh.cjs
- snapshot
- archive-plan.cjs
- audit-plan-candidates.cjs
- details.js
- config
- routing.cjs
- on-merge-sync.cjs
- graphify-publish-refresh.cjs
- wiki-graph.cjs
- tree/hosted/weekly.mjs
- lock.mjs
- inbox/commands.mjs
- projectContext
- main.js
- relationships/report.mjs
- refresh-issue-state.cjs
- visual-commands.mjs
- at
- common.cjs
- retired-links.cjs
- snapshot
- validate_pr_body.cjs
- common.cjs
- vite.config.js
- reconcile-merges.cjs
- pnpm-workspace.yaml

## God Nodes (most connected - your core abstractions)
1. `at()` - 103 edges
2. `sha()` - 92 edges
3. `$` - 71 edges
4. `readJSON()` - 69 edges
5. `now()` - 52 edges
6. `config()` - 50 edges
7. `writeJSON()` - 48 edges
8. `noSymlinks()` - 39 edges
9. `snapshot()` - 38 edges
10. `element()` - 34 edges

## Surprising Connections (you probably didn't know these)
- `weekly()` --indirect_call--> `driftLine()`  [INFERRED]
  scripts/lib/tree/hosted/weekly.mjs → scripts/lib/branch/hosted/issue-body.mjs
- `probe()` --indirect_call--> `lookup()`  [INFERRED]
  scripts/lib/branch/platform/network/probe.mjs → scripts/lib/branch/platform/network/dns.mjs
- `preference()` --calls--> `$`  [EXTRACTED]
  web/brain/styleguide.js → web/brain/lib/dom.js
- `sample()` --calls--> `element()`  [EXTRACTED]
  web/brain/styleguide.js → web/brain/lib/dom.js
- `noteMarkdown()` --indirect_call--> `navigate()`  [INFERRED]
  web/brain/ui/guidance-render.js → web/brain/model/navigation.js

## Import Cycles
- None detected.

## Communities (42 total, 3 thin omitted)

### Community 0 - "nightly.mjs"
Cohesion: 0.14
Nodes (43): approvedCaptures(), declaredCaptures(), remotePR(), CHECKS, checks(), approvalFile(), branchFile(), privateFile() (+35 more)

### Community 1 - "ref_node_path"
Cohesion: 0.06
Nodes (60): CONFIG_FILES, CONTENT_ROOTS, stagedEntries(), treeEntries(), discovered(), discoveryDirectories, PRIVATE_STORAGE, repositoryProblems() (+52 more)

### Community 2 - "styleguide.js"
Cohesion: 0.10
Nodes (41): captureDuration(), active, bindMotion(), settle(), cancelMotion(), canMove(), effect(), reveal() (+33 more)

### Community 3 - "published.mjs"
Cohesion: 0.12
Nodes (25): verifyWithdrawal(), knowledgeProblems(), guidanceState(), CURATED, curatedBlock(), isNote(), validateKnowledge(), compareCurrentNote() (+17 more)

### Community 4 - "projectContext"
Cohesion: 0.14
Nodes (30): publishedSearch(), projectContext(), projectDirectory(), packageName, versionConstraint(), versionFit(), directions(), common (+22 more)

### Community 5 - "config"
Cohesion: 0.21
Nodes (30): button(), picker(), $, element(), api(), adoptSession(), renderComparison(), LABELS (+22 more)

### Community 6 - "stage.mjs"
Cohesion: 0.08
Nodes (36): here, receive(), root, sha(), verified(), visit(), ./scripts/lib/branch/capture/automatic-request.mjs, ./scripts/lib/branch/platform/config.mjs (+28 more)

### Community 7 - "sha"
Cohesion: 0.17
Nodes (19): publicationMappings(), loadLedger(), config(), owner(), clientHits(), escape(), scrub(), terms() (+11 more)

### Community 8 - "leaf/paths.mjs"
Cohesion: 0.18
Nodes (24): reconcileAutomaticMerges(), activeAttempt(), attemptSummary(), claimRefusal(), LEDGER, MAX_ATTEMPTS, REASON_CODE, saveLedger() (+16 more)

### Community 9 - "plans.cjs"
Cohesion: 0.16
Nodes (27): edgeKey(), endpoint(), needsAttention(), nodeDomains(), nodeObjects, reduced, starLabels, state (+19 more)

### Community 10 - "registry.mjs"
Cohesion: 0.14
Nodes (28): authorizeAutomatic(), ownerOnly(), readGrants(), automaticRequest(), hex(), MAX_REQUEST_BYTES, transportEnvelope(), uuid() (+20 more)

### Community 11 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 12 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (22): BURST_MS, CAPTURE_MS, CATCH_UP_MS, hubDomain(), displayPosition(), domainAnchor(), INDEX_ID, isVisible() (+14 more)

### Community 14 - "$"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 15 - "plans.cjs"
Cohesion: 0.18
Nodes (19): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 16 - "graphify-publish-refresh.cjs"
Cohesion: 0.09
Nodes (29): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+21 more)

### Community 17 - "snapshot"
Cohesion: 0.19
Nodes (22): database(), day(), captureLookup(), eventsAfter(), latestSequence(), metricsWarning(), record(), beginLookupActivity() (+14 more)

### Community 18 - "archive-plan.cjs"
Cohesion: 0.15
Nodes (25): fs, main(), parse(), path, archive(), cell(), defaultSource(), ensureIndex() (+17 more)

### Community 19 - "audit-plan-candidates.cjs"
Cohesion: 0.17
Nodes (24): cleanExcerptCache(), storeExcerpt(), excerpt(), fetchExcerpt(), checkPackageRelease(), packageReleaseStatus(), catalog(), { file: packageFile, identity: packageIdentity } (+16 more)

### Community 20 - "details.js"
Cohesion: 0.17
Nodes (22): domainCoverage(), neighborhood(), overviewReferences(), loadGraph(), renderInventory(), currentSession(), dropSession(), resetSession() (+14 more)

### Community 21 - "config"
Cohesion: 0.14
Nodes (20): binary, expected, files, gh, profile, result, fetchCatalog(), resolve() (+12 more)

### Community 22 - "routing.cjs"
Cohesion: 0.17
Nodes (18): indexLookupLinks(), lookupEntries(), webURL(), rankEntries(), index, indexLinks(), indexNote(), searchID() (+10 more)

### Community 23 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 24 - "graphify-publish-refresh.cjs"
Cohesion: 0.19
Nodes (23): liveAuthority(), pendingCapture(), queueHealth(), exclusions, matches(), requireCompletedReview(), requireScheduled(), reviewState() (+15 more)

### Community 25 - "wiki-graph.cjs"
Cohesion: 0.22
Nodes (18): fs, main(), path, remoteSlug(), slash(), frontmatterProblems(), collect(), add() (+10 more)

### Community 26 - "tree/hosted/weekly.mjs"
Cohesion: 0.24
Nodes (16): bounded(), keepLink(), officialHosts(), restorePrevious(), STATES, classify(), isHealthy(), linkObservation() (+8 more)

### Community 27 - "lock.mjs"
Cohesion: 0.15
Nodes (17): acquire(), alive(), breakStale(), ownerPid(), pause(), readText(), withLock(), args() (+9 more)

### Community 28 - "inbox/commands.mjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 29 - "projectContext"
Cohesion: 0.20
Nodes (19): candidateEnd(), classify(), DELIMITERS, DRIVE_STOP, fileRoot(), isApostrophe(), isPublicProse(), isWord() (+11 more)

### Community 30 - "main.js"
Cohesion: 0.29
Nodes (11): hash(), orbitGalaxy(), addBackgroundStars(), addNebulae(), createGalaxy(), orbitPosition(), glowSprite(), glowTexture() (+3 more)

### Community 31 - "relationships/report.mjs"
Cohesion: 0.20
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 33 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (14): activityText(), usageText(), track(), cancel(), finish(), tween(), navigate(), opener() (+6 more)

### Community 34 - "visual-commands.mjs"
Cohesion: 0.30
Nodes (10): current(), describe(), nodeOf(), priority(), reason, section(), GRAPH_FLAGS, GUIDANCE (+2 more)

### Community 35 - "at"
Cohesion: 0.17
Nodes (25): readExcerpt(), refreshSummary(), summary(), localLinkProblems(), publishedGuidance(), linkPool(), linkSummary(), catalogBytes() (+17 more)

### Community 36 - "common.cjs"
Cohesion: 0.20
Nodes (13): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+5 more)

### Community 37 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 38 - "snapshot"
Cohesion: 0.19
Nodes (16): pendingIntake(), snapshot(), brief(), feedback(), values, getApi(), note(), PINNED (+8 more)

### Community 39 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 40 - "common.cjs"
Cohesion: 0.48
Nodes (4): resolveLink(), renderMarkdown(), blocks(), inline()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `sha()` connect `sha` to `nightly.mjs`, `ref_node_path`, `published.mjs`, `at`, `leaf/paths.mjs`, `registry.mjs`, `audit-plan-candidates.cjs`, `config`, `routing.cjs`, `graphify-publish-refresh.cjs`, `tree/hosted/weekly.mjs`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `nightly.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.13696456901110524 - nodes in this community are weakly interconnected._
- **Why does `at()` connect `at` to `nightly.mjs`, `ref_node_path`, `published.mjs`, `snapshot`, `sha`, `leaf/paths.mjs`, `registry.mjs`, `graphify-publish-refresh.cjs`, `snapshot`, `audit-plan-candidates.cjs`, `config`, `graphify-publish-refresh.cjs`, `tree/hosted/weekly.mjs`, `lock.mjs`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.05524537173082574 - nodes in this community are weakly interconnected._
- **Why does `snapshot()` connect `snapshot` to `visual-commands.mjs`, `published.mjs`, `projectContext`, `leaf/paths.mjs`, `registry.mjs`, `snapshot`, `routing.cjs`, `graphify-publish-refresh.cjs`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `styleguide.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09579100145137881 - nodes in this community are weakly interconnected._
- **Should `published.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1226215644820296 - nodes in this community are weakly interconnected._