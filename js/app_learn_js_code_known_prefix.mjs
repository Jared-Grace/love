import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_code_known_all } from "./app_learn_js_code_known_all.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { equal } from "./equal.mjs";
export function app_learn_js_code_known_prefix(code) {
  arguments_assert(arguments, 1);
  ("what runs before the program code so the functions taught before that it calls are there: their code and a line break, or nothing for a program calling none");
  let all = app_learn_js_code_known_all();
  let known = property_get_or(all, code, "");
  if (equal(known, "")) {
    let r = "";
    return r;
  }
  let prefix = known + "\n";
  return prefix;
}
