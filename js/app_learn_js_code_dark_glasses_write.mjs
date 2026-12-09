import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_learn_js_code_dark_lines_comments } from "./app_learn_js_code_dark_lines_comments.mjs";
import { app_learn_js_program_text_calls_hidden } from "./app_learn_js_program_text_calls_hidden.mjs";
import { app_learn_js_note_runs } from "./app_learn_js_note_runs.mjs";
import { text_size } from "./text_size.mjs";
import { property_get } from "./property_get.mjs";
import { less_than } from "./less_than.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { text_slice } from "./text_slice.mjs";
import { app_learn_js_code_dark_run_add } from "./app_learn_js_code_dark_run_add.mjs";
import { app_learn_js_program_function_hidden_glass_call } from "./app_learn_js_program_function_hidden_glass_call.mjs";
export function app_learn_js_code_dark_glasses_write(
  component,
  code,
  lines,
  functions_hidden,
) {
  arguments_assert(arguments, 4);
  ("code written into a code chip, its notes drawn as ",
    fn_name("app_learn_js_code_dark_lines_comments"),
    " draws them, with a magnifying glass right before each call in it of a function taught before; lines are the program's lines, which a glass opens the function's own lines from, and functions_hidden is as ",
    fn_name("app_learn_js_program_functions_hidden"),
    " gives it");
  ("the code is painted whole, since how a note is coloured is read from the whole code; the calls of functions from before are found in the whole code too, and each run is cut where one starts, so its glass goes in right before it, as the step-through draws it");
  app_learn_js_code_dark_lines_comments(component, "");
  let calls = app_learn_js_program_text_calls_hidden(code, functions_hidden);
  let run_from = 0;
  for (let run of app_learn_js_note_runs(code)) {
    let run_text = run[0];
    let run_to = run_from + text_size(run_text);
    let written = run_from;
    for (let call of calls) {
      let from = property_get(call, "from");
      if (less_than(from, run_from) || greater_than_equal(from, run_to)) {
        continue;
      }
      let text = text_slice(code, written, from);
      app_learn_js_code_dark_run_add(component, text, run[1], run[2]);
      let hidden_function = property_get(call, "hidden_function");
      function name_write(pair, name) {
        app_learn_js_code_dark_run_add(pair, name, run[1], run[2]);
      }
      let size = app_learn_js_program_function_hidden_glass_call(
        component,
        lines,
        hidden_function,
        functions_hidden,
        name_write,
      );
      written = from + size;
    }
    let text2 = text_slice(code, written, run_to);
    app_learn_js_code_dark_run_add(component, text2, run[1], run[2]);
    run_from = run_to;
  }
}
