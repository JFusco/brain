// A scheme of two or more characters followed by `//`; single letters are drive roots.
const SCHEME = /[A-Za-z][A-Za-z0-9+.-]+:\/\//y;
const SCHEME_CHAR = /[A-Za-z0-9+.-]/;
const URL_STOP = new Set(['<', '>', '"', '`']);
const SPACE = /[^\S\r\n]/;

// The URL scheme starting at `at` as `{ scheme, after }`, or null. A scheme starts a word.
export function schemeAt(line, at) {
  if (at > 0 && SCHEME_CHAR.test(line[at - 1])) return null;
  SCHEME.lastIndex = at;
  const match = SCHEME.exec(line);
  if (!match) return null;
  return { scheme: match[0].slice(0, -3).toLowerCase(), after: at + match[0].length };
}

// Where a non-file URL that starts at `at` ends: at whitespace, a delimiter or an unbalanced `)`.
export function urlEnd(line, at, end) {
  let depth = 0;
  for (; at < end; at += 1) {
    const char = line[at];
    if (SPACE.test(char) || URL_STOP.has(char)) return at;
    if (char === '(') depth += 1;
    else if (char === ')' && (depth -= 1) < 0) return at;
  }
  return end;
}

// Apostrophes in a URL query are data. Mask them for delimiter matching only, so quotes
// surrounding the URL or a neighboring path keep their original offsets.
export function proseDelimiters(line) {
  if (!line.includes("'") || !line.includes('://')) return line;
  const pieces = [];
  let plain = 0;
  for (let at = 0; at < line.length; at += 1) {
    const url = schemeAt(line, at);
    if (!url || url.scheme === 'file') continue;
    const end = urlEnd(line, url.after, line.length);
    const contentEnd = line[end - 1] === "'" ? end - 1 : end;
    pieces.push(line.slice(plain, at), line.slice(at, contentEnd).replaceAll("'", '_'));
    plain = contentEnd;
    at = end - 1;
  }
  return pieces.join('') + line.slice(plain);
}
