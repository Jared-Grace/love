import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_code_known_all } from "./app_learn_js_code_known_all.mjs";
import { property_set } from "./property_set.mjs";
import { app_learn_js_code_known_key } from "./app_learn_js_code_known_key.mjs";
export function app_learn_js_code_known_set(code, known) {
  arguments_assert(arguments, 2);
  ("the functions taught before, as code, that the program code calls without showing them");
  let all = app_learn_js_code_known_all();
  ("2026-12-11: kept under the program as written and again with its indents taken away, so a quiz handing over the trimmed program still finds them. Not picked: looking up by the trimmed program alone, which needs the reader changed too, and that reader feeds the checked tracer");
  property_set(all, code, known);
  let property_name = app_learn_js_code_known_key(code);
  property_set(all, property_name, known);
}
