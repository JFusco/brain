---
status: "implemented"
executed: true
evidence: ["web/brain/model/motion.js", "web/brain/ui/overlays.js", "tests/viewer-dismissal.test.mjs"]
source_tool: "codex"
source: "Private executed plan retained locally"
topics: ["visual-brain"]
digest: "f36970def11693ab74ee480f25e00c27694f092fc09b8295909ce1fbfe5ff54a"
---

# Brain viewer motion and dismissal

1. Trace the Knowledge animations and replace authored keyframes, element animation calls and manual camera and counter tweens with Motion. Retain CSS control transitions and the existing Three.js renderer.
2. Share timing and selection feedback across the viewer. Preserve reduced motion, pause and resume, and interrupted slides.
3. Give floating panels consistent close controls, outside dismissal and Escape. Preserve a search while closing its results, distinguish a graph drag from a background click and require a positive action for any confirmation.
4. Test interruptions and dismissal, check the built viewer at desktop and mobile sizes with synthetic data, and run the repository checks.
