import { arguments_assert } from "./arguments_assert.mjs";
import { property_equals } from "./property_equals.mjs";
import { property_exists } from "./property_exists.mjs";
export function app_learn_js_program_step_declare_valued_last_or_null(actions) {
  arguments_assert(arguments, 1);
  ("the last declare among one line's actions that holds its value, as a let line's declare does since 2026-12-05, or null when there is none - a line with no let, or a parameter declared holding undefined and then assigned");
  let found = null;
  for (let action of actions) {
    let declares = property_equals(action, "kind", "declare");
    if (declares && property_exists(action, "value")) {
      found = action;
    }
  }
  return found;
}
