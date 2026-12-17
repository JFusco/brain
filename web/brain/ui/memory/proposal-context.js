const sections = ['architecture', 'decisions', 'avoided', 'conventions', 'boundaries', 'state'];
const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const named = value => typeof value === 'string' && !!value.trim();

export function validProposal(r, section) {
  return (
    !!r &&
    [r.sourceTree, r.targetTree, r.contextVersion, r.version].every(digest) &&
    (r.available === false || (r.available === true && r.sourceTree === r.targetTree)) &&
    sections.includes(r.final?.section) &&
    (section === undefined || section === r.final.section) &&
    named(r.final.source) &&
    named(r.final.text) &&
    r.final.text.length <= 300 &&
    named(r.blob) &&
    named(r.revision) &&
    Array.isArray(r.sources) &&
    r.sources.every(
      row => named(row?.source) && Number.isSafeInteger(row.version) && row.version > 0,
    )
  );
}

// The per-text version can rotate. The checkout, approval context and document cannot.
export function sameProposal(a, b) {
  return (
    [
      'sourceTree',
      'targetTree',
      'contextVersion',
      'available',
      'revision',
      'blob',
      'previous',
    ].every(key => a[key] === b[key]) &&
    a.final.section === b.final.section &&
    a.final.source === b.final.source &&
    a.sources.length === b.sources.length &&
    a.sources.every(
      (row, i) => row.source === b.sources[i].source && row.version === b.sources[i].version,
    )
  );
}
