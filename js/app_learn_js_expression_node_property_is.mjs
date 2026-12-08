import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { not } from "./not.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_learn_js_operator_property_symbol } from "./app_learn_js_operator_property_symbol.mjs";
import { equal } from "./equal.mjs";
export function app_learn_js_expression_node_property_is(item) {
  arguments_assert(arguments, 1);
  ("whether a part of an expression shape reads one property of an object by its name, as .first does in people[1].first");
  let node_is = app_learn_js_expression_node_is(item);
  if (not(node_is)) {
    return false;
  }
  let symbol = property_get_or(item, "operator", null);
  let property_symbol = app_learn_js_operator_property_symbol();
  let property_is = equal(symbol, property_symbol);
  return property_is;
}
