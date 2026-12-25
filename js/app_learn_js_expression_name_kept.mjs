import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_name_kept_mark } from "./app_learn_js_expression_name_kept_mark.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_expression_name_kept(name, value) {
  arguments_assert(arguments, 2);
  ("a name drawn in a pressed line in place of the value it holds, which is already read: it is no piece to press, so it is not a node, and it is made only to be drawn");
  let kept = {
    name,
    value,
  };
  let property_name = app_learn_js_expression_name_kept_mark();
  property_set(kept, property_name, true);
  return kept;
}
