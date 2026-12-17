import './style.css';
import { $, element } from './lib/dom.js';
import { button, picker } from './lib/controls.js';
import { bindDisclosures } from './ui/disclosure.js';
import { bindMotion, canMove, effect, reveal } from './model/motion.js';
import { reduced } from './model/state.js';
import { duration, ease } from './tokens/motion.js';
import { confirmAction } from './ui/confirm.js';
import { segments, pressSegment } from './ui/segments.js';

bindMotion();
bindDisclosures();
$('stagger').textContent = Math.round(duration.stagger * 1000) + ' ms between items';

// Use the browser's resolved theme values, including changes to the root font size.
const theme = getComputedStyle(document.documentElement);
const token = name => theme.getPropertyValue('--' + name).trim();
const size = name =>
  token(name).replace(
    /^[\d.]+rem$/,
    value => parseFloat(value) * parseFloat(theme.fontSize) + 'px',
  );
function sample(parent, tag, classes, text = '') {
  const item = element(tag, text);
  item.className = classes;
  parent.append(item);
  return item;
}
const respond = text => {
  $('response').textContent = text;
  reveal($('response'));
};
const views = segments('Example view');
$('example-group').append(views);
for (const name of ['Knowledge', 'Project Memory']) {
  const option = button(name, () => {
    pressSegment(views, option);
    respond(name + ' selected.');
  });
  views.append(option);
}
pressSegment(views, views.firstElementChild);
const filter = picker(
  'All domains',
  [
    ['Motion', 'Motion'],
    ['Accessibility', 'Accessibility'],
  ],
  '',
  value => respond(value || 'All domains'),
);
$('fields').append(filter);
const reset = button('Reset fields', () => {
  $('sample').value = filter.value = '';
  respond('Example fields cleared.');
});
const preview = button('Open dialog', () =>
  confirmAction(
    'Confirm preview',
    'Try the close button, click outside, or press Escape. This example only updates the guide.',
    () => respond('Preview confirmed.'),
  ),
);
preview.className = 'primary';
const disabled = button('Disabled');
disabled.disabled = true;
$('examples').append(preview, reset, disabled);

const tracks = [];
for (const [name, key] of [
  ['Dialog out', 'modalOut'],
  ['Button', 'control'],
  ['Dialog in', 'modalIn'],
  ['Selection', 'reveal'],
  ['Panel out', 'exit'],
  ['Panel in', 'enter'],
  ['Counter', 'count'],
  ['Camera', 'camera'],
  ['Flash', 'flash'],
]) {
  const row = sample($('tracks'), 'div', 'flex items-center gap-control text-caption');
  sample(row, 'span', 'w-16', name);
  const rail = sample(row, 'span', 'flex-1 rounded-full bg-line');
  const fill = sample(rail, 'span', 'block h-1 origin-left rounded-full bg-link');
  sample(row, 'span', 'font-mono text-muted', Math.round(duration[key] * 1000) + ' ms');
  fill.style.width = (100 * duration[key]) / duration.flash + '%';
  tracks.push([fill, duration[key]]);
}
function preference() {
  $('replay').disabled = reduced.matches;
  $('curve').textContent = reduced.matches
    ? 'Reduced motion is on.'
    : 'cubic-bezier(' + ease.join(', ') + ')';
}
preference();
reduced.addEventListener('change', preference);
$('replay').onclick = () => {
  if (canMove())
    for (const [fill, seconds] of tracks)
      effect(fill, { transform: ['scaleX(0)', 'scaleX(1)'] }, { duration: seconds });
};

for (const name of [
  'canvas',
  'well',
  'panel',
  'surface',
  'line',
  'edge',
  'ink',
  'muted',
  'link',
  'focus',
  'button',
  'button-text',
  'hover',
  'selected',
  'selected-text',
  'accent',
  'on-accent',
  'positive',
  'positive-text',
  'positive-edge',
  'pending',
  'warning',
]) {
  const cell = sample($('swatches'), 'div', 'grid gap-1 text-control');
  const color = token('color-' + name);
  sample(
    cell,
    'span',
    'mb-1 block h-12 rounded-control border border-solid border-line',
  ).style.backgroundColor = color;
  sample(cell, 'span', '', name);
  sample(cell, 'code', 'text-caption text-muted', color);
}
for (const name of ['title', 'heading', 'body', 'control', 'caption', 'micro']) {
  const row = sample($('types'), 'div', 'flex items-baseline justify-between gap-row');
  const label = sample(
    row,
    'span',
    name === 'micro' ? 'font-mono uppercase tracking-label' : 'capitalize',
    name,
  );
  label.style.fontSize = token('text-' + name);
  sample(row, 'code', 'text-caption text-muted', size('text-' + name));
}
for (const name of ['tight', 'row', 'control', 'inset', 'section', 'target']) {
  const row = sample($('space'), 'div', 'flex items-center gap-row text-control');
  sample(row, 'span', 'w-20', name);
  sample(row, 'span', 'h-3 rounded-sm bg-accent').style.width = token('spacing-' + name);
  sample(row, 'code', 'ml-auto text-caption text-muted', size('spacing-' + name));
}
for (const name of ['control', 'group', 'panel']) {
  const item = sample(
    $('radii'),
    'div',
    'flex-1 bg-selected py-control text-center text-caption',
    name,
  );
  item.style.borderRadius = token('radius-' + name);
  sample(item, 'code', 'mt-1 block text-muted', size('radius-' + name));
}
