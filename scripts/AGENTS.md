# Brain scripts

Apply the [root agreement](../AGENTS.md) first. These rules cover maintained
scripts and their tests. Keep the managed wiki tools under their installer.

- Put command options and help in the existing table in `lib/tree/cli/`.
  Entry points parse and wire. Trees coordinate I/O, locks and history.
  Branches own domain rules and adapters. Leaves provide reusable primitives.
  Follow the [layer rules](../README.md#working-on-brains-code) for imports.
- For link health, `lib/branch/links/classify.mjs` owns the meaning of a
  probe and its persisted fields. Scheduling chooses when to retry. The check
  command owns bounded probing and archiving. A new health state should have
  the same meaning in retry selection, the batch summary and weekly reporting.
- Use synthetic observations to test a success, a failure and prior state.
  From the root run `node --test tests/architecture.test.mjs tests/link-health.test.mjs`
  for these rules. Choose the corresponding command tests for other work.
  Never exercise scheduled publication to test a helper.
- If emitted data changes, check existing readers and follow the
  [viewer agreement](../web/brain/AGENTS.md) for viewer consumers.
