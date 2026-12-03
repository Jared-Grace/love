import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_nodes_ready_first } from "./app_learn_js_expression_nodes_ready_first.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { list_first } from "./list_first.mjs";
import { app_learn_js_expression_code } from "./app_learn_js_expression_code.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { property_get } from "./property_get.mjs";
import { list_any } from "./list_any.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { list_multiple_is } from "./list_multiple_is.mjs";
import { app_learn_js_expression_calleds } from "./app_learn_js_expression_calleds.mjs";
import { json_equal } from "./json_equal.mjs";
import { not } from "./not.mjs";
export function app_learn_js_expression_called_wrong_words(current, pressed) {
  arguments_assert(arguments, 2);
  ("why pressed, a part of the line current with a function call in it, is not what JavaScript does next, as words and code taking turns; null where no call is the reason");
  ("2026-12-03, for the return lessons: a + before its two calls have given back their values, a second call before the first, and a call before its input is solved are the presses most likely to be made wrongly");
  let ready = app_learn_js_expression_nodes_ready_first(current);
  if (list_empty_is(ready)) {
    return null;
  }
  let first = list_first(ready);
  let first_code = app_learn_js_expression_code(first);
  if (app_learn_js_expression_called_is(pressed)) {
    let inputs = property_get(pressed, "inputs");
    if (list_any(inputs, app_learn_js_expression_node_is)) {
      let input_words = [
        list_multiple_is(inputs)
          ? "The inputs are not all values yet, so they are solved before the call"
          : "The input is not one value yet, so it is solved before the call",
      ];
      return input_words;
    }
  }
  let calleds = app_learn_js_expression_calleds(pressed);
  function first_is(called) {
    let r = json_equal(called, first);
    return r;
  }
  if (app_learn_js_expression_called_is(first)) {
    let pressed_call = app_learn_js_expression_called_is(pressed);
    if (not(pressed_call) && list_any(calleds, first_is)) {
      let not_yet = ["", first_code, " is not a value yet, so call it first"];
      return not_yet;
    }
    if (pressed_call) {
      let calls_order = [
        "Calls go left to right, so ",
        first_code,
        " is first",
      ];
      return calls_order;
    }
    let call_order = ["", first_code, " is further left, so call it first"];
    return call_order;
  }
  if (app_learn_js_expression_called_is(pressed)) {
    let left_order = ["", first_code, " is further left, so solve it first"];
    return left_order;
  }
  return null;
}
