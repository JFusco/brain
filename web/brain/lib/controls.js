import { element } from './dom.js';

export function button(label, click) {
  const b = element('button', label);
  b.type = 'button';
  if (click) b.onclick = click;
  return b;
}

export function picker(label, items, value, change) {
  const select = element('select', '');
  select.setAttribute('aria-label', label);
  select.add(new Option(label, ''));
  for (const [key, name] of items) select.add(new Option(name, key));
  select.value = value || '';
  select.onchange = () => change(select.value);
  return select;
}
