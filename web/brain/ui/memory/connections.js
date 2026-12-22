import { activityClientName } from './setup-clients.js';

// Opaque keys keep same-named tasks in separate worktrees distinct.
export function connections(links) {
  const trees = new Map(),
    tasks = new Map(),
    agents = new Map(),
    paths = [];
  for (const row of links) {
    const { tree, task, agent, worktree, treeTotal, agentTotal, topics, automatic, records } = row;
    const key = JSON.stringify([tree, task]);
    if (!trees.has(tree))
      trees.set(tree, {
        label: worktree,
        caption: tree.slice(0, 6),
        filter: { tree },
        count: treeTotal,
      });
    if (!agents.has(agent))
      agents.set(agent, {
        label: activityClientName(agent),
        filter: { agent },
        count: agentTotal,
      });
    if (!tasks.has(key))
      tasks.set(key, {
        label: automatic ? topics?.split(' ').slice(0, 4).join(' ') || 'Automatic chat' : task,
        caption: automatic ? 'Chat · ' + task.slice(-5) : 'Named task',
        filter: { tree, task },
        count: 0,
      });
    const node = tasks.get(key);
    node.count += records;
    paths.push([trees.get(tree), node, agents.get(agent)]);
  }
  return { columns: [trees, tasks, agents].map(group => [...group.values()]), paths };
}

export function edges(paths, selected) {
  const result = new Map();
  for (const path of paths) {
    for (let i = 0; i < 2; i++) {
      const from = path[i],
        to = path[i + 1];
      const key = JSON.stringify([from.filter, to.filter]);
      if (result.get(key)?.active) continue;
      const active = path.includes(selected);
      result.set(key, {
        from,
        to,
        active: Boolean(active),
        reverse: selected === path[2] || (i === 0 && selected === path[1]),
        delay: from === selected || to === selected ? 0 : 350,
      });
    }
  }
  return [...result.values()];
}
