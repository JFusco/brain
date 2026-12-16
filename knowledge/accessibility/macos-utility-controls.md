---
title: "Keep macOS utility controls reachable"
format: "playbook"
domain: "accessibility"
aliases: ["menu bar controls", "decorative overlay", "Reduce Motion"]
evidence_date: "2026-12-16"
reviewed_at: "2026-12-16"
applicability: "macOS menu bar utilities with optional decorative windows; check deployment target and SDK availability"
provenance: "Apple MenuBarExtra, NSWindow mouse handling and SwiftUI Reduce Motion documentation read 2026-12-16; proposed interaction checks"
status: "current"
versions: []
---

# Keep macOS utility controls reachable

## When to use this

Use when a menu bar icon or animated overlay represents ongoing work. Essential controls need an intentional recovery path if that surface disappears.

## What to do

**Proposed practice:**

1. Provide a normal application launch path that opens a status/settings window. Put Stop, Hide and a text description of each state in that window. Choose app scenes and lifecycle behavior deliberately; a menu-only app does not automatically provide this fallback.
2. Make a purely decorative overlay pass mouse events through to underlying windows. Do not put essential controls exclusively on a window configured to ignore those events.
3. Respond to Reduce Motion with a static state that conveys the same information. Avoid making animation the only indication of progress or failure.
4. Test icon removal and relaunch, keyboard access and focus, and VoiceOver with the overlay both shown and hidden. Mouse transparency does not establish keyboard behavior or accessibility conformance.

## Evidence and limits

**Documented:** Apple's [MenuBarExtra](https://developer.apple.com/documentation/swiftui/menubarextra) says removing the menu extra automatically terminates an app that appears only in the menu bar. [NSWindow.ignoresMouseEvents](https://developer.apple.com/documentation/appkit/nswindow/ignoresmouseevents) controls mouse-event transparency. SwiftUI's [accessibilityReduceMotion](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducemotion) exposes the system preference and advises avoiding large animations, especially simulated three-dimensional movement.

These mechanisms support the proposed design checks. No native application, relaunch path, keyboard interaction or assistive-technology behavior was exercised. Verify API availability and the chosen application lifecycle on supported macOS releases.
