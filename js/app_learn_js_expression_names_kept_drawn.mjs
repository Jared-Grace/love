import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { app_learn_js_expression_name_kept } from "./app_learn_js_expression_name_kept.mjs";
import { property_get } from "./property_get.mjs";
import { property_set } from "./property_set.mjs";
import { property_exists } from "./property_exists.mjs";
import { property_delete } from "./property_delete.mjs";
import { properties_get } from "./properties_get.mjs";
import { object_copy } from "./object_copy.mjs";
import { list_copy } from "./list_copy.mjs";
export function app_learn_js_expression_names_kept_drawn(item) {
  arguments_assert(arguments, 1);
  ("a node of an expression shape as it is drawn: each side ",
    fn_name("app_learn_js_expression_names_long_kept"),
    " read already stands as the name it was read from, as ",
    fn_name("app_learn_js_expression_name_kept"),
    " makes one, and the node no longer remembers which. Only the node itself is changed, not the nodes inside it, which each answer for their own sides when they are drawn. A node keeping no name is given back as it is, the very same node");
  let node_is = app_learn_js_expression_node_is(item);
  if (not(node_is) || app_learn_js_expression_name_is(item)) {
    return item;
  }
  let b = property_exists(item, "names_kept");
  if (not(b)) {
    return item;
  }
  let kept = property_get(item, "names_kept");
  let drawn = object_copy(item);
  property_delete(drawn, "names_kept");
  let called_is = app_learn_js_expression_called_is(item);
  let inputs = [];
  if (called_is) {
    let original = property_get(item, "inputs");
    inputs = list_copy(original);
  }
  for (let key of properties_get(kept)) {
    let name = property_get(kept, key);
    if (called_is) {
      let value_input = property_get(inputs, key);
      let value = app_learn_js_expression_name_kept(name, value_input);
      property_set(inputs, key, value);
    } else {
      let value_side = property_get(drawn, key);
      let value2 = app_learn_js_expression_name_kept(name, value_side);
      property_set(drawn, key, value2);
    }
  }
  if (called_is) {
    property_set(drawn, "inputs", inputs);
  }
  return drawn;
}
