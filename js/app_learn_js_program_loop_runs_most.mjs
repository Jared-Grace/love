import { equal } from "./equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_program_step_trace } from "./app_learn_js_program_step_trace.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { property_get } from "./property_get.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_program_loop_runs_most(code) {
  arguments_assert(arguments, 1);
  ("The most times any one loop of code runs while it is stepped through, read off the step trace: each loop is told apart by its line, and a run is a check of its condition that comes out true. 0 for a program with no loop.");
  ("One loop, not all loops together: a program with two loops of three runs each repeats nothing more than one loop of three does, twice.");
  let trace = app_learn_js_program_step_trace(code);
  let counts = {};
  let most = 0;
  for (let step of trace) {
    let alternate = property_get_or(step, "alternate", null);
    let condition = property_get_or(step, "condition", null);
    if (equal(alternate, "loop") && equal(condition, true)) {
      let line = property_get(step, "line");
      let count = property_get_or(counts, line, 0) + 1;
      property_set(counts, line, count);
      if (greater_than(count, most)) {
        most = count;
      }
    }
  }
  return most;
}
