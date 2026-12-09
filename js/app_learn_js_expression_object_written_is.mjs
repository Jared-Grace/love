import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { object_is } from "./object_is.mjs";
import { list_is } from "./list_is.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { list_any } from "./list_any.mjs";
import { app_learn_js_expression_node_before_is } from "./app_learn_js_expression_node_before_is.mjs";
export function app_learn_js_expression_object_written_is(item) {
  arguments_assert(arguments, 1);
  ("whether pressing the parts of an expression shape would write an object into the line, as pressing from in grid_steps(from, to) writes { row: 8, col: 4 }. An array is not counted, since it is not an object here");
  ("2026-12-09, found by the phone width walk on fn_grid_steps_objects: grid_steps({ row: 8, col: 4 }, { row: 2, col: 1 }) ran past the right edge once a call line's pieces were pressed. The lesson keeps each object in its own let for the same reason, so a line that would write one is asked as before. Not picked: a limit on how many letters the written line may hold, a number with no reason behind it beyond this one phone");
  function object_plain_is(value) {
    let r = object_is(value) && not(list_is(value));
    return r;
  }
  let b = app_learn_js_expression_node_is(item);
  if (not(b)) {
    let plain = object_plain_is(item);
    return plain;
  }
  if (app_learn_js_expression_name_is(item)) {
    let value2 = property_get(item, "value");
    let named = object_plain_is(value2);
    return named;
  }
  if (app_learn_js_expression_called_is(item)) {
    let inputs = property_get(item, "inputs");
    let called = list_any(inputs, app_learn_js_expression_object_written_is);
    return called;
  }
  let item2 = property_get(item, "right");
  let right_is = app_learn_js_expression_object_written_is(item2);
  if (app_learn_js_expression_node_before_is(item)) {
    return right_is;
  }
  let item3 = property_get(item, "left");
  let left_is = app_learn_js_expression_object_written_is(item3);
  let either = left_is || right_is;
  return either;
}
