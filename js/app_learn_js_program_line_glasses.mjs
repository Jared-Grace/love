import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_get } from "./list_get.mjs";
import { text_includes } from "./text_includes.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_program_function_hidden_glass } from "./app_learn_js_program_function_hidden_glass.mjs";
export function app_learn_js_program_line_glasses(
  parent,
  lines,
  functions_hidden,
  line_index,
) {
  arguments_assert(arguments, 4);
  ("a magnifying glass drawn into parent for each function taught before that the line at line_index calls, each opening that function's code, as ",
    fn_name("app_learn_js_program_function_hidden_glass"),
    " draws one; the step-through and the complete program both draw a line's glasses with this, so they cannot come to differ");
  let written = list_get(lines, line_index);
  for (let hidden_function of functions_hidden) {
    let called = text_includes(
      written,
      property_get(hidden_function, "name") + "(",
    );
    if (called) {
      app_learn_js_program_function_hidden_glass(
        parent,
        lines,
        hidden_function,
      );
    }
  }
}
