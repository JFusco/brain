// Private absolute paths in public Markdown: a named home directory, or any absolute path into
// `.state/`. Generic `~/...` paths and relative `.state/...` design references stay allowed.
// Hits carry positions and rules, never the path itself.
const START = String.raw`(?:(?<![\w.\-/\\~])|(?<=file:\/\/))`;
const NAME = String.raw`[A-Za-z0-9._-]+`;
const PATTERNS = [
  ['home-directory', new RegExp(String.raw`${START}/(?:Users|home)/${NAME}/`, 'g')],
  ['home-directory', new RegExp(String.raw`${START}/root/`, 'g')],
  ['home-directory', new RegExp(String.raw`(?<![\w])[A-Za-z]:[\\/]Users[\\/]${NAME}[\\/]`, 'g')],
  ['private-state', new RegExp(String.raw`${START}/[^\s"'\`<>()]*?/\.state(?:/|\b)`, 'g')],
];
const PUBLIC_PROSE = /^(?:(?:knowledge|wiki|skills|docs)\/.+|[^/]+)\.md$/;

export function privatePathHits(text) {
  const hits = [];
  for (const [rule, pattern] of PATTERNS)
    for (const match of text.matchAll(pattern))
      hits.push({
        rule,
        index: match.index,
        line: text.slice(0, match.index).split('\n').length,
      });
  return hits.sort((a, b) => a.index - b.index);
}

// Knowledge notes, archived plans, journals and other public prose must not publish private paths.
export function privatePathProblems(entries) {
  const issues = [];
  for (const entry of entries) {
    if (!PUBLIC_PROSE.test(entry.id)) continue;
    const lines = new Map();
    for (const hit of privatePathHits(entry.bytes.toString('utf8')))
      if (!lines.has(hit.line)) lines.set(hit.line, hit.rule);
    for (const [line, rule] of lines)
      issues.push(`${entry.id}:${line}: private absolute path (${rule}; value suppressed)`);
  }
  return issues;
}
