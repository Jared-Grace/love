import { arguments_assert } from "./arguments_assert.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { null_is } from "./null_is.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_code_known_all() {
  arguments_assert(arguments, 0);
  ("2026-12-11, at the human's asking, for bubble sort: the functions taught before that a program calls without showing them, by the program's code as the learner sees it. Held on this function so every place that runs a program finds them from the program alone. Not picked: handing them as a value to every place that runs a program, over forty, where one missed runs without them");
  let held = property_get_or(app_learn_js_code_known_all, "held", null);
  if (null_is(held)) {
    held = {};
    property_set(app_learn_js_code_known_all, "held", held);
  }
  return held;
}
