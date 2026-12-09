import { arguments_assert } from "./arguments_assert.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_program_functions_hidden } from "./app_learn_js_program_functions_hidden.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { list_flat } from "./list_flat.mjs";
import { list_includes_not } from "./list_includes_not.mjs";
import { list_indexes } from "./list_indexes.mjs";
import { list_filter } from "./list_filter.mjs";
import { app_learn_js_code_dark_glasses_write } from "./app_learn_js_code_dark_glasses_write.mjs";
import { app_learn_js_program_function_hidden_modal } from "./app_learn_js_program_function_hidden_modal.mjs";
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
    let n = list_includes_not(lines_hidden, line_index);
    return n;
  }
  let list = list_indexes(lines);
  let indexes_shown = list_filter(list, line_shown_is);
  function on_code(component, code_shown) {
    app_learn_js_code_dark_glasses_write(
      component,
      code_shown,
      hidden_open,
      functions_hidden,
    );
  }
  function hidden_open(hidden_function) {
    app_learn_js_program_function_hidden_modal(
      lines,
      functions_hidden,
      hidden_function,
    );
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
