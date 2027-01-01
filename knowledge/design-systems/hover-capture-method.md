---
title: "Choose a capture method for CSS hover states"
format: "playbook"
domain: "design-systems"
aliases: ["CSS hover", "Pseudo States", "Storybook hover", "Playwright hover"]
evidence_date: "2026-12-20"
reviewed_at: "2026-12-20"
applicability: "Storybook/Chromatic visual states and Playwright pointer automation; confirm installed tool and addon versions"
provenance: "playwright-docs@2b872424e6169ff0fd683c0180343963f96230188d530e2b5be4706daaa9829c; official Chromatic hover/focus guide and Playwright Locator reference read 2026-11-01; proposed selection procedure, no visual test executed; rechecked 2026-12-20; 2027-01-01 Playwright screenshot and media references, Storybook pseudo-state addon limits, and WCAG animation criterion checked"
status: "current"
versions: []
---

# Choose a capture method for CSS hover states

## When to use this

Use when a visual test needs hover-only menus or styles. First distinguish a JavaScript event handler from the browser's CSS `:hover` matching: exercising a handler does not by itself establish the CSS state.

## What to do

1. **Documented:** [Chromatic's guide](https://docs.chromatic.com/docs/hoverfocus/) separates JavaScript-triggered hover from CSS hover and recommends the Storybook Pseudo States addon or a mirroring CSS class for the latter. The addon emulates pseudo-classes by rewriting selectors. **Proposed:** use this for a controlled visual specimen; record that it is an emulated state, rather than proof of pointer or keyboard interaction.
2. **Documented:** [Playwright `locator.hover()`](https://playwright.dev/docs/api/class-locator#locator-hover) by default checks actionability, scrolls if needed and moves the page mouse. The `trial` option skips the hover action and `force` bypasses actionability checks. **Proposed:** use the pointer API when testing actual hover behavior, check the initial state, then assert the intended panel or style before capturing. Move the pointer away and check the expected exit behavior separately. Dispatching a synthetic mouse event is not an equivalent CSS-state test.
3. **Proposed:** keep keyboard focus and touch behavior as separate checks. CSS emulation can show appearance without demonstrating that a user can reach or dismiss the state. Use the related [disclosure control guidance](../accessibility/disclosure-control-targets.md) for click-controlled panels.

## Verify the interaction with motion enabled

**Documented, January 1, 2027.** The [Pseudo States addon](https://storybook.js.org/addons/storybook-addon-pseudo-states) rewrites styles and cannot activate the browser's default pseudo-state styling. [Playwright Test screenshot assertions](https://playwright.dev/docs/api/class-pageassertions#page-assertions-to-have-screenshot-1) disable supported animations by default. That setting describes screenshot assertions. Check the options for each other capture API. Playwright can [emulate reduced motion](https://playwright.dev/docs/api/class-page#page-emulate-media). [WCAG 2.2 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) is a Level AAA criterion.

**Proposed:** inspect the styled element in the visual specimen. A pseudo-state selector on a wrapper may also affect descendants. In a separate run, use real pointer and keyboard input and check where focus lands, the visible focus cue, hover exit, activation, Escape and focus restoration where the control supports them. Follow the [forced-colors focus check](../accessibility/forced-colors-keyboard-focus.md) when the same control needs a keyboard check in the user's palette.

**Proposed:** pair stable endpoint screenshots with a motion-enabled interaction. Observe from before input through completion, including target, direction, meaningful intermediate change, interruption and reversal where applicable. Use controlled progress for seekable animations and a recording or bounded observations for scroll-driven or scripted movement. Assert meaningful changes without depending on a real-time midpoint. Repeat with the reduced-motion preference established before navigation and verify that controls and content stay reachable. Still images leave duration and easing unverified.

## Evidence and limits

These are dated documentation checks, not a run of Storybook, Chromatic or Playwright. No browser/device compatibility range is established. Avoid generalizing the guide's informal “trusted event” description into a claim that CSS hover is itself a DOM event or that automation cannot activate it.
