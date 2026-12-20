import { ROOT } from '../../leaf/paths.mjs';
import { parseJSON } from '../../leaf/json.mjs';
import { markdownLinks } from '../../branch/official/documentation/index-links.mjs';
import { git } from '../../branch/platform/git.mjs';
import { catalogPath, readCatalog, verifiedCatalog } from '../../branch/official/registry.mjs';

function fileHash(catalog, url) {
  const matches = [...catalog.skills, ...catalog.docs, ...catalog.pages].filter(
    item => item.url === url,
  );
  const hash = matches.length === 1 ? matches[0].gitBlobSha : null;
  return typeof hash === 'string' && /^[a-f0-9]{40}$/.test(hash) ? hash : null;
}

// A partial match cannot establish that all pinned citations stayed the same.
export function compareCitations(body, before, after) {
  const pin = '/blob/' + before.revision + '/';
  const links = markdownLinks(body.replace(/```[\s\S]*?```|~~~[\s\S]*?~~~/g, '')).map(
    link => link.href.split('#')[0],
  );
  const urls = links.filter(url => url.startsWith('https://github.com/') && url.includes(pin));
  if (!urls.length || urls.length !== body.split(before.revision).length - 1) return;
  const files = [];
  for (const url of new Set(urls)) {
    const prior = fileHash(before, url);
    const current = fileHash(after, url.replace(pin, '/blob/' + after.revision + '/'));
    if (!prior || !current) return;
    files.push({
      path: url.split(pin)[1],
      changed: prior !== current,
    });
  }
  // Other revisions cannot negate a confirmed change, but they rule out an all-clear.
  const repo = urls[0].split(pin)[0];
  if (
    files.some(file => file.changed) ||
    !links.some(url => url.startsWith(repo + '/') && !url.startsWith(repo + pin))
  )
    return files;
}

export function citedFiles(body, { source, cited, current }) {
  if (cited.length !== 40 || !body.includes('/blob/' + cited + '/')) return;
  try {
    const after = readCatalog(source);
    if (after.revision !== current) return;
    const path = catalogPath(source);
    // Look for the removal and introduction of this pin, including merged refreshes.
    const history = git(
      ROOT,
      'log',
      '--first-parent',
      '-2',
      '--format=%H',
      '-S' + cited,
      '--',
      path,
    );
    for (const commit of history.toString().trim().split('\n').filter(Boolean)) {
      const lock = parseJSON(git(ROOT, 'show', commit + ':official/sources.lock.json'));
      const entry = lock.sources[source];
      if (entry?.revision !== cited) continue;
      const before = verifiedCatalog(source, entry, git(ROOT, 'show', commit + ':' + path));
      return compareCitations(body, before, after);
    }
  } catch {
    // Missing history or unverifiable catalogs leave the ordinary warning intact.
  }
}
