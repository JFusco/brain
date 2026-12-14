import { list } from '../../leaf/frontmatter.mjs';
import { https, nodeID } from '../visual/snapshot/ids.mjs';
import { tokens } from './tokens.mjs';

// Search-only data must never enlarge a snapshot, briefing or CLI response.
const index = new WeakMap();

function sectionTokens(body) {
  const sections = [[]];
  let fence = '';
  for (const line of body.split(/\r?\n/)) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (marker && marker[1].startsWith(fence) && !marker[2].trim()) fence = '';
    } else if (marker && !(marker[1][0] === '`' && marker[2].includes('`'))) {
      fence = marker[1];
    } else if (/^ {0,3}#{1,6}(?:[ \t]|$)/.test(line)) {
      sections.push([]);
    }
    sections.at(-1).push(line);
  }
  return sections.map(lines => new Set(tokens(lines.join('\n').replace(/\]\([^)]+\)/g, ']'))));
}

export function indexNote(item, { raw, body }) {
  const aliases = list(raw, 'aliases')
    .map(alias => tokens(alias).join(' '))
    .filter(Boolean);
  index.set(item, { aliases, sections: sectionTokens(body), links: new Set() });
  return item;
}

export function searchID(item) {
  if (item.id) return item.id;
  if (!item.url) return item.path;
  const url = https(item.url);
  return url ? nodeID({ kind: item.kind, url }) : null;
}

export function indexLinks({ nodes, edges }) {
  for (const { source, target, relation } of edges) {
    const note = index.get(nodes.get(source));
    if (
      note &&
      (relation === 'cites official reference' ||
        (relation === 'links to' && index.has(nodes.get(target))))
    )
      note.links.add(target);
  }
}

export function sectionMatch(item, words) {
  const note = index.get(item);
  if (!note || !words.length) return {};
  const alias = note.aliases.includes(words.join(' '));
  return {
    alias,
    section: alias || note.sections.some(section => words.every(w => section.has(w))),
    links: note.links,
  };
}

// Give a replay its own link votes. The live snapshot and its index stay unchanged.
export function replayNote(item, links) {
  const copy = { ...item };
  const original = index.get(item);
  if (!original) throw new Error('Missing search index for replay');
  index.set(copy, { ...original, links: new Set(links) });
  return copy;
}

export function noteAliases(item) {
  return index.get(item)?.aliases.slice() ?? [];
}
