---
status: "implemented"
executed: true
evidence: ["web/brain/model/motion.js", "web/brain/ui/overlays.js", "tests/viewer-dismissal.test.mjs"]
source_tool: "codex"
source: "Private executed plan retained locally"
topics: ["private-view"]
digest: "44db545b7e566045e87863464e9c91c1105b56f401838356f403bdb3eeb00f6b"
---

# Brain viewer motion and dismissal

1. Trace the Knowledge and Project Memory animations and replace authored keyframes, element animation calls and manual camera and counter tweens with Motion. Retain CSS control transitions and the existing Three.js renderer.
2. Share timing and selection feedback across both views. Preserve reduced motion, pause and resume, interrupted slides, and private content cleanup.
3. Give floating panels consistent close controls, outside dismissal and Escape. Preserve a search while closing its results, distinguish a graph drag from a background click and require a positive action for any confirmation.
4. Test interruptions and dismissal, check the built viewer at desktop and mobile sizes with synthetic data, and run the repository checks.
