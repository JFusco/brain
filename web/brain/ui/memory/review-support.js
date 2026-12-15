// Each mounted graph owns its evidence subscriptions. A late response must
// encounter the same tombstone as a review that was already on screen.
export function reviewSupport(forgotten) {
  const reviews = new Set();
  return {
    register(ids, live, close) {
      for (const review of reviews) if (!review.live()) reviews.delete(review);
      if (ids.some(id => forgotten.has(id))) return false;
      if (ids.length) reviews.add({ ids, live, close });
      return true;
    },
    forget(id) {
      for (const review of reviews) {
        if (review.live() && !review.ids.includes(id)) continue;
        reviews.delete(review);
        if (review.live()) review.close();
      }
    },
  };
}
