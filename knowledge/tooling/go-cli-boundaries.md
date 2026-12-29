---
title: "Keep Go CLI exit handling at the process boundary"
format: "playbook"
domain: "tooling"
aliases: ["Go CLI structure", "CLI output contract", "stdin validation", "Go command regression tests"]
evidence_date: "2026-12-28"
applicability: "Go CLIs with subcommands or machine-readable stdout. Check the installed Go version and any command framework before using their APIs."
provenance: "Go module layout, package naming, code review, flag, os and testing references, Go command script tests and the Command Line Interface Guidelines read 2026-12-28. Layout and validation procedures proposed."
status: "current"
versions: []
reviewed_at: "2026-12-28"
---

# Keep Go CLI exit handling at the process boundary

## When to use this

Use this when a Go CLI is adding subcommands, sharing behavior with a second interface, or promising a single machine-readable report.

## What to do

1. **Proposed:** start with one entry point per installed binary. Keep related verbs in the same command. Let the entry point supply streams and a cancellable context, call a runner, and exit after the runner returns. Move flag parsing and display into a command package when they obscure execution logic. Split a command family when its flags or dependencies justify a separate package. Keep reusable behavior and its types together in focused packages so another caller can pass typed inputs and use typed results directly. Go's [module layout](https://go.dev/doc/modules/layout) explains the `cmd` convention and `internal` import boundary. Its [package naming](https://go.dev/blog/package-names) and [code review guidance](https://go.dev/wiki/CodeReviewComments#interfaces) favor cohesive packages, concrete results, and small interfaces defined by their consumers.
2. **Proposed:** for a small command family, give each verb its own [`flag.FlagSet`](https://pkg.go.dev/flag#FlagSet) with `ContinueOnError` and injected streams. Consider a framework such as [Cobra](https://cobra.dev/docs/how-to-guides/working-with-commands/) when nested commands, inherited flags, shared help or shell completion make repeated setup difficult to maintain. A new verb can remain in the existing binary and module.
3. **Proposed:** let the runner classify invalid input, cancellation and local I/O failures and finish cleanup before returning. Map those outcomes to the documented exit contract at the process boundary. Go's [`os.Exit` reference](https://pkg.go.dev/os#Exit) says it bypasses deferred functions. Keep human diagnostics bounded and on stderr, following the [CLI output conventions](https://clig.dev/#the-basics). For a command that promises one machine-readable report, validate through the last input record before emitting that report. For an intentional streaming mode, document how consumers identify a complete result and handle a partial stream.
4. **Proposed:** test the public runner with named cases, supplied arguments and input, and separate output buffers. Assert the behavior a caller depends on, such as a status, a meaningful report field or the absence of raw input from diagnostics. Use real temporary repositories or databases when identity, reopen behavior or deletions are the contract. For a fault the runner cannot trigger reliably, use a focused lower-level test as well. A duplicate can go when it covers the same failure at the same interface. See [behavior-focused test pruning](behavior-focused-test-pruning.md).
5. **Proposed:** keep a small built-binary check for process wiring. Test a valid input and the same valid prefix followed by a malformed record with a harmless unique marker. On success, parse the complete report and check its meaningful fields. On rejection before report emission, check the documented status, empty stdout and absence of the marker from both streams. Exercise a failing input reader separately. Go's [testing package](https://pkg.go.dev/testing) supports black-box tests through exported APIs, and its [command test scripts](https://go.dev/src/cmd/go/testdata/script/README) test stdout and stderr independently.

## Evidence and limits

These are proposed boundaries and regression cases. The cited references describe Go mechanisms and output conventions. The output policy can prevent a report from being emitted after rejected input. A report write can still fail partway through, so consumers need an explicit completion contract. Use the [database transaction guidance](../databases/go-operation-transactions.md) for consistency across related database changes.
