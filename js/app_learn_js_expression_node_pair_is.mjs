import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { object_is } from "./object_is.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { property_exists } from "./property_exists.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_operator_pair_symbol } from "./app_learn_js_operator_pair_symbol.mjs";
export function app_learn_js_expression_node_pair_is(item) {
  arguments_assert(arguments, 1);
  ("whether a part of an expression shape is the two things in an action's brackets, still to be worked out, as 1, i is in s.slice(1, i)");
  let b = object_is(item);
  if (not(b) || app_learn_js_expression_name_is(item)) {
    return false;
  }
  let pair_is =
    property_exists(item, "operator") &&
    equal(property_get(item, "operator"), app_learn_js_operator_pair_symbol());
  return pair_is;
}
