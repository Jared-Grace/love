import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_code_known_prefix } from "./app_learn_js_code_known_prefix.mjs";
export function app_learn_js_code_known_with(code) {
  arguments_assert(arguments, 1);
  ("the program code as it runs: the functions taught before that it calls, then the code itself");
  let prefix = app_learn_js_code_known_prefix(code);
  let whole = prefix + code;
  return whole;
}
