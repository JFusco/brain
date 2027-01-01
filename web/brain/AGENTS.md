# Brain viewer

Apply the [root agreement](../../AGENTS.md) first, including shared style,
privacy and offline build rules. These decisions also govern viewer tests.

- Trace `main.js` to the existing feature. Keep startup there. Put shared
  primitives in `lib/`, domain decisions in `model/` and rendering or event
  handling in `scene/`, `ui/` or `live/`. Reuse the model when multiple
  surfaces need the same answer.
- Keep the meaning of a note in its producer. If the data shape changes,
  follow the [scripts agreement](../../scripts/AGENTS.md) too. Exercise a
  current and an older or missing value with synthetic data.
- For model and style boundaries run
  `node --test tests/viewer-domain.test.mjs tests/tooling/brain-ui.test.mjs`
  from the root. Exercise changed interactions with keyboard and pointer.
  Verify the offline build with `pnpm run viewer:build`.
