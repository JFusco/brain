---
title: "Measure missing responses alongside command latency"
format: "playbook"
domain: "performance"
aliases: ["local command timeout", "false timeouts", "response loss"]
evidence_date: "2026-12-15"
reviewed_at: "2026-12-15"
applicability: "Interactive callers of local commands; Node 24 timing APIs, with host deadlines verified separately"
provenance: "nodejs-24-docs@ff36dfdb2741f2c837d57f053c8439266912fb7e2bf91afc9b4a36d23352ec42; Node 24, AWS Builders Library and Google SRE primary references read 2026-12-15; proposed measurement workflow"
status: "current"
versions: []
---

# Measure missing responses alongside command latency

## When to use this

Use when an interactive caller waits for a local command and needs both responsive behavior and reliable delivery. For batch accounting and CPU profiling, start with [time attribution](batch-time-and-history-indexes.md); a per-call deadline is a separate decision.

## What to do

**Proposed practice:**

1. Set separate goals for normal response speed and the acceptable fraction of valid responses lost to a cutoff. Measure invocation through usable output under both light and representative busy conditions.
2. Count every attempt. Report successful-response latency, confirmed timeouts, empty replies and other failures separately. An unexplained empty reply is not a confirmed timeout. Percentiles calculated only from successes can hide missing results.
3. Measure cold startup, input, processing and output phases. Compare elapsed milliseconds with user/system CPU microseconds converted to milliseconds. A gap is a lead for investigating scheduling, I/O or subprocess waits, not proof of one cause.
4. Compare candidate cutoffs against the same workload while keeping the normal speed target fixed. Include setup costs and identify what the host's timer actually covers. Retain a bounded maximum rather than treating a longer timeout as a performance improvement.
5. Report sample sizes and uncertainty. Do not infer a rare-event guarantee from a small successful sample; 100 attempts cannot establish a one-in-a-thousand miss rate. Verify actual delivery separately when a host can discard completed output.

## Evidence and limits

**Documented:** [AWS timeout guidance](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) relates an acceptable false-timeout rate to a downstream latency percentile and discusses setup/network costs. Its service example is a method to evaluate, not a universal local-command duration. [Google SRE's SLO guidance](https://sre.google/sre-book/service-level-objectives/) distinguishes typical and tail latency and notes that timeouts truncate successful-response measurements.

The [Node 24 performance clock](https://nodejs.org/docs/latest-v24.x/api/perf_hooks.html#performancenow) reports process-relative milliseconds. [CPU usage](https://nodejs.org/docs/latest-v24.x/api/process.html#processcpuusagepreviousvalue) reports the current process's user/system microseconds; multiple cores can produce CPU time above elapsed time. Current rolling v24 pages identified v24.24.0 at review, not the consuming host's installed version.

No benchmark, cutoff, loss target or client-delivery behavior was exercised. For first-request context, pair measurement with the [hook delivery contract](../tooling/prompt-hook-delivery.md).
