import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_node_pair_is } from "./app_learn_js_expression_node_pair_is.mjs";
import { property_get } from "./property_get.mjs";
export function app_learn_js_expression_pair_items(pair) {
  arguments_assert(arguments, 1);
  ("the two things in an action's brackets, first and second, whether they are still the pair waiting to be worked out or already the list of two values: [1, i] for s.slice(1, i)");
  if (app_learn_js_expression_node_pair_is(pair)) {
    let value = property_get(pair, "left");
    let value2 = property_get(pair, "right");
    let items = [value, value2];
    return items;
  }
  return pair;
}
