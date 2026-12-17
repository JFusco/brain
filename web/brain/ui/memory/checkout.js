import { element } from '../../lib/dom.js';

export function checkout(root, project) {
  const item = element('div', '');
  item.className = 'pm-checkout-id';
  const path = element('div', '');
  path.append(
    element('strong', root.split('/').filter(Boolean).at(-1) || root),
    element('code', root),
  );
  const details = element('details', '');
  details.append(element('summary', 'Repository ID'), element('code', project));
  item.append(path, details);
  return item;
}
