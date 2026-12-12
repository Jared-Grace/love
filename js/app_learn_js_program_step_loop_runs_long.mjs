import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { greater_than } from "./greater_than.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_learn_js_program_step_correction } from "./app_learn_js_program_step_correction.mjs";
import { list_any } from "./list_any.mjs";
import { app_learn_js_lessons_fns } from "./app_learn_js_lessons_fns.mjs";
import { app_learn_js_items_loop_runs_short } from "./app_learn_js_items_loop_runs_short.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { app_learn_js_program_loop_runs_most } from "./app_learn_js_program_loop_runs_most.mjs";
export function app_learn_js_program_step_loop_runs_long() {
  arguments_assert(arguments, 0);
  ("Every program a learner can be given to step through in which one loop runs more than five times: the lesson, the program and how many runs. Hands back how many programs were looked at beside them, since nothing found is also what this says on the day it stops reaching any.");
  ("2026-12-12, the human's rule: goal is to save time and not teach repetition, so a string a loop walks while it is stepped through is 3 to 5 characters at most; the other quizzes may keep long inputs, because there the computer does the repeating. The programs looked at are the ones the step-by-step quiz and the guided example draw, which are a lesson's set cut by ",
    fn_name("app_learn_js_items_loop_runs_short"),
    ", so a long input the set also holds is never counted against it.");
  ("Counted as runs of one loop, read off the step trace, rather than as the length of a written string: a string costs presses only when a loop walks it, a loop over a list of words costs the same per word, and a loop that stops early costs only the runs it makes. Not picked: the length of every string written in the program, which counts a saying split into four words as seventeen, and misses a string handed in from elsewhere.");
  let most_allowed = 5;
  let rounds = 3;
  let walked = 0;
  let seen = [];
  let found = [];
  function stepped_is(qa) {
    let exercises = property_get(qa, "exercises");
    function stepping(exercise) {
      let info = property_get_or(exercise, "info", null);
      let correction = property_get_or(info, "correction", null);
      let r = equal(correction, app_learn_js_program_step_correction);
      return r;
    }
    let r2 = list_any(exercises, stepping);
    return r2;
  }
  let fns = app_learn_js_lessons_fns();
  for (let fn of fns) {
    let lesson = fn();
    let batch_get = property_get(lesson, "batch");
    for (let round_index = 0; less_than(round_index, rounds); round_index++) {
      let batch = batch_get();
      let b = list_any(batch, stepped_is);
      if (not(b)) {
        continue;
      }
      let kept = app_learn_js_items_loop_runs_short(batch);
      for (let qa2 of kept) {
        let code = property_get(qa2, "question");
        if (list_includes(seen, code)) {
          continue;
        }
        list_add(seen, code);
        walked++;
        let runs = app_learn_js_program_loop_runs_most(code);
        if (greater_than(runs, most_allowed)) {
          list_add(found, {
            lesson: fn.name,
            code,
            runs,
          });
        }
      }
    }
  }
  let r3 = {
    walked,
    found,
  };
  return r3;
}
