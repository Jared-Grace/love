import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { number_is } from "./number_is.mjs";
import { boolean_is } from "./boolean_is.mjs";
import { text_is } from "./text_is.mjs";
import { list_is } from "./list_is.mjs";
import { object_is } from "./object_is.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { list_all } from "./list_all.mjs";
import { app_learn_js_expression_node_settles_is } from "./app_learn_js_expression_node_settles_is.mjs";
import { app_learn_js_expression_node_before_is } from "./app_learn_js_expression_node_before_is.mjs";
export function app_learn_js_expression_values_written_is(item) {
  arguments_assert(arguments, 1);
  ("whether every value standing in an expression shape can be written in the line a learner presses: a number, a true or false, a piece of text, an array or an object, each written as code by ",
    fn_name("app_learn_js_expression_value_code"),
    ' - "joy" in its quotes, [1, 2] in brackets, { joy: 7 } in braces. undefined and null are not, since that function has nothing to write them as');
  ('2026-12-08, at the human\'s asking, from Object.hasOwn(counts, "joy"), which was asked as What is counts? and then the answer, rather than pressed in order: the check before it allowed numbers and true or false only, for a reason that stopped holding once the line wrote text in quotes (2026-11-09), arrays (2026-11-22) and objects (2026-12-08). Not picked: changing that check in place, whose name says number and boolean and which the function-call steps still ask');
  function value_written_is(value) {
    let r =
      number_is(value) ||
      boolean_is(value) ||
      text_is(value) ||
      list_is(value) ||
      object_is(value);
    return r;
  }
  let node_is = app_learn_js_expression_node_is(item);
  if (not(node_is)) {
    let plain = value_written_is(item);
    return plain;
  }
  if (app_learn_js_expression_name_is(item)) {
    let value = property_get(item, "value");
    let named_written = value_written_is(value);
    return named_written;
  }
  if (app_learn_js_expression_called_is(item)) {
    let given_back = property_get(item, "value");
    let inputs = property_get(item, "inputs");
    let called_written =
      value_written_is(given_back) &&
      list_all(inputs, app_learn_js_expression_values_written_is);
    return called_written;
  }
  let right = property_get(item, "right");
  let right_written = app_learn_js_expression_values_written_is(right);
  let before_is = app_learn_js_expression_node_before_is(item);
  if (before_is) {
    return right_written;
  }
  let left = property_get(item, "left");
  let left_written = app_learn_js_expression_values_written_is(left);
  if (app_learn_js_expression_node_settles_is(item)) {
    ("2026-12-19: a right side the left decides without is never worked out, so it stays in the line as it is written and needs no value");
    return left_written;
  }
  let both = left_written && right_written;
  return both;
}
