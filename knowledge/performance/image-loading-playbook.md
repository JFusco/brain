---
title: "Choose image loading by visibility"
domain: "performance"
format: "playbook"
aliases: ["lazy loading", "LCP", "image performance playbook"]
evidence_date: "2026-12-20"
applicability: "Browser-delivered images; identify the likely LCP element and actual viewport conditions before choosing loading behavior"
provenance: "Initial evidence 2026-10-21; webdev-performance@018376bb81e7f77d0c2c23e8e554bac4297163b42153876117c519de5e69c174; official pages read for this proposed workflow; no target application run; web.dev visibility and responsive image modules rechecked 2026-12-20"
status: "current"
versions: []
reviewed_at: "2026-12-20"
---

# Choose image loading by visibility

## When to use this

Use this when a content-heavy page loads too much media or its main image appears late. Identify the visible content and likely Largest Contentful Paint (LCP) element in the target application.

## What to do

**Proposed practice:**

1. Inventory initial-view images separately from images farther down the page. Confirm the layout at relevant viewport widths.
2. Keep initial-view images, especially the likely LCP image, discoverable without `loading="lazy"`. Check the emitted markup in case a component supplies the attribute by default. Evaluate native lazy loading for images that are initially offscreen.
3. Reserve image space. For width-based `srcset`, compare `sizes` with the rendered width in CSS pixels at each breakpoint. Check which candidate the browser requested and how many bytes it transferred. Check the application's image component and CMS transformation behavior rather than assuming every source image is served efficiently.
4. Measure the actual page before and after a change. Report what was measured using the [evidence guidance](../frontend/match-evidence-to-claim.md); do not infer an improvement from an attribute change alone.

## Where guidance differs

**Documented decision branch:** lazy loading can defer offscreen image work, while applying it to an initial-view or likely LCP image can delay important content. With width descriptors, [responsive source selection](https://web.dev/learn/performance/image-performance#sizes) uses `sizes` to describe the intended display width. Loading time and source selection are separate decisions. Re-evaluate when responsive layout changes which image appears first; do not apply one loading rule to every CMS image.

## Evidence and limits

The official [lazy-loading module](https://web.dev/learn/performance/lazy-load-images-and-iframe-elements) explains the visibility/LCP boundary, and [image performance](https://web.dev/learn/performance/image-performance) covers efficient image delivery. This workflow is proposed; no target site was benchmarked. It does not prove field Core Web Vitals, prescribe a framework image API, or establish which element is the LCP candidate without measurement.
