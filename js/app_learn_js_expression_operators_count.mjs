import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { not } from "./not.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_node_before_is } from "./app_learn_js_expression_node_before_is.mjs";
export function app_learn_js_expression_operators_count(item) {
  arguments_assert(arguments, 1);
  ("how many operators an expression holds: n * 2 holds one, 1 + 2 + 3 holds two; a name is pressed as an operator is, but is not one, so it is not counted");
  let node_is = app_learn_js_expression_node_is(item);
  if (not(node_is)) {
    let r = 0;
    return r;
  }
  if (app_learn_js_expression_name_is(item)) {
    let r2 = 0;
    return r2;
  }
  let right = property_get(item, "right");
  let right_count = app_learn_js_expression_operators_count(right);
  if (app_learn_js_expression_node_before_is(item)) {
    let alone = 1 + right_count;
    return alone;
  }
  let left = property_get(item, "left");
  let left_count = app_learn_js_expression_operators_count(left);
  let count = 1 + left_count + right_count;
  return count;
}
