import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_code_known_all } from "./app_learn_js_code_known_all.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_code_known_set(code, known) {
  arguments_assert(arguments, 2);
  ("the functions taught before, as code, that the program code calls without showing them");
  let all = app_learn_js_code_known_all();
  property_set(all, code, known);
}
