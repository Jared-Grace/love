import { arguments_assert } from "./arguments_assert.mjs";
import { list_join } from "./list_join.mjs";
import { property_get } from "./property_get.mjs";
import { less_than } from "./less_than.mjs";
export function g_passage_pair_score(
  pairs,
  references,
  reference_a,
  reference_b,
) {
  "How far apart two of a chapter's passages were judged to be, whichever order they are asked in.";
  "A PAIR NOBODY JUDGED STOPS THE READING. A missing score read as anything at all would let an unjudged pair be shown as a wrong answer, and an unjudged pair is exactly the one that might answer too.";
  arguments_assert(arguments, 4);
  let index_a = references.indexOf(reference_a);
  let index_b = references.indexOf(reference_b);
  let first = reference_a;
  let second = reference_b;
  if (less_than(index_b, index_a)) {
    first = reference_b;
    second = reference_a;
  }
  let key = list_join([first, second], "|");
  let score = property_get(pairs, key);
  return score;
}
