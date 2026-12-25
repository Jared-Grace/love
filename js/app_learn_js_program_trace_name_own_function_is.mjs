import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
export function app_learn_js_program_trace_name_own_function_is(values, node) {
  arguments_assert(arguments, 2);
  ("whether an input as written is a name holding the function of that same name, as double in items.map(double) or in twice(double, 3): such an input is not asked, since choosing double for double changes nothing on the line");
  let type = property_get(node, "type");
  let b = equal(type, "Identifier");
  if (not(b)) {
    return false;
  }
  let name = property_get(node, "name");
  let held = property_get_or(values, name, null);
  let own_is =
    equal(typeof held, "function") && equal(js_value_code(held), name);
  return own_is;
}
