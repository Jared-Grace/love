import { g_profiles_shares_distance } from "./g_profiles_shares_distance.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { list_pop } from "./list_pop.mjs";
import { list_size } from "./list_size.mjs";
import { less_than } from "./less_than.mjs";
import { null_is } from "./null_is.mjs";
export function g_profiles_balance_next_skip(cast, taken, skipped) {
  "Out of a dealt cast, which number to take next so that what has been taken lands as near the target spread as one more person can put it, never choosing a number in skipped - or nothing at all when every number is skipped.";
  "TAKEN AND SKIPPED ARE TWO QUESTIONS. Taken is who is already written, and they are what the spread is measured over. Skipped is who may not be chosen: everybody taken, plus anybody a chapter cannot hold - a woman in a chapter written to elders. Folding the second into the first would count people who were never written into the spread they are measured against.";
  let so_far = [];
  for (let index of taken) {
    let profile = cast[index];
    list_add(so_far, profile);
  }
  let count = list_size(cast);
  let best = null;
  let best_distance = 0;
  for (let index = 0; less_than(index, count); index++) {
    let done = list_includes(skipped, index);
    if (done) {
      continue;
    }
    let profile = cast[index];
    list_add(so_far, profile);
    let distance = g_profiles_shares_distance(so_far);
    list_pop(so_far);
    let first = null_is(best);
    let closer = less_than(distance, best_distance);
    if (first || closer) {
      best = index;
      best_distance = distance;
    }
  }
  return best;
}
