#!/usr/bin/env node
import { stageReceiver } from './lib/tree/receiver/stage.mjs';

try {
  const [major, minor] = process.versions.node.split('.').map(Number);
  if (major < 24 || (major === 24 && minor < 14)) throw Error();
  const [revision, settings, output, ...extra] = process.argv.slice(2);
  if (extra.length) throw Error();
  console.log(JSON.stringify(stageReceiver(revision, settings, output)));
} catch {
  console.error(
    'Receiver staging failed. Check the reviewed revision, private settings and new directory.',
  );
  process.exitCode = 1;
}
