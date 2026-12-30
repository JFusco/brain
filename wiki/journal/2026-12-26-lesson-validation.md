---
title: "Validate lesson candidates without storage"
date: "2026-12-26"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-26-validate-automatic-lesson-candidates-without-storage-dab56d1b58.md]
---

# Validate lesson candidates without storage

[Issue 777](https://github.com/JFusco/brain/issues/777) adds a [local check](../../docs/office-interfaces.md#validate-a-lesson-candidate) for a narrow set of technical proposals. Restricting the choices prevents callers from adding a narrative, private source references or claims about results. Both the incoming bytes and Brain's rendering must pass privacy checks. A successful response carries no authority to share or publish.

[The regression suite](../../tests/capture-candidate.test.mjs) checks Harper proposals and rejects unsupported producers in disposable storage, including the case where the scanner signals a finding but supplies no report. The scanner now fails closed in that case. The [executed plan](../plans/2026-12-26-validate-automatic-lesson-candidates-without-storage-dab56d1b58.md) leaves manual capture and [nightly review](../topics/automatic-knowledge-maintenance.md) in place.
