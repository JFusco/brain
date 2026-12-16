---
title: "Verify desktop tool destinations and process access"
format: "playbook"
domain: "tooling"
aliases: ["helper directory access", "security scoped bookmarks", "explicit write destination"]
evidence_date: "2026-12-16"
reviewed_at: "2026-12-16"
applicability: "Desktop applications launching managed tools; macOS sandbox bookmarks and Node/Electron launch details require separate installed-version checks"
provenance: "Apple sandbox file access and application launch documentation, Electron app documentation and Node 24 child_process documentation read 2026-12-16; proposed destination and access checks"
status: "current"
versions: []
---

# Verify desktop tool destinations and process access

## When to use this

Use when a desktop frontend selects a directory and a helper later reads or writes there. Project selection, operation authorization, write destination and operating-system access are different decisions.

## Select the destination explicitly

**Proposed practice:** pass the approved destination explicitly when registering each managed command. Prefer an executable and argument array where the host supports them. Withhold a write when the destination is absent or ambiguous. Keep private identifiers out of diagnostics; do not put secrets into command arguments.

Use independent disposable destinations to check routing. Launch the reviewed command with the expected inherited setting missing, then conflicting. Check for one synthetic event in the selected destination and zero in every control. Reverse the selection and repeat after reopening the window. Keep command-parser compatibility and process reuse as separate checks.

**Documented:** [Node child processes](https://nodejs.org/download/release/latest-v24.x/docs/api/child_process.html#child_processspawncommand-args-options) distinguish arguments, working directory and environment. Apple's [createsNewApplicationInstance](https://developer.apple.com/documentation/appkit/nsworkspace/openconfiguration/createsnewapplicationinstance) defaults to reusing a running app. Electron's [second-instance event](https://www.electronjs.org/docs/latest/api/app#event-second-instance) supplies second-launch arguments and working directory to the primary instance; arguments can be reordered or added, and `additionalData` supports explicitly transferred data. A launch request does not by itself establish which configuration a reused process will apply.

## Verify access in each process

**Proposed practice:** treat directory selection, reopening after relaunch and access by a separate helper as three checks. Read a small disposable fixture in each actual process and associate success with that directory and operation. If access changes, pause the affected operation and offer selection again. User approval for an operation does not itself grant OS access.

**Documented:** Apple's [sandbox file-access guide](https://developer.apple.com/documentation/security/accessing-files-from-the-macos-app-sandbox) distinguishes persistent security-scoped bookmarks from interprocess bookmark transfer. For restored explicit security-scoped access, resolve the bookmark, refresh stale bookmark data, start access before use and balance successful access with a stop. The documented interprocess pattern instead creates a bookmark with default options so implicit security scope can transfer; the receiver's access behavior differs. Do not apply the persistent-bookmark recipe blindly to a second executable. Other filesystem permission checks still apply.

**Proposed practice:** test the signed frontend and independently launched helper after relaunch, withdrawal of access and directory replacement. Keep a successful picker action from becoming a blanket claim that every helper operation is connected.

## Evidence and limits

No signed application, bookmark transfer or destination-isolation test was performed. Confirm sandbox entitlements, deployment target, host command parser and actual process topology. These procedures do not authorize directory access or writes. For received data, use [external-event validation](external-event-validation.md) independently from destination selection.
