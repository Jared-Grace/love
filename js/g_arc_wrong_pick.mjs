import { arguments_assert } from "./arguments_assert.mjs";
import { list_find_property } from "./list_find_property.mjs";
import { property_get } from "./property_get.mjs";
import { g_arc_answer_passage } from "./g_arc_answer_passage.mjs";
import { g_passage_reference } from "./g_passage_reference.mjs";
import { assert_json } from "./assert_json.mjs";
import { list_find_property_or_null } from "./list_find_property_or_null.mjs";
import { abs } from "./abs.mjs";
import { not_equal } from "./not_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
export function g_arc_wrong_pick(passages, numbered, number, reference) {
  "One hand-picked wrong passage for one numbered turn, checked against every rule a program can check and handed back in the shape it is kept in: the wrong citation, the right one, and what the turn said when the pick was made.";
  "THE RULES CHECKED HERE ARE THE ONES THAT NEED NO JUDGMENT. The passage must be one the chapter offers; it must not be the turn's own answer; it must not be the answer the turn before was given, which the player has just seen marked right; and none of its verses may sit next to or among the answer's verses, where the two would often say one thing. Whether its POINT is clearly different from what the person said is the one rule left to the person picking, because only reading decides that.";
  "A REFUSAL NAMES THE TURN AND THE RULE, so a batch that throws says which pick to redo rather than only that one was wrong.";
  arguments_assert(arguments, 4);
  let entry = list_find_property(numbered, "number", number);
  let turn = property_get(entry, "turn");
  let before = property_get(turn, "before");
  let reference_written = property_get(turn, "reference");
  let answer_passage = g_arc_answer_passage(passages, reference_written);
  let answer = g_passage_reference(answer_passage);
  let wrong_passage = g_arc_answer_passage(passages, reference);
  let wrong = g_passage_reference(wrong_passage);
  let different = not_equal(wrong, answer);
  assert_json(different, {
    number,
    reference,
    hint: "the wrong passage is the one the turn is answered by, so the player would be shown the right answer twice",
  });
  let property_value = subtract(number, 1);
  let previous = list_find_property_or_null(numbered, "number", property_value);
  if (not_equal(previous, null)) {
    let previous_turn = property_get(previous, "turn");
    let reference_written2 = property_get(previous_turn, "reference");
    let previous_passage = g_arc_answer_passage(passages, reference_written2);
    let previous_answer = g_passage_reference(previous_passage);
    let fresh = not_equal(wrong, previous_answer);
    assert_json(fresh, {
      number,
      reference,
      hint: "the wrong passage is the answer the turn before was given, which the player has just seen marked right",
    });
  }
  let answer_verses = property_get(answer_passage, "verse_numbers");
  let wrong_verses = property_get(wrong_passage, "verse_numbers");
  let apart = true;
  for (let a of answer_verses) {
    for (let w of wrong_verses) {
      let left = Number(a);
      let right = Number(w);
      let n = subtract(left, right);
      let distance = abs(n);
      if (less_than_equal(distance, 1)) {
        apart = false;
      }
    }
  }
  assert_json(apart, {
    number,
    reference,
    answer,
    hint: "the wrong passage sits next to or among the answer's verses, where the two often make one point",
  });
  let picked = {
    reference: wrong,
    answer,
    before,
  };
  return picked;
}
