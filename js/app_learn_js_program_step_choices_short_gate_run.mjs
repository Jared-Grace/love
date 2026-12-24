import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_program_step_choices_short } from "./app_learn_js_program_step_choices_short.mjs";
import { property_get } from "./property_get.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_empty_is_assert_walked_generic } from "./list_empty_is_assert_walked_generic.mjs";
export function app_learn_js_program_step_choices_short_gate_run() {
  arguments_assert(arguments, 0);
  ("QA gate: every value a learner is asked for alone while stepping through a program is offered at least two wrong choices, all of its own kind. Throws so the dispatcher seam exits nonzero.");
  ("IT RATCHETS AGAINST NOTHING. Measured 2026-12-24 over every lesson, after the wrong choices were made the right value's kind and filled up with values wrong in one place. 5269 questions looked at, about twenty seconds. Carried the same day over to the parts of expressions solved on a line of their own: 3754 short questions in 171 lessons were found and filled, and it then looked at 92871 questions in 52 seconds.");
  let r = app_learn_js_program_step_choices_short();
  let walked = property_get(r, "walked");
  let found = property_get(r, "found");
  let hint = text_combine_multiple([
    "these questions are offered too few wrong choices, or one of another kind - teach ",
    fn_name("app_learn_js_decoys_one_place"),
    " a wrong value for this kind, or find what hands ",
    fn_name("app_learn_js_program_step_evaluate_decoys"),
    " the stray one",
  ]);
  let result = list_empty_is_assert_walked_generic(walked, found, hint);
  return result;
}
