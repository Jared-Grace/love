import { arguments_assert } from "./arguments_assert.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { equal } from "./equal.mjs";
import { app_learn_js_program_step_correction } from "./app_learn_js_program_step_correction.mjs";
import { not } from "./not.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_program_trace } from "./app_learn_js_program_trace.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { list_size } from "./list_size.mjs";
import { less_than } from "./less_than.mjs";
import { list_get } from "./list_get.mjs";
import { property_get } from "./property_get.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { app_learn_js_program_step_entry_line_holds } from "./app_learn_js_program_step_entry_line_holds.mjs";
import { app_learn_js_program_step_line_press_words } from "./app_learn_js_program_step_line_press_words.mjs";
import { null_is } from "./null_is.mjs";
import { app_learn_js_lessons_exercises_each } from "./app_learn_js_lessons_exercises_each.mjs";
export function app_learn_js_program_step_presses_unexplained() {
  arguments_assert(arguments, 0);
  ("Every wrong press a step-by-step quiz can be given that says no reason: the lesson, the program, the line due and the line pressed. Hands back how many presses were looked at beside them, since nothing found is also what this says on the day it stops reaching any.");
  ("2026-10-23, the human's goal: each wrong choice has a helpful reminder. The step quiz asks which line runs next, again and again, so a wrong press is any line but the one due, at every step of every program, and each is asked the same function the screen asks");
  let rounds = 5;
  let walked = 0;
  let seen = [];
  let found = [];
  function on_exercise(exercise_visit) {
    let info = property_path_get_2(exercise_visit, "exercise", "info");
    let correction = property_get_or(info, "correction", null);
    let b = equal(correction, app_learn_js_program_step_correction);
    if (not(b)) {
      return;
    }
    let code = property_path_get_2(exercise_visit, "qa", "question");
    if (list_includes(seen, code)) {
      return;
    }
    list_add(seen, code);
    let lines = text_split_newline(code);
    let trace = app_learn_js_program_trace(code);
    ("the last step looked at is the one after the program has finished, where no line is due and every press is wrong");
    for (let index = 0; less_than_equal(index, list_size(trace)); index++) {
      let due = -1;
      let entry_due = null;
      let b2 = list_size(trace);
      if (less_than(index, b2)) {
        let object = list_get(trace, index);
        ("2026-12-02, for the return lessons: a line going on after its call returned is not pressed");
        if (property_get_or(object, "resumed", false)) {
          continue;
        }
        due = property_get(object, "line");
        entry_due = object;
      }
      for (let i = 0; less_than(i, list_size(lines)); i++) {
        ("2026-12-08: every line of a statement written over several lines is a right press, so none of them needs a reason");
        let right =
          null_not_is(entry_due) &&
          app_learn_js_program_step_entry_line_holds(entry_due, i);
        if (right) {
          continue;
        }
        walked++;
        let press = app_learn_js_program_step_line_press_words(
          lines,
          trace,
          index,
          i,
        );
        if (null_is(press)) {
          list_add(found, {
            lesson: property_get(exercise_visit, "lesson"),
            code,
            due,
            pressed: i,
          });
        }
      }
    }
  }
  app_learn_js_lessons_exercises_each(rounds, on_exercise);
  let r = {
    walked,
    found,
  };
  return r;
}
