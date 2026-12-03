import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_program_trace } from "./app_learn_js_program_trace.mjs";
import { app_learn_js_program_step_calls_solve_whole } from "./app_learn_js_program_step_calls_solve_whole.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_program_step_actions_solve_whole } from "./app_learn_js_program_step_actions_solve_whole.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { less_than } from "./less_than.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_unique } from "./list_unique.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { list_difference } from "./list_difference.mjs";
import { property_exists } from "./property_exists.mjs";
import { not } from "./not.mjs";
import { list_includes } from "./list_includes.mjs";
import { property_get_or_null } from "./property_get_or_null.mjs";
import { equal } from "./equal.mjs";
import { list_index_of_last } from "./list_index_of_last.mjs";
import { list_skip } from "./list_skip.mjs";
import { list_add } from "./list_add.mjs";
import { object_copy_property_set } from "./object_copy_property_set.mjs";
export function app_learn_js_program_step_trace(code) {
  arguments_assert(arguments, 1);
  ("the steps a learner takes running the program code a line at a time: each line run, in order, with what it does, an expression solved whole being one step, and a line run again first put back the way it is written");
  ("2026-10-28, at the human's asking, for the while lessons: a line keeps what was solved into it while the program runs, so a while line run a second time still reads while (true) {, and the first thing chosen there is to reset the line - its condition written again with its names - before it is solved again. Every line run again that had something solved or written the long way into it is reset the same way, the lines inside the { } as well as the while line, since each of them would otherwise be solved from values that are no longer true. Not picked: resetting only the while line, which leaves total += 1 standing where the second run must read total += n; and putting a line back by itself once it is complete, taken back 2026-10-14 for the if lessons because the value turned back into the name before the learner had used it");
  ("The steps the step-through asks for and the steps Show me the answer lists are both read from this, so the two cannot come to disagree");
  ("2026-10-29, at the human's asking: a while line run again resets its whole block - itself and every line inside its { } that ran since it last ran and had something solved into it - in one step, so the learner need not remember to reset n += 2 inside the block on its own. The lines it puts back leave the changed list, so none of them is asked to reset again by itself. Any other line run again still resets only itself. Not picked: resetting every line run since for any line run again, which for a function called twice would put back lines between the two calls that never run again");
  let traced_plain = app_learn_js_program_trace(code);
  let traced = app_learn_js_program_step_calls_solve_whole(code, traced_plain);
  let changed = [];
  let ran = [];
  let trace = [];
  for (let traced_entry of traced) {
    let traced_actions = property_get(traced_entry, "actions");
    let grouped = app_learn_js_program_step_actions_solve_whole(
      code,
      traced_actions,
    );
    let line = property_get(traced_entry, "line");
    let actions = grouped;
    ("2026-11-26, at the human's asking: a function called again puts back its whole body in one step, on the function's own line, as a while run again puts back its block - every line between the function's line and its } that had something solved into it");
    let enter_end = property_get_or(traced_entry, "end_line", null);
    if (null_not_is(enter_end)) {
      function body_changed_is(changed_line) {
        let inside =
          less_than(line, changed_line) && less_than(changed_line, enter_end);
        return inside;
      }
      let list = list_filter(changed, body_changed_is);
      let body_lines = list_unique(list);
      if (list_empty_not_is(body_lines)) {
        changed = list_difference(changed, body_lines);
        actions = [
          {
            kind: "reset",
            lines: body_lines,
          },
          ...grouped,
        ];
      }
    }
    ("2026-11-04: the code after a for's second ; shares the for's line, and runs while what the condition came to still stands there, so it does not put the line back; only the for's condition does, as it comes round, and it looks back to when it last ran");
    let update_is =
      property_exists(traced_entry, "piece") &&
      not(property_exists(traced_entry, "alternate"));
    ("2026-12-02, for the return lessons: a line going on after a call in it returned is the same run of the line, so it is not put back and not counted as run again; the line the call stands in is changed by the value returned into it");
    let resumed = property_get_or(traced_entry, "resumed", false);
    if (list_includes(changed, line) && not(update_is) && not(resumed)) {
      let lines = [line];
      let alternate = property_get_or_null(traced_entry, "alternate");
      if (equal(alternate, "loop")) {
        let index_previous = list_index_of_last(ran, line);
        let since = list_skip(ran, index_previous + 1);
        function changed_is(since_line) {
          let includes = list_includes(changed, since_line);
          return includes;
        }
        let since_changed = list_filter(since, changed_is);
        lines = list_unique([line, ...since_changed]);
      }
      changed = list_difference(changed, lines);
      actions = [
        {
          kind: "reset",
          lines,
        },
        ...grouped,
      ];
    }
    if (not(update_is) && not(resumed)) {
      list_add(ran, line);
    }
    ("2026-11-12: what a for's start solves, as a.length - 1 in let i = a.length - 1, does not count as changing the line. The start never runs again and is not kept as a run of the line, so a line it changed sent the condition coming round looking back for a run that was never kept, and the step-by-step guide stopped with an error. Starts that solve nothing, as let i = 0, were never touched by this. The line is still put back whole when the condition comes round after it has solved something itself.");
    let for_start_is =
      update_is &&
      property_get(property_get(traced_entry, "piece"), "for_start");
    ("2026-11-14, at the human's asking: a call solved into its line, as x.pop() in e.push(x.pop()), changes the line too, so a while run again puts it back with the rest of its block");
    for (let action of grouped) {
      let kind = property_get(action, "kind");
      if (equal(kind, "return")) {
        let item = property_get(action, "call_line");
        list_add(changed, item);
      }
      if (
        (equal(kind, "evaluate") ||
          equal(kind, "expand") ||
          property_get_or(action, "into", false)) &&
        not(for_start_is)
      ) {
        list_add(changed, line);
      }
    }
    let entry = object_copy_property_set(traced_entry, "actions", actions);
    list_add(trace, entry);
  }
  return trace;
}
