// A companion reply must satisfy the same closed contract on both sides of the browser boundary.
export const lessonActions = ['lessonCheckouts', 'lessons'];
const digest = v => typeof v === 'string' && /^[0-9a-f]{64}$/.test(v);
function exact(row, keys) {
  return (
    !!row &&
    typeof row === 'object' &&
    !Array.isArray(row) &&
    Object.keys(row).length === keys.length &&
    keys.every(k => Object.hasOwn(row, k))
  );
}
export function lessonQuery(q) {
  const list = q.action === 'lessonCheckouts';
  return (
    (list || q.action === 'lessons') &&
    exact(q, list ? ['action', 'project', 'version'] : ['action', 'project', 'version', 'tree']) &&
    q.version === 1 &&
    digest(q.project) &&
    (list || digest(q.tree))
  );
}
const stamp = v => Number.isSafeInteger(v) && v >= 0 && v <= 8640000000000000;

function metadata(row) {
  if (
    !exact(row, [
      'operation',
      'symptom',
      'client',
      'reportedAt',
      'checkedAt',
      'evidence',
      'freshness',
    ])
  )
    return false;
  const { operation, symptom, client, reportedAt, checkedAt, evidence, freshness } = row;
  if (
    !['import', 'export', 'query', 'build', 'test', 'render', 'configure', 'deploy'].includes(
      operation,
    ) ||
    ![
      'incomplete-result',
      'duplicate-result',
      'unexpected-value',
      'invalid-format',
      'missing-dependency',
      'timeout',
    ].includes(symptom) ||
    !['codex', 'codex-desktop', 'claude', 'grok', 'grok-build', 'cursor', 'unknown'].includes(
      client,
    ) ||
    !['same', 'different', 'unknown'].includes(freshness) ||
    !stamp(reportedAt)
  )
    return false;
  if (checkedAt === null) return ['reported', 'disputed', 'unavailable'].includes(evidence);
  return stamp(checkedAt) && checkedAt >= reportedAt && ['verified', 'disputed'].includes(evidence);
}

export function lessonResult(action, data) {
  if (data?.version !== 1) return false;
  if (action === 'lessonCheckouts') {
    const rows = data.checkouts;
    return (
      exact(data, ['version', 'checkouts']) &&
      Array.isArray(rows) &&
      rows.length <= 200 &&
      rows.every(
        r =>
          exact(r, ['tree', 'name']) &&
          digest(r.tree) &&
          typeof r.name === 'string' &&
          r.name.length <= 100 &&
          // Companion v1 checkoutName substitutes "Checkout" outside this alphabet.
          /^[\p{L}\p{N}][\p{L}\p{N} ._-]*$/u.test(r.name),
      ) &&
      new Set(rows.map(r => r.tree)).size === rows.length
    );
  }
  return (
    action === 'lessons' &&
    exact(data, ['version', 'rows', 'withheld']) &&
    Number.isSafeInteger(data.withheld) &&
    data.withheld >= 0 &&
    Array.isArray(data.rows) &&
    data.rows.length + data.withheld <= 200 &&
    data.rows.every(metadata)
  );
}
