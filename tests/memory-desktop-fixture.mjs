import assert from 'node:assert/strict';
import childProcess from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { approvedMemoryHooks, discovered } from '../scripts/lib/branch/check/memory-hooks.mjs';
import { worktreeKey } from '../scripts/lib/branch/check/memory-runtime.mjs';
import { setup } from './memory-hook-fixture.mjs';

const hash = value => createHash('sha256').update(value).digest('hex');
const encode = obj => JSON.stringify(obj, null, 2) + '\n';

// Derive the approval from fixture inputs, independently of the disk walk.
function digest(files) {
  const entries = {};
  for (const [file, value] of Object.entries(files)) {
    entries[file] = hash(value);
    let dir = path.dirname(file);
    while (dir !== '.') {
      entries[dir] = 'dir';
      dir = path.dirname(dir);
    }
  }
  return hash(
    Object.keys(entries)
      .sort()
      .map(file => file + '\0' + entries[file] + '\n')
      .join(''),
  );
}

export function desktop(t) {
  const { root, home, tree, write, git, ignore } = setup(t);
  const commit = () =>
    git(
      '-c',
      'user.name=Test',
      '-c',
      'user.email=test@example.invalid',
      'commit',
      '--allow-empty',
      '-qm',
      'fixture',
    );
  commit();
  const support = path.dirname(home);
  const store = path.join(support, 'Project Memory');
  const saved = path.join(store, 'Saved Tasks');
  const app = path.join(support, "Test's Dashboard.app");
  const engine = path.join(app, 'Contents/Resources/engine');
  const node = path.join(app, 'Contents/Helpers/node');
  const runtime = path.join(home, 'desktop-abcde12');
  const review = path.join(runtime, 'dist/Project Memory Review.app');
  const receipt = path.join(support, 'local.projectmemory.dashboard/installation.json');
  const pin = path.join(home, 'approved', tree + '.desktop.json');
  const mkdir = dir => fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  function put(file, value, executable = false) {
    mkdir(path.dirname(file));
    write(file, value);
    if (executable) fs.chmodSync(file, 0o700);
  }
  mkdir(saved);
  put(node, 'fake node', true);
  const shared = {
    'server/cli.ts': 'fake CLI',
    'package.json': '{}',
    'node_modules/pkg/index.js': 'lib',
  };
  const binary = 'dist/Project Memory Review.app/Contents/MacOS/ProjectMemoryReview';
  const bundle = { ...shared, [binary]: 'review', 'scripts/build.sh': 'fixture' };
  for (const [file, value] of Object.entries(shared)) put(path.join(engine, file), value);
  for (const [file, value] of Object.entries(bundle))
    put(path.join(runtime, file), value, file === binary);

  const signatures = new Map([
    [app, { identifier: 'local.projectmemory.dashboard', cdhash: '1'.repeat(40) }],
    [review, { identifier: 'local.projectmemory.review', cdhash: '2'.repeat(40) }],
  ]);
  const installation = { ...signatures.get(app), destination: app, owner: process.getuid() };
  put(receipt, JSON.stringify(installation));
  const calls = [];
  t.mock.method(childProcess, 'spawnSync', (command, args) => {
    calls.push([command, ...args]);
    const { identifier, cdhash, invalid } = signatures.get(args.at(-1));
    return {
      status: invalid && args.includes('--verify') ? 1 : 0,
      stderr: 'Identifier=' + identifier + '\nCDHash=' + cdhash + '\n',
    };
  });

  const skillBytes = {};
  for (const name of ['resume', 'save']) {
    const dir = '.agents/skills/project-memory-' + name;
    skillBytes[dir + '/SKILL.md'] = 'Explicit ' + name + ' only';
    skillBytes[dir + '/agents/openai.yaml'] = 'policy:\n  allow_implicit_invocation: false\n';
  }
  const skills = {};
  for (const [file, value] of Object.entries(skillBytes)) {
    put(path.join(root, file), value);
    skills[file] = hash(value);
  }
  const approved = {
    version: 1,
    tree,
    checkout: worktreeKey(root),
    runtime: path.basename(runtime),
    directory: worktreeKey(runtime),
    store: worktreeKey(store),
    saved: worktreeKey(saved),
    node: hash('fake node'),
    engine: digest(shared),
    bundle: digest(bundle),
    review: signatures.get(review).cdhash,
    skills,
  };
  write(pin, encode(approved));
  const flag = '--disable-warning=ExperimentalWarning';
  const prefix =
    "/usr/bin/env 'PROJECT_MEMORY_HOME=" +
    store +
    "' '" +
    node.replaceAll("'", "'\\''") +
    "' '" +
    flag +
    "' '" +
    engine.replaceAll("'", "'\\''") +
    "/server/cli.ts' 'auto-hook' '" +
    tree +
    "' '";
  for (const [client, file] of [
    ['codex', 'hooks.json'],
    ['claude', 'settings.local.json'],
    ['grok', 'hooks/project-memory.json'],
  ]) {
    const entry = [{ hooks: [{ type: 'command', command: prefix + client + "'" }] }];
    put(
      path.join(root, '.' + client, file),
      encode({ hooks: { UserPromptSubmit: entry, PostToolUse: entry, Stop: entry } }),
    );
  }
  const cursor = [{ command: prefix + "cursor'" }];
  put(
    path.join(root, '.cursor/hooks.json'),
    encode({
      version: 1,
      hooks: {
        beforeSubmitPrompt: cursor,
        postToolUse: cursor,
        stop: cursor,
        sessionStart: cursor,
      },
    }),
  );
  const config = path.join(root, '.codex/config.toml');
  const section = (name, action, tools) =>
    [
      '[mcp_servers.project_memory_' + name + ']',
      'command = "' + node + '"',
      'args = ["' +
        flag +
        '", "' +
        runtime +
        '/server/cli.ts", "desktop-' +
        action +
        '", "--isolated"]',
      'cwd = "' + root + '"',
      'enabled_tools = [' + tools + ']',
      'tool_timeout_sec = 180',
      '[mcp_servers.project_memory_' + name + '.env]',
      'PROJECT_MEMORY_HOME = "' + saved + '"\n',
    ].join('\n');
  write(
    config,
    section('review', 'resume', '"prepare_resume", "resume_saved"') +
      '\n' +
      section('save', 'save', '"prepare_save", "propose_save"'),
  );
  write(ignore, '/.codex/\n/.grok/\n/.claude/\n/.cursor/\n/.agents/\n');
  const check = () => approvedMemoryHooks(root, fs.readdirSync(root).filter(discovered), home, app);
  const reject = () => assert.equal(check(), false);
  const alter = (file, change) => {
    const original = fs.readFileSync(file, 'utf8');
    const altered = change(original);
    assert.notEqual(original, altered);
    write(file, altered);
    reject();
    write(file, original);
  };
  assert.equal(check(), true);
  return {
    root,
    git,
    commit,
    write,
    ignore,
    home,
    app,
    review,
    signatures,
    installation,
    receipt,
    pin,
    approved,
    config,
    node,
    engine,
    runtime,
    saved,
    calls,
    check,
    reject,
    alter,
  };
}
