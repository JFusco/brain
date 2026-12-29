---
title: "Scope an application security review"
domain: "security"
format: "playbook"
aliases: ["ASVS", "security requirements", "security review playbook"]
evidence_date: "2026-12-29"
applicability: "Application review using ASVS 5.0.0 and applicable implementation guidance; agree the assessed surface and requirements before claiming coverage"
provenance: "owasp-asvs@5cf9b032440be53ce345ab3c130fda46ba1ce7a2; owasp-cheat-sheets@c90fbc0e1637a841d007ed510e9168cceffea75c2884806c2881ecdc9f48a23f; previous owasp-cheat-sheets revision c586a5a0c8244e337ae2c2cea0dccc449448d0e05b283a3d290eac71b6464d45; ASVS and both cheat sheets checked 2026-12-20; previous index 5f832320b0be0931ad349aab92409cf32011bcab33d52edbf323341b05e9c9cf; pinned ASVS overview/authentication chapter and rolling Authentication/CSP cheat sheets re-read 2026-11-18; assessment workflow remains proposed; no target application run; pinned ASVS 5.0.0 and current OWASP authentication and CSP guidance checked 2026-12-29"
status: "current"
versions: []
reviewed_at: "2026-12-29"
---

# Scope an application security review

## When to use this

Use this when translating an application's security questions into a bounded review. Identify the application surface, authentication/session design and the requirements the project has agreed to assess.

## What to do

**Proposed practice:**

1. Start from the pinned [ASVS 5.0.0 overview](https://github.com/OWASP/ASVS/blob/5cf9b032440be53ce345ab3c130fda46ba1ce7a2/5.0/en/0x03-What-is-the-ASVS.md). Select relevant versioned requirements instead of treating every security topic as already assessed. Use the documented `v<version>-<chapter>.<section>.<requirement>` form in assessment records, because identifiers can change between ASVS releases.
2. Read the exact requirement text and record the evidence needed to assess it. For authentication questions, follow the pinned [authentication chapter](https://github.com/OWASP/ASVS/blob/5cf9b032440be53ce345ab3c130fda46ba1ce7a2/5.0/en/0x15-V6-Authentication.md).
3. Consult the relevant implementation guidance, such as the [Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), then confirm the actual framework and CMS behavior.
4. Report assessed, failed and unassessed items separately. Preserve missing evidence and unresolved applicability; obtain the project's required security review before broader acceptance claims.

## Separate CSP behavior from reporting

**Documented, rechecked December 20, 2026:** the [CSP cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html) distinguishes an enforced policy from `Content-Security-Policy-Report-Only`, which does not block violations. Reporting configuration and supported browser behavior must be checked separately from whether a policy is enforced.

**Documented delivery limits:** an enforced response header and a separate report-only header can coexist, so a candidate policy can be observed while another policy remains enforced. The cheat sheet recommends HTTP response headers on all responses. A policy delivered through an HTML meta tag does not provide the same framing, sandboxing or violation-endpoint capabilities. Check the actual delivery mechanism before treating a missing report as an endpoint failure.

**Proposed:** agree on allowed-source and bypass acceptance criteria, enforcement mode and violation collection as separate checks. Record the deployed header, tested URL, tool/version, browser and date. Identify which response handlers the sample covers and report gaps explicitly. A result for one route cannot establish application-wide coverage. Reconcile scanner disagreements against those criteria and browser evidence. Record any suspected enforcement weakness separately from a reporting problem. Require evidence for the affected response and policy before assigning an assessment result.

Confirm reporting requirements, endpoint ownership and actual receipt directly. Uncertainty about a paid reporting service does not decide whether reporting is required. The November 18 review checked the whole note against its four cited references; it did not execute the proposed assessment workflow.

## Where guidance differs

**Authority distinction:** ASVS supplies versioned assessment requirements, while cheat sheets explain implementation practices and can change independently. A broadly relevant cheat sheet is not evidence that a particular ASVS requirement passed. When recommendations differ, preserve both source contexts and seek a documented project decision or further evidence; do not silently substitute one for the other.

## Evidence and limits

**Revalidated December 29, 2026.** The pinned ASVS overview and authentication chapter support versioned assessment scope. The live OWASP cheat sheets retain the separate authentication, enforcement and reporting checks. No application, scanner result or browser behavior was evaluated.

The pinned ASVS overview and chapter are documented references. The review sequence is proposed practice, not a security assessment, certification or reproduction of an application's controls. No requirement has been marked passed by this note, and no compliance level is inferred.
