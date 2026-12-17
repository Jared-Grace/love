import { arguments_assert } from "./arguments_assert.mjs";
import { property_or_null } from "./property_or_null.mjs";
import { equal } from "./equal.mjs";
import { property_get } from "./property_get.mjs";
import { g_arc_answer_passage } from "./g_arc_answer_passage.mjs";
import { g_passage_reference } from "./g_passage_reference.mjs";
import { g_arc_turn_scripture_named } from "./g_arc_turn_scripture_named.mjs";
import { and } from "./and.mjs";
import { not } from "./not.mjs";
export function g_arc_wrong_card(picked, number, turn, passages) {
  "The hand-picked wrong passage of one turn as the review page shows it - its citation, its words, and whether the turn has changed since it was picked - or null when none has been picked yet.";
  "A PICK IS STALE WHEN THE TURN IT WAS MADE FOR HAS CHANGED. What the person said, or the passage that answers them, may since have moved onto the very point the wrong passage makes; the pick is still shown, so the reviewer sees what to look at again, rather than quietly dropped.";
  arguments_assert(arguments, 4);
  let key = String(number);
  let one = property_or_null(picked, key);
  let none = equal(one, null);
  if (none) {
    return null;
  }
  let reference_written = property_get(one, "reference");
  let passage = g_arc_answer_passage(passages, reference_written);
  let reference = g_passage_reference(passage);
  let scripture = property_get(passage, "scripture");
  let answered = g_arc_turn_scripture_named(turn, passages);
  let answer_now = property_get(answered, "reference");
  let answer_then = property_get(one, "answer");
  let before_now = property_get(turn, "before");
  let before_then = property_get(one, "before");
  let answer_same = equal(answer_now, answer_then);
  let before_same = equal(before_now, before_then);
  let fresh = and(answer_same, before_same);
  let stale = not(fresh);
  let r = {
    reference,
    scripture,
    stale,
  };
  return r;
}
