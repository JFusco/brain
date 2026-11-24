// Private absolute paths in public Markdown: a named home directory, or any absolute path into
// `.state/`, in POSIX, Windows or `file://` form. Generic `~/...` paths, `<placeholder>` names and
// relative `.state/...` design references stay allowed. Hits carry positions and rules, never the
// path itself.
const START = String.raw`(?:(?<![\w.\-/\\~])|(?<=file:\/\/))`;
const DRIVE = String.raw`(?<![\w])[A-Za-z]:[\\/]`;
// One path segment; inner runs of horizontal whitespace are allowed ("Jane Doe", "Brain  Work").
const CHAR = String.raw`[^\s/\\<>"'\`()|*?]`;
const GAP = String.raw`[^\S\r\n]+`;
const SEGMENT = String.raw`${CHAR}+(?:${GAP}${CHAR}+)*`;
// A segment bounded by quotes or a drive letter before `.state` may also start or end with spaces.
const BOUNDED = String.raw`(?:${GAP})?${SEGMENT}(?:${GAP})?`;
// Unquoted POSIX prose cannot reliably bound a spaced path, so those segments stay space-free.
const TIGHT = String.raw`[^\s/\\<>"'\`()|*?]+`;
const STATE = String.raw`\.state(?![\w.-])`;
const PATTERNS = [
  ['home-directory', new RegExp(String.raw`${START}/(?:Users|home)/${SEGMENT}/`, 'g')],
  ['home-directory', new RegExp(String.raw`${START}/root/`, 'g')],
  [
    'home-directory',
    new RegExp(String.raw`${DRIVE}(?:Users|Documents and Settings)[\\/]${SEGMENT}[\\/]`, 'gi'),
  ],
  ['private-state', new RegExp(String.raw`${START}/(?:${TIGHT}/)*${STATE}`, 'g')],
  // A quoted POSIX path is bounded by its quotes, so it may contain spaces.
  ['private-state', new RegExp(String.raw`(?<=["'\`](?:file://)?)/(?:${BOUNDED}/)*${STATE}`, 'g')],
  ['private-state', new RegExp(String.raw`${DRIVE}(?:${BOUNDED}[\\/])*${STATE}`, 'gi')],
];
const PUBLIC_PROSE = /^(?:(?:knowledge|wiki|skills|docs)\/.+|[^/]+)\.md$/;

// Paths whose content the private-path rule applies to.
export const isPublicProse = id => PUBLIC_PROSE.test(id);

export function privatePathHits(text) {
  const hits = [];
  const seen = new Set();
  for (const [rule, pattern] of PATTERNS)
    for (const match of text.matchAll(pattern)) {
      const key = `${rule}:${match.index}`;
      if (seen.has(key)) continue;
      seen.add(key);
      hits.push({
        rule,
        index: match.index,
        line: text.slice(0, match.index).split('\n').length,
      });
    }
  return hits.sort((a, b) => a.index - b.index);
}

// Knowledge notes, archived plans, journals and other public prose must not publish private paths.
export function privatePathProblems(entries) {
  const issues = [];
  for (const entry of entries) {
    if (!isPublicProse(entry.id)) continue;
    const lines = new Map();
    for (const hit of privatePathHits(entry.bytes.toString('utf8')))
      if (!lines.has(hit.line)) lines.set(hit.line, hit.rule);
    for (const [line, rule] of lines)
      issues.push(`${entry.id}:${line}: private absolute path (${rule}; value suppressed)`);
  }
  return issues;
}
