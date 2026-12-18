import { less_than } from "./less_than.mjs";
import { greater_than } from "./greater_than.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
import { g_profile_audience_is } from "./g_profile_audience_is.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_size } from "./list_size.mjs";
import { list_add } from "./list_add.mjs";
import { property_get } from "./property_get.mjs";
export function g_arc_passages_speaker_skipped(cast, taken, missing) {
  "Which numbers of a dealt cast may not be picked next while these passages have no speaker: everybody except the untaken people the most of them speak to - or nothing at all when they speak to nobody left.";
  "THE MOST PASSAGES AT ONCE, because one person can be several of them: an older widow is spoken to as a woman, a widow and an older widow, and picking her covers what three people would otherwise be written for.";
  "NOTHING IS A DIFFERENT ANSWER FROM EVERYBODY SKIPPED. Everybody skipped would say the chapter is finished; nothing says these passages cannot steer the choice and something else has to.";
  let count = list_size(cast);
  let scores = [];
  let best = 0;
  for (let index = 0; less_than(index, count); index++) {
    let score = 0;
    let used = list_includes(taken, index);
    if (not(used)) {
      let profile = cast[index];
      for (let entry of missing) {
        let audience = property_get(entry, "audience");
        let fits = g_profile_audience_is(profile, audience);
        if (fits) {
          score = score + 1;
        }
      }
    }
    if (greater_than(score, best)) {
      best = score;
    }
    list_add(scores, score);
  }
  if (equal(best, 0)) {
    return null;
  }
  let skipped = [];
  for (let index = 0; less_than(index, count); index++) {
    if (not_equal(scores[index], best)) {
      list_add(skipped, index);
    }
  }
  return skipped;
}
