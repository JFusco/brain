// Private absolute paths in public Markdown: a named home directory, or any absolute path into
// `.state/`, in POSIX, Windows or `file://` form. Generic `~/...` paths, `<placeholder>` names,
// relative `.state/...` design references and non-file URLs (`https://...`) stay allowed. Hits
// carry positions and rules, never the path itself.
//
// Each line is split into spans enclosed by matching quotes or backticks and the unquoted text
// between them. Non-file URLs are skipped whole, so their paths and query values are never read
// as local paths. Candidate paths are then extracted from each absolute root (including the path
// of a `file://` URL with any authority) and classified by segment. An enclosing delimiter
// bounds its path, so spaces and any other filename characters inside it are data. Unquoted
// POSIX paths end at whitespace; unquoted drive paths, which are already anchored by their drive
// letter, may contain spaces. Scanning is linear in the input.
const DELIMITERS = new Set(['"', "'", '`']);
const WORD = /[\p{L}\p{N}_]/u;
const NOT_ROOT_AFTER = /[\w.\-/\\~$:]/;
const DRIVE = /^[A-Za-z]:[\\/]/;
const SPACE = /[^\S\r\n]/;
// A scheme of two or more characters followed by `//`; single letters are drive roots.
const SCHEME = /[A-Za-z][A-Za-z0-9+.-]+:\/\//y;
const SCHEME_CHAR = /[A-Za-z0-9+.-]/;
// Characters Windows forbids in a path; a drive candidate ends at one. POSIX names allow them.
const DRIVE_STOP = new Set(['<', '>', '|', '*', '?', '"', '\r', '\n']);
const PROSE_STOP = new Set(['"', '`', '(', ')']);
const URL_STOP = new Set(['<', '>', '"', '`']);
const STATE = /^\.state(?![\w.-])/;
const PLACEHOLDER = /^<[^<>]+>/;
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

// The URL scheme starting at `at` as `{ scheme, after }`, or null. A scheme starts a word.
function schemeAt(line, at) {
  if (at > 0 && SCHEME_CHAR.test(line[at - 1])) return null;
  SCHEME.lastIndex = at;
  const match = SCHEME.exec(line);
  if (!match) return null;
  return { scheme: match[0].slice(0, -3).toLowerCase(), after: at + match[0].length };
}

// Where a non-file URL that starts at `at` ends: at whitespace, a delimiter or an unbalanced `)`.
function urlEnd(line, at, end) {
  let depth = 0;
  for (; at < end; at += 1) {
    const char = line[at];
    if (SPACE.test(char) || URL_STOP.has(char)) return at;
    if (char === '(') depth += 1;
    else if (char === ')' && (depth -= 1) < 0) return at;
  }
  return end;
}

// The local root of a `file://` URL whose authority (empty, `localhost` or a host) ends at `at`.
function fileRoot(line, at, end) {
  while (at < end && line[at] !== '/' && !SPACE.test(line[at])) at += 1;
  if (line[at] !== '/') return null;
  if (DRIVE.test(line.slice(at + 1, at + 4))) return { kind: 'drive', start: at + 1 };
  return { kind: 'posix', start: at };
}

// The absolute root starting at `at`, or null. A slash after a word, `~`, `$VAR`, `.` or `:`
// is not a root; URLs are handled by the caller before this is consulted.
function rootAt(line, at) {
  const char = line[at];
  if (char === '/') {
    if (at > 0 && NOT_ROOT_AFTER.test(line[at - 1])) return null;
    return { kind: 'posix', start: at };
  }
  if (DRIVE.test(line.slice(at, at + 3)) && !isWord(line[at - 1]))
    return { kind: 'drive', start: at };
  return null;
}

// Whether something other than the current path starts at `at`: a root or a URL.
const startsAt = (line, at) => rootAt(line, at) !== null || schemeAt(line, at) !== null;

// Where the candidate path beginning at `start` ends within its span.
function candidateEnd(line, start, end, bounded, kind) {
  let at = start + (kind === 'drive' ? 3 : 1);
  while (at < end) {
    const char = line[at];
    if (char === '\r' || char === '\n' || (kind === 'drive' && DRIVE_STOP.has(char))) return at;
    if (!bounded && (PROSE_STOP.has(char) || (char === "'" && !isApostrophe(line, at)))) return at;
    if (SPACE.test(char)) {
      if (!bounded && kind === 'posix') return at;
      let next = at;
      while (next < end && SPACE.test(line[next])) next += 1;
      // Whitespace followed by another absolute root or URL starts a separate candidate.
      if (next < end && startsAt(line, next)) return at;
      at = next;
      continue;
    }
    at += 1;
  }
  return end;
}

// A home name has a letter or digit and does not begin with whitespace ("/Users/ and" is prose).
// A `<placeholder>` is not a name.
const named = segment =>
  segment !== undefined &&
  !SPACE.test(segment[0] ?? ' ') &&
  !PLACEHOLDER.test(segment) &&
  /[\p{L}\p{N}]/u.test(segment);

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
        const url = schemeAt(line, at);
        if (url && url.scheme !== 'file') {
          at = urlEnd(line, url.after, end);
          continue;
        }
        const root = url ? fileRoot(line, url.after, end) : rootAt(line, at);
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
