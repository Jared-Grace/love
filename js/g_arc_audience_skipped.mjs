import { equal } from "./equal.mjs";
import { list_copy } from "./list_copy.mjs";
import { list_add } from "./list_add.mjs";
import { list_size } from "./list_size.mjs";
import { less_than } from "./less_than.mjs";
import { list_includes } from "./list_includes.mjs";
import { g_profile_leader_valid_is } from "./g_profile_leader_valid_is.mjs";
import { not } from "./not.mjs";
export function g_arc_audience_skipped(cast, taken, audience) {
  "Which numbers of a dealt cast may not be picked next for a chapter written to this audience: every one already taken, and every one the chapter cannot hold.";
  "$plain audience";
  "A LEADER CHAPTER HOLDS WHO COULD LEAD, read by the same sieve the plant's elder is dealt through, so one answer to who may be an elder serves both.";
  let skipped = list_copy(taken);
  let leaders = equal(audience, "leaders");
  if (not(leaders)) {
    return skipped;
  }
  let count = list_size(cast);
  for (let index = 0; less_than(index, count); index++) {
    if (list_includes(skipped, index)) {
      continue;
    }
    let profile = cast[index];
    let fits = g_profile_leader_valid_is(profile);
    if (not(fits)) {
      list_add(skipped, index);
    }
  }
  return skipped;
}
