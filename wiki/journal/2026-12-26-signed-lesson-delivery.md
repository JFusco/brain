---
title: "Authenticate automatic lesson submissions"
date: "2026-12-26"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-26-authenticate-automatic-lesson-submissions-and-receipts-70274a58df.md]
---

# Authenticate automatic lesson submissions

[Issue 780](https://github.com/JFusco/brain/issues/780) adds a [signed local transport](../../docs/automatic-capture.md) for the [candidate validator](../../docs/office-interfaces.md#validate-a-lesson-candidate). A signature binds one request to one enrolled producer, destination, mode and exact lesson. Only the sender holds its signing key. A shadow receipt confirms validation without creating a candidate or changing the nightly queue.

The [executed plan](../plans/2026-12-26-authenticate-automatic-lesson-submissions-and-receipts-70274a58df.md) confines live writing to isolated tests until [nightly review](../topics/automatic-knowledge-maintenance.md) can enforce current grants. The [transport tests](../../tests/automatic-capture.test.mjs) cover revocation, replay, interrupted summary writes and manual priority. They establish neither producer eligibility nor a live deployment.
