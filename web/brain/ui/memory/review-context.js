const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const revision = value =>
  typeof value === 'string' && /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(value);

export function validNote(data, row) {
  return (
    data?.section === row.section &&
    data.source === row.source &&
    typeof data.text === 'string' &&
    data.text.length <= 300 &&
    typeof data.available === 'boolean' &&
    typeof data.changed === 'boolean' &&
    digest(data.version) &&
    revision(data.head) &&
    revision(data.previous) &&
    data.previous.startsWith(row.revision) &&
    (!Object.hasOwn(data, 'context') || digest(data.context))
  );
}

export async function editedNote(fetchData, project, row, data, text) {
  const target = { project, id: row.section };
  const same = review =>
    validNote(review, row) &&
    review.available &&
    ['context', 'head', 'previous', 'text', 'changed', 'excerpt', 'truncated', 'files'].every(
      key => data[key] === review[key],
    );
  const edited = await fetchData('review', { ...target, details: { text } });
  if (!same(edited)) throw Error('409');
  if (!Object.hasOwn(data, 'context')) {
    // Older companions bind the original note and its evidence in the unedited version.
    const original = await fetchData('review', target);
    if (!same(original) || original.version !== data.version) throw Error('409');
  }
  return edited.version;
}
