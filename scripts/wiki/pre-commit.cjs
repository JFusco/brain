#!/usr/bin/env node
"use strict";

const { repoRoot, git, substantive } = require("./lib/common.cjs");
const { discover } = require("./lib/plans.cjs");

function main() {
  const root = repoRoot(process.cwd());
  const staged = git(["diff", "--cached", "--name-only", "--diff-filter=ACMRD"], root).split(/\r?\n/).filter(Boolean);
  if (substantive(staged) && !staged.some((item) => item.startsWith("wiki/journal/"))) console.warn("wiki warning: substantive staged changes have no journal entry");
  try {
    const manifest = discover(root, [], { sinceDays: 2 });
    const pending = manifest.candidates.filter((item) => item.association !== "unmatched");
    if (pending.length) console.warn(`wiki warning: ${pending.length} historical plan candidates still need an evidence audit`);
  } catch (error) { console.warn(`wiki warning: plan discovery failed open: ${error.message}`); }
  return 0;
}
if (require.main === module) process.exit(main());
module.exports = { main };
