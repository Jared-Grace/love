import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { not } from "./not.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { property_get } from "./property_get.mjs";
import { list_add } from "./list_add.mjs";
import { app_learn_js_expression_node_before_is } from "./app_learn_js_expression_node_before_is.mjs";
export function app_learn_js_expression_calleds(item) {
  arguments_assert(arguments, 1);
  ("every call of a program's own function standing in an expression shape, in the order the calls are made: a call inside another's ( ) comes before it");
  let calleds = [];
  function visit(part) {
    let b = app_learn_js_expression_node_is(part);
    if (not(b) || app_learn_js_expression_name_is(part)) {
      return;
    }
    if (app_learn_js_expression_called_is(part)) {
      for (let input of property_get(part, "inputs")) {
        visit(input);
      }
      list_add(calleds, part);
      return;
    }
    let b2 = app_learn_js_expression_node_before_is(part);
    if (not(b2)) {
      let left = property_get(part, "left");
      visit(left);
    }
    let right = property_get(part, "right");
    visit(right);
  }
  visit(item);
  return calleds;
}
