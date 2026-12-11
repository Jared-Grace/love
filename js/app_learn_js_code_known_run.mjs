import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_code_known_set } from "./app_learn_js_code_known_set.mjs";
import { app_learn_js_code_known_with } from "./app_learn_js_code_known_with.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
export function app_learn_js_code_known_run(code, known) {
  arguments_assert(arguments, 2);
  ("what a lesson's program writes out when it calls functions taught before that it does not show: known is remembered for the code, so every later look at the code finds it, and the code is run after it");
  ("2026-12-11, for the lessons hiding swap, largest_to_end and smallest_at_from: each one's complete program box ran its code this way, three lines the same in each");
  app_learn_js_code_known_set(code, known);
  let whole = app_learn_js_code_known_with(code);
  let output = eval_console_log_lines(whole);
  return output;
}
