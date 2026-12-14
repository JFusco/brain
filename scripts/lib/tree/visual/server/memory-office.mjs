import { strict } from './request.mjs';
const selection = ['tree', 'officeProject', 'task', 'ticket'];
const shapes = {
  officeStatus: [],
  officePreview: selection,
  officeBind: [...selection, 'generation', 'repository'],
  officeResults: ['generation', 'tree', 'task'],
  officeHide: ['generation', 'id'],
  officeRevoke: ['generation'],
};
export const officeActions = Object.keys(shapes);
const key = v => typeof v === 'string' && /^[a-f0-9]{64}$/.test(v);
const name = v => typeof v === 'string' && /^[a-z0-9][a-z0-9.-]{0,59}$/i.test(v);
export function validOffice(input) {
  strict(input, ['project', 'action', 'details']);
  const { action } = input;
  if (!key(input.project) || !Object.hasOwn(shapes, action)) return false;
  const d = strict(input.details ?? {}, shapes[action]);
  if (action === 'officeStatus') return true;
  if (action === 'officePreview' || action === 'officeBind') {
    if (
      !key(d.tree) ||
      typeof d.officeProject !== 'string' ||
      !/^[a-z0-9][a-z0-9-]{0,62}$/.test(d.officeProject)
    )
      return false;
    if (
      (d.task !== undefined || d.ticket !== undefined) &&
      (!name(d.task) ||
        typeof d.ticket !== 'string' ||
        !/^GH-[1-9][0-9]{0,15}$/.test(d.ticket) ||
        !Number.isSafeInteger(Number(d.ticket.slice(3))))
    )
      return false;
    return (
      action === 'officePreview' ||
      (key(d.generation) &&
        typeof d.repository === 'string' &&
        /^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9][a-z0-9._-]{0,99}$/.test(d.repository))
    );
  }
  if (!Number.isSafeInteger(d.generation) || d.generation < 1) return false;
  if (action === 'officeHide') return key(d.id);
  return (d.tree === undefined && d.task === undefined) || (key(d.tree) && name(d.task));
}
