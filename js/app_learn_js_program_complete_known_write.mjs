import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_known_run } from "./app_learn_js_code_known_run.mjs";
import { app_learn_js_program_functions_known } from "./app_learn_js_program_functions_known.mjs";
import { app_learn_js_program_function_hidden_modal } from "./app_learn_js_program_function_hidden_modal.mjs";
import { app_learn_js_code_dark_glasses_write } from "./app_learn_js_code_dark_glasses_write.mjs";
import { app_learn_js_code_lines_writes_out_on } from "./app_learn_js_code_lines_writes_out_on.mjs";
import { app_learn_js_style_normal_text } from "./app_learn_js_style_normal_text.mjs";
export function app_learn_js_program_complete_known_write(
  box_program,
  code,
  known,
) {
  arguments_assert(arguments, 3);
  ("Writes a program and what it logs into box_program, where known is the code of the functions taught before that the program calls without showing, with a magnifying glass before each call of one that opens its code, as ",
    fn_name("app_learn_js_program_complete_hidden_write"),
    " does for functions hidden inside the program");
  ("2026-12-12, at the human's asking: lessons that leave the functions taught before out of the program showed no glass, so nothing on the page could open them");
  let lines = text_split_newline(code);
  let value = app_learn_js_code_known_run(code, known);
  let lines_known = text_split_newline(known);
  let functions_known = app_learn_js_program_functions_known(known);
  function known_open(known_function) {
    app_learn_js_program_function_hidden_modal(
      lines_known,
      functions_known,
      known_function,
    );
  }
  function on_code(component, code_shown) {
    app_learn_js_code_dark_glasses_write(
      component,
      code_shown,
      known_open,
      functions_known,
    );
  }
  app_learn_js_code_lines_writes_out_on(
    box_program,
    lines,
    value,
    on_code,
    app_learn_js_style_normal_text,
  );
}
