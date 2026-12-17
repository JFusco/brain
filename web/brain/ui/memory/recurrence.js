import { confirmAction } from '../confirm.js';
import { element } from '../../lib/dom.js';
import { checkResult } from './check-result.js';

export function recurrence(
  panel,
  controls,
  { id, api, active, fail, action, mutate, support, result },
) {
  controls.append(
    action('Review recurrence', async () => {
      try {
        const r = await api('lesson_review', { id });
        if (!active()) return;
        const box = element('section', '');
        let open = true;
        const current = () => open && active();
        if (
          support &&
          !support.register(
            r.support.map(x => x.id),
            current,
            () => {
              open = false;
              box.remove();
            },
          )
        )
          return;
        if (r.check || r.reviewResult) {
          const latest = checkResult(r);
          result.replaceWith(latest);
          result = latest;
        }
        box.append(
          element('h3', 'Recurring failure'),
          element('p', r.support.length + ' independent incidents'),
          ...r.support.map(x => element('small', x.id + ' · version ' + x.version)),
          element('p', r.solution || 'Resolution awaiting verification'),
        );
        box.append(element('small', 'Evidence revision ' + r.evidence.revision));
        for (const file of r.evidence.files)
          box.append(element('small', file.path + ' · ' + file.blob));
        for (const [label, operation] of [
          ['Verify resolution', 'verified'],
          ['Dismiss', 'dismissed'],
          ['Retire', 'retired'],
        ]) {
          if (operation !== 'verified' || r.canVerify)
            box.append(
              action(label, () => {
                if (!current()) return;
                return confirmAction(label, label + ' for the displayed evidence?', () => {
                  if (current()) mutate('lesson_decide', { version: r.version, operation });
                });
              }),
            );
        }
        panel.append(box);
      } catch (error) {
        if (active() || ['403', '503'].includes(error.message)) fail(error);
      }
    }),
  );
}
