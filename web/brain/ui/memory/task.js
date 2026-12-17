import { picker } from '../../lib/controls.js';

export function taskSelection(tasks, state, change) {
  const chosen = tasks.find(
    t => t.tree === state.tree && t.task === state.task && t.root === state.root,
  );
  const taskPicker = picker(
    'Choose worktree and task',
    tasks.map((t, i) => [
      String(i),
      t.task + ' · ' + t.root.split('/').at(-1) + ' · ' + t.tree.slice(0, 6),
    ]),
    chosen ? String(tasks.indexOf(chosen)) : '',
    value => {
      const next = tasks[value];
      change({ tree: next?.tree || '', task: next?.task || '', root: next?.root || '' });
    },
  );
  return { chosen, taskPicker };
}
