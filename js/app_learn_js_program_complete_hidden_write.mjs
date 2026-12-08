import { arguments_assert } from "./arguments_assert.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_program_functions_hidden } from "./app_learn_js_program_functions_hidden.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { list_flat } from "./list_flat.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { list_indexes } from "./list_indexes.mjs";
import { list_filter } from "./list_filter.mjs";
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
import { list_get } from "./list_get.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_code_lines_writes_out_on } from "./app_learn_js_code_lines_writes_out_on.mjs";
import { app_learn_js_style_normal_text } from "./app_learn_js_style_normal_text.mjs";
export function app_learn_js_program_complete_hidden_write(box_program, code) {
  arguments_assert(arguments, 2);
  ("Writes a complete program and what it logs into box_program, with the functions taught before left out, as they are out of the step-through, and a magnifying glass before each call of one that opens its code.");
  let lines = text_split_newline(code);
  let value = eval_console_log_lines(code);
  ("2026-12-07, at the human's asking: the functions taught before are left out of the complete program, as they are out of the step-through, and a line calling one has a magnifying glass at its start that opens its code");
  let functions_hidden = app_learn_js_program_functions_hidden(code);
  let nested = list_map_property(functions_hidden, "lines");
  let lines_hidden = list_flat(nested);
  function line_shown_is(line_index) {
    let b = list_includes(lines_hidden, line_index);
    let n = not(b);
    return n;
  }
  let list = list_indexes(lines);
  let indexes_shown = list_filter(list, line_shown_is);
  function on_code(component, code_shown) {
    "the shown program is painted whole, since how a note is coloured is read from the whole program; the calls of functions from before are found in the whole program too, and each run is cut where one starts, so its glass goes in right before it, as the step-through draws it";
    app_learn_js_code_dark_lines_comments(component, "");
    let calls = app_learn_js_program_text_calls_hidden(
      code_shown,
      functions_hidden,
    );
    let run_from = 0;
    for (let run of app_learn_js_note_runs(code_shown)) {
      let run_text = run[0];
      let run_to = run_from + text_size(run_text);
      let written = run_from;
      for (let call of calls) {
        let from = property_get(call, "from");
        if (less_than(from, run_from) || greater_than_equal(from, run_to)) {
          continue;
        }
        let text = text_slice(code_shown, written, from);
        app_learn_js_code_dark_run_add(component, text, run[1], run[2]);
        let hidden_function = property_get(call, "hidden_function");
        function name_write(pair, name) {
          app_learn_js_code_dark_run_add(pair, name, run[1], run[2]);
        }
        let size = app_learn_js_program_function_hidden_glass_call(
          component,
          lines,
          hidden_function,
          name_write,
        );
        written = from + size;
      }
      let text2 = text_slice(code_shown, written, run_to);
      app_learn_js_code_dark_run_add(component, text2, run[1], run[2]);
      run_from = run_to;
    }
  }
  function line_get(line_index) {
    let item = list_get(lines, line_index);
    return item;
  }
  let lines_shown = list_map(indexes_shown, line_get);
  app_learn_js_code_lines_writes_out_on(
    box_program,
    lines_shown,
    value,
    on_code,
    app_learn_js_style_normal_text,
  );
}
