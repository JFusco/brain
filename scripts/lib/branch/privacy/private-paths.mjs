// Private absolute paths in public Markdown: a named home directory, or any absolute path into
// `.state/`, in POSIX, Windows or `file://` form. Generic `~/...` paths, `<placeholder>` names and
// relative `.state/...` design references stay allowed. Hits carry positions and rules, never the
// path itself.
//
// Each line is split into spans enclosed by matching quotes or backticks and the unquoted text
// between them. Candidate paths are then extracted from each absolute root and classified by
// segment. An enclosing delimiter bounds its path, so spaces and other delimiter characters
// inside it are data. Unquoted POSIX paths end at whitespace; unquoted drive paths, which are
// already anchored by their drive letter, may contain spaces. Scanning is linear in the input.
const DELIMITERS = new Set(['"', "'", '`']);
const WORD = /[\p{L}\p{N}_]/u;
const NOT_ROOT_AFTER = /[\w.\-/\\~$:]/;
const DRIVE = /^[A-Za-z]:[\\/]/;
const SPACE = /[^\S\r\n]/;
const ALWAYS_STOP = new Set(['<', '>', '|', '*', '?', '\r', '\n']);
const PROSE_STOP = new Set(['"', '`', '(', ')']);
const STATE = /^\.state(?![\w.-])/;
const PUBLIC_PROSE = /^(?:(?:knowledge|wiki|skills|docs)\/.+|[^/]+)\.md$/;

const isWord = char => char !== undefined && WORD.test(char);
// An apostrophe between letters (O'Brien, don't) is text, never a quote.
const isApostrophe = (line, at) => isWord(line[at - 1]) && isWord(line[at + 1]);

// Spans of one line: [start, end, bounded]. A single quote opens only after a non-word character
// and closes only before one; an opener without a closer on the line is ordinary text.
function spans(line) {
  const result = [];
  const unclosed = new Set();
  let plain = 0;
  for (let at = 0; at < line.length; at += 1) {
    const quote = line[at];
    if (!DELIMITERS.has(quote) || unclosed.has(quote)) continue;
    if (quote === "'" && isWord(line[at - 1])) continue;
    let close = line.indexOf(quote, at + 1);
    if (quote === "'")
      while (close !== -1 && isWord(line[close + 1])) close = line.indexOf(quote, close + 1);
    if (close === -1) {
      unclosed.add(quote);
      continue;
    }
    result.push([plain, at, false], [at + 1, close, true]);
    at = close;
    plain = close + 1;
  }
  result.push([plain, line.length, false]);
  return result;
}

// The absolute root starting at `at`, or null. `file://` prefixes and `/C:/` forms resolve to
// their POSIX or drive root; a slash after a word, `~`, `$VAR`, `.` or a URL scheme does not.
function rootAt(line, at) {
  const char = line[at];
  if (char === '/') {
    const fileUrl = line.slice(Math.max(0, at - 7), at).toLowerCase() === 'file://';
    if (!fileUrl && at > 0 && NOT_ROOT_AFTER.test(line[at - 1])) return null;
    if (fileUrl && DRIVE.test(line.slice(at + 1, at + 4))) return { kind: 'drive', start: at + 1 };
    return { kind: 'posix', start: at };
  }
  if (DRIVE.test(line.slice(at, at + 3)) && !isWord(line[at - 1]))
    return { kind: 'drive', start: at };
  return null;
}

// Where the candidate path beginning at `start` ends within its span.
function candidateEnd(line, start, end, bounded, kind) {
  let at = start + (kind === 'drive' ? 3 : 1);
  while (at < end) {
    const char = line[at];
    if (ALWAYS_STOP.has(char)) return at;
    if (!bounded && (PROSE_STOP.has(char) || (char === "'" && !isApostrophe(line, at)))) return at;
    if (SPACE.test(char)) {
      if (!bounded && kind === 'posix') return at;
      let next = at;
      while (next < end && SPACE.test(line[next])) next += 1;
      // Whitespace followed by another absolute root starts a separate candidate.
      if (next < end && rootAt(line, next)) return at;
      at = next;
      continue;
    }
    at += 1;
  }
  return end;
}

// A home name has a letter or digit and does not begin with whitespace ("/Users/ and" is prose).
const named = segment =>
  segment !== undefined && !SPACE.test(segment[0] ?? ' ') && /[\p{L}\p{N}]/u.test(segment);

function classify(path, kind) {
  const segments = path.slice(kind === 'drive' ? 3 : 1).split(/[\\/]/);
  const [first, second] = segments;
  const rules = [];
  if (
    kind === 'posix'
      ? ((first === 'Users' || first === 'home') && named(second)) || first === 'root'
      : /^(?:users|documents and settings)$/i.test(first) && named(second)
  )
    rules.push('home-directory');
  if (segments.some(segment => STATE.test(segment.trimStart()))) rules.push('private-state');
  return rules;
}

// Exported for tests and the content checker.
export const isPublicProse = id => PUBLIC_PROSE.test(id);

export function privatePathHits(text) {
  const hits = [];
  let offset = 0;
  text.split('\n').forEach((line, index) => {
    for (const [start, end, bounded] of spans(line))
      for (let at = start; at < end;) {
        const root = rootAt(line, at);
        if (!root) {
          at += 1;
          continue;
        }
        const stop = candidateEnd(line, root.start, end, bounded, root.kind);
        for (const rule of classify(line.slice(root.start, stop), root.kind))
          hits.push({ rule, index: offset + root.start, line: index + 1 });
        at = Math.max(stop, at + 1);
      }
    offset += line.length + 1;
  });
  return hits;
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
