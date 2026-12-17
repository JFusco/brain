// The highlight lives inside the selected control. It follows real button
// sizes (including wrapping) without a layout observer or a fixed tab count.
export function highlight(group, previous) {
  const selected = group?.querySelector('[aria-selected="true"], [aria-pressed="true"]');
  if (!selected?.animate) return;
  const marker = group.querySelector('.pm-glide') ?? document.createElement('span');
  if (selected.contains(marker)) return;
  const from = (marker.parentElement ? marker : previous)?.getBoundingClientRect();
  marker.getAnimations().forEach(animation => animation.cancel());
  marker.className = 'pm-glide';
  marker.setAttribute('aria-hidden', 'true');
  selected.append(marker);
  if (!from?.width || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const to = marker.getBoundingClientRect();
  if (!to.width || !to.height) return;
  const translate = `translate(${from.x - to.x}px, ${from.y - to.y}px)`;
  const scale = `scale(${from.width / to.width}, ${from.height / to.height})`;
  marker.animate([{ transform: translate + ' ' + scale }, { transform: 'none' }], {
    duration: 230,
    easing: 'cubic-bezier(0.2, 0.85, 0.22, 1)',
  });
}
