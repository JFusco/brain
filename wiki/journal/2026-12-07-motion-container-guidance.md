---
title: "Revalidate Motion container guidance"
date: "2026-12-07"
topics: [automatic-knowledge-maintenance]
plans: [2026-12-07-revalidate-motion-container-guidance-0bc766da78.md]
---

# Revalidate Motion container guidance

The overdue Motion animation playbook was compared with current official animation, transition, layout, scroll, gesture, scoped animation and performance references. The existing React hub and accessible-loading note were checked for overlap; this extends API-selection guidance without duplicating installation or loading advice.

The clarification distinguishes `layoutScroll` on scrollable containers and `layoutRoot` on fixed containers from `viewport.root`, which selects a viewport for entry/exit triggers. Proposed application checks separately inspect layout alignment and trigger timing after scrolling. Rolling documentation is not a pinned package guarantee or application acceptance.

Evidence: [issue 523](https://github.com/JFusco/brain/issues/523), the [Motion playbook](../../knowledge/react/motion-animation-playbook.md), and its linked official references. No consuming application or performance benchmark was exercised. Other stale notes retain their signals; independent content review and native publication gates remain required.
