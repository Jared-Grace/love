import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { app_learn_js_expression_node_stops_early_is } from "./app_learn_js_expression_node_stops_early_is.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_value } from "./app_learn_js_expression_value.mjs";
import { object_copy_assign } from "./object_copy_assign.mjs";
import { catch_null } from "./catch_null.mjs";
import { null_is } from "./null_is.mjs";
import { app_learn_js_expression_node_settled_is } from "./app_learn_js_expression_node_settled_is.mjs";
export function app_learn_js_expression_node_settles_is(item) {
  arguments_assert(arguments, 1);
  ("whether an && or an || marked to stop early will have its answer from its left side alone once that side is worked out, so its right side is never read: i < a.length && a[i] === 3 with i past the end");
  ("2026-12-19: asked before any of the line is pressed, where the same question about a left side already worked out is asked press by press. A left side that cannot be worked out settles nothing");
  let b = app_learn_js_expression_node_stops_early_is(item);
  if (not(b)) {
    return false;
  }
  function left_work() {
    let left = property_get(item, "left");
    let left_value = app_learn_js_expression_value(left);
    let worked = object_copy_assign(item, {
      left: left_value,
    });
    return worked;
  }
  let worked_item = catch_null(left_work);
  if (null_is(worked_item)) {
    return false;
  }
  let settles = app_learn_js_expression_node_settled_is(worked_item);
  return settles;
}
