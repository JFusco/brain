---
title: "Distinguish submitted and distributed macOS artifacts"
format: "playbook"
domain: "tooling"
aliases: ["stapled DMG checksum", "notarization CDHash", "download artifact verification"]
evidence_date: "2026-12-16"
reviewed_at: "2026-12-16"
applicability: "Signed macOS disk images distributed outside the App Store with stapled notarization tickets; verify current tools and supported deployment releases"
provenance: "Apple packaging documentation and Apple Developer Technical Support explanation of stapled disk image hashes read 2026-12-16; proposed release evidence procedure"
status: "current"
versions: []
---

# Distinguish submitted and distributed macOS artifacts

## When to use this

Use when a signed disk image changes after notarization because a ticket is stapled to it. Identify which stage a checksum describes before comparing releases.

## What to do

**Proposed practice:**

1. Follow Apple's signing and packaging order. Record the submission artifact's SHA-256 before stapling, its signed disk-image code-directory hash and the notarization result/log.
2. After stapling, calculate a separate SHA-256 for the final distribution artifact. Use that digest when checking the exact downloaded file. Do not expect the pre-stapling whole-file digest to match it.
3. For a signed disk image, compare its code-directory hash with the notarization log as described by Apple. Keep that relationship separate from the final download's whole-file identity.
4. On separate fresh systems, test online and offline first launch from the actual downloaded distribution. Verify the installed copy and embedded helpers after ejecting the image. A checksum match alone cannot establish launch or helper behavior.

## Evidence and limits

**Documented:** Apple's [packaging guide](https://developer.apple.com/documentation/xcode/packaging-mac-software-for-distribution) describes signing nested code and enclosing containers in order, assigning a disk image its own identifier, notarizing the outermost distribution and stapling for offline ticket availability. It recommends distribution testing on a different Mac and considers installation, upgrade and launch conditions.

Apple Developer Technical Support's [stapled-image explanation](https://developer.apple.com/forums/thread/706379) distinguishes the changed whole-file hash from the signed disk image's code-directory hash used with the notary log. That distinction is specific to the described signed-image case; do not assume identical rules for unsigned images or installer packages.

No artifact was signed, notarized, downloaded or launched for this guidance. Recheck current Apple documentation and the exact artifact type; these proposed checks do not establish release acceptance.
