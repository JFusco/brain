// Each mounted graph owns its evidence subscriptions. A late response must
// encounter the same tombstone as a review that was already on screen.
export function reviewSupport(forgotten) {
  const reviews = new Set();
  const retired = ids => ids.some(id => forgotten.has(id));
  function prune() {
    for (const review of reviews) if (!review.live()) reviews.delete(review);
  }
  function subscribe(ids, live, close) {
    if (retired(ids)) return false;
    if (ids.length) reviews.add({ ids, live, close });
    return true;
  }
  return {
    register(ids, live, close) {
      prune();
      return subscribe(ids, live, close);
    },
    history(live) {
      prune();
      return (id, remove) => subscribe([id], live, remove);
    },
    retire(id) {
      forgotten.add(id);
      for (const review of reviews) {
        const live = review.live();
        if (live && !retired(review.ids)) continue;
        reviews.delete(review);
        if (live) review.close();
      }
    },
  };
}
