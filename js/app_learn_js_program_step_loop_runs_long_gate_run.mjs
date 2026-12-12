import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_program_step_loop_runs_long } from "./app_learn_js_program_step_loop_runs_long.mjs";
import { property_get } from "./property_get.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_empty_is_assert_walked_generic } from "./list_empty_is_assert_walked_generic.mjs";
export function app_learn_js_program_step_loop_runs_long_gate_run() {
  arguments_assert(arguments, 0);
  ("QA gate: no loop runs more than five times in a program a learner steps through. Throws so the dispatcher seam exits nonzero.");
  ("IT RATCHETS AGAINST NOTHING. Measured 2026-12-12 over three rounds of every lesson: 4542 different programs stepped through, none with a loop running more than five times, after three lessons were given short inputs that day. About a minute.");
  let r = app_learn_js_program_step_loop_runs_long();
  let walked = property_get(r, "walked");
  let found = property_get(r, "found");
  let hint = text_combine_multiple([
    "these programs are stepped through with a loop running more than five times - give the lesson a short input beside its long ones, which the step-by-step quiz draws by ",
    fn_name("app_learn_js_items_loop_runs_short"),
  ]);
  let result = list_empty_is_assert_walked_generic(walked, found, hint);
  return result;
}
