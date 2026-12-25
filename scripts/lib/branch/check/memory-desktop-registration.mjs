import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { privateEntry } from './memory-runtime.mjs';

const warning = '--disable-warning=ExperimentalWarning';
const quote = arg => "'" + arg.replaceAll("'", "'\\''") + "'";

function hook({ store, node, engine, tree }, client) {
  const args = [
    'PROJECT_MEMORY_HOME=' + store,
    node,
    warning,
    path.join(engine, 'server/cli.ts'),
    'auto-hook',
    tree,
    client,
  ];
  const command = '/usr/bin/env ' + args.map(quote).join(' ');
  const cursor = client === 'cursor';
  const events = cursor
    ? ['beforeSubmitPrompt', 'postToolUse', 'stop', 'sessionStart']
    : ['UserPromptSubmit', 'PostToolUse', 'Stop'];
  const entry = cursor ? { command } : { hooks: [{ type: 'command', command }] };
  const hooks = Object.fromEntries(events.map(event => [event, [entry]]));
  return JSON.stringify(cursor ? { version: 1, hooks } : { hooks }, null, 2) + '\n';
}

function servers({ node, runtime, checkout, saved, launcher }) {
  const list = values => '[' + values.map(value => JSON.stringify(value)).join(', ') + ']';
  const section = (name, action, tools) => [
    '[mcp_servers.project_memory_' + name + ']',
    'command = ' + JSON.stringify(node),
    'args = ' + list([warning, path.join(runtime, 'server/cli.ts'), action, '--isolated']),
    'cwd = ' + JSON.stringify(checkout),
    'enabled_tools = ' + list(tools),
    'tool_timeout_sec = 180',
    '[mcp_servers.project_memory_' + name + '.env]',
    'PROJECT_MEMORY_HOME = ' + JSON.stringify(saved),
    '',
  ];
  return [
    ...section('review', 'desktop-resume', ['prepare_resume', 'resume_saved']),
    ...section('save', 'desktop-save', ['prepare_save', 'propose_save']),
    ...(launcher
      ? [
          '[mcp_servers.project_memory_drafts]',
          'command = ' + JSON.stringify(launcher),
          'args = ["--desktop-drafts"]',
          'cwd = "/"',
          'enabled_tools = ["prepare_lesson"]',
          'tool_timeout_sec = 10',
          '',
        ]
      : []),
  ].join('\n');
}

// Walk only the expected layout. Never resolve a path from registration content.
export function desktopRegistration(layout, git, directories, hooks) {
  const { checkout } = layout;
  const expected = new Map();
  for (const [dir, name] of hooks) expected.set(dir + '/' + name, hook(layout, dir.slice(1)));
  const config = servers(layout);
  expected.set('.codex/config.toml', config);
  for (const skill of ['resume', 'save']) {
    const dir = '.agents/skills/project-memory-' + skill;
    expected.set(dir + '/SKILL.md', null);
    expected.set(dir + '/agents/openai.yaml', null);
  }

  const folders = new Map();
  for (const file of expected.keys()) {
    let parent = '';
    for (const name of file.split('/')) {
      if (!folders.has(parent)) folders.set(parent, new Set());
      folders.get(parent).add(name);
      parent = path.join(parent, name);
    }
  }
  for (const [relative, names] of folders) {
    const folder = path.join(checkout, relative);
    if (relative) privateEntry(folder, true);
    const actual = relative ? fs.readdirSync(folder) : directories;
    if (actual.length !== names.size || actual.some(name => !names.has(name)))
      throw Error('Unexpected desktop registration');
  }
  if (
    git('ls-files', '-z', '--', ...directories.map(dir => ':(icase)' + dir)) ||
    git('ls-tree', '-z', 'HEAD', '--', ...directories)
  )
    throw Error('Tracked desktop registration');
  const paths = [...expected.keys()];
  if (git('check-ignore', '--', ...paths) !== paths.join('\n'))
    throw Error('Unignored desktop registration');
  const skills = {};
  for (const [file, text] of expected) {
    const full = path.join(checkout, file);
    privateEntry(full);
    const bytes = fs.readFileSync(full);
    if (text === null) skills[file] = createHash('sha256').update(bytes).digest('hex');
    else if (!bytes.equals(Buffer.from(text))) throw Error('Unexpected desktop settings');
  }
  return { skills, registration: createHash('sha256').update(config).digest('hex') };
}
