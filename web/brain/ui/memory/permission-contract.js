const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const path = value => typeof value === 'string' && !!value.trim() && !/[\p{Cc}]/u.test(value);
const paths = list => Array.isArray(list) && list.every(path);
const task = value => typeof value === 'string' && /^[a-z0-9][a-z0-9.-]{0,59}$/i.test(value);
const rights = ['surface', 'events', 'baseline', 'reporting'];
const endpoints = ['sourceTree', 'sourceTask', 'targetTree', 'targetTask'];

function pair(row) {
  return (
    digest(row?.sourceTree) &&
    Object.keys(row).length === endpoints.length &&
    digest(row.targetTree) &&
    task(row.sourceTask) &&
    task(row.targetTask)
  );
}

// Ordering and object key order are immaterial. Extra permissions are not.
function matches(rows, choices, fields) {
  if (!Array.isArray(rows) || rows.length !== choices.length) return false;
  const remaining = [...choices];
  for (const row of rows) {
    if (!row || Object.keys(row).length !== fields.length) return false;
    const index = remaining.findIndex(choice => fields.every(key => row[key] === choice[key]));
    if (index < 0) return false;
    remaining.splice(index, 1);
  }
  return true;
}

export const hasPlan = current => current.hasFuture === true || current.future === true;
export const sameParent = current => current.hasFuture === true && current.future === true;

export function validReview(review, target, choices) {
  const checkout = review?.target;
  if (
    !checkout ||
    !path(target.project) ||
    !path(target.root) ||
    !digest(target.tree) ||
    !Number.isSafeInteger(target.generation) ||
    target.generation < 0 ||
    typeof target.revision !== 'string' ||
    !/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(target.revision) ||
    !['project', 'root', 'tree', 'revision', 'generation'].every(
      key => checkout[key] === target[key],
    ) ||
    (choices.future &&
      (!path(target.interactiveParent) || checkout.interactiveParent !== target.interactiveParent))
  )
    return false;

  return (
    digest(review.version) &&
    paths(review.files) &&
    paths(review.conflicts) &&
    paths(review.localGitExcludes) &&
    path(review.node) &&
    review.node.startsWith('/') &&
    Array.isArray(review.generated) &&
    review.generated.every(
      file =>
        path(file?.path) &&
        Object.keys(file).length === 2 &&
        typeof file.content === 'string' &&
        !!file.content.trim(),
    ) &&
    Array.isArray(review.incoming) &&
    review.incoming.every(row => pair(row) && row.targetTree === target.tree) &&
    choices.grants.length > 0 &&
    matches(review.grants, choices.grants, rights) &&
    matches(review.sharing, choices.sharing, endpoints) &&
    review.sharing.every(row => pair(row) && row.sourceTree === target.tree)
  );
}
