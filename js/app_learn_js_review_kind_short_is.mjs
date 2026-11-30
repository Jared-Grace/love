import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_review_kind_step_is } from "./app_learn_js_review_kind_step_is.mjs";
import { app_learn_js_review_kind_on_answer_is } from "./app_learn_js_review_kind_on_answer_is.mjs";
import { app_learn_js_lesson_quiz_lines_order } from "./app_learn_js_lesson_quiz_lines_order.mjs";
import { app_learn_js_lesson_quiz_token_select } from "./app_learn_js_lesson_quiz_token_select.mjs";
import { app_learn_js_lesson_quiz_tokens_tap_guided } from "./app_learn_js_lesson_quiz_tokens_tap_guided.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { equal } from "./equal.mjs";
import { list_size } from "./list_size.mjs";
export function app_learn_js_review_kind_short_is(kind) {
  arguments_assert(arguments, 1);
  ("whether a lesson's quiz kind is short enough for a review: not stepping through, not putting lines in order, and building from pieces only when what is built is one line. 2026-11-30, at the human's asking: once a review asked a few questions of each lesson, the long kinds were what made it long - review 450 took a walk over 4000 presses. Building the missing line is kept, being one line built from pieces; picking what a program writes out, and picking the program that writes something out, are kept, being one tap each");
  ("Not picked: leaving out picking the program from what it writes out, which is the one kind that asks the learner to read whole programs and tell them apart, and is not slow");
  let step = app_learn_js_review_kind_step_is(kind);
  if (step) {
    return false;
  }
  let lines_order = app_learn_js_review_kind_on_answer_is(
    kind,
    app_learn_js_lesson_quiz_lines_order,
  );
  if (lines_order) {
    return false;
  }
  let tokens = app_learn_js_review_kind_on_answer_is(
    kind,
    app_learn_js_lesson_quiz_token_select,
  );
  let tokens_guided = app_learn_js_review_kind_on_answer_is(
    kind,
    app_learn_js_lesson_quiz_tokens_tap_guided,
  );
  let built = tokens || tokens_guided;
  if (built) {
    ("what is built is the part of the question its answer_property names - the code, when built backwards from what it writes out");
    let info = property_get(kind, "info");
    let answer_property = property_get_or(info, "answer_property", "answer");
    let value = property_get(kind, answer_property);
    let text = String(value);
    let lines = text_split_newline(text);
    let left = list_size(lines);
    let one = equal(left, 1);
    return one;
  }
  return true;
}
