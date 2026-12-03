import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { property_equals } from "./property_equals.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { list_map } from "./list_map.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
export function app_learn_js_program_step_entered_call_code(entry) {
  arguments_assert(arguments, 1);
  ("the call that brought the computer to a function's own line, written as it stands once its inputs are solved, double(3), read off the values its parameters are given");
  let name = property_get(entry, "enter");
  let actions = property_get(entry, "actions");
  function assign_is(action) {
    let is = property_equals(action, "kind", "assign");
    return is;
  }
  let assigns = list_filter(actions, assign_is);
  let values = list_map_property(assigns, "value");
  let codes = list_map(values, js_value_code);
  let inputs = list_join_comma_space(codes);
  let call = name + "(" + inputs + ")";
  return call;
}
