import { arguments_assert } from "./arguments_assert.mjs";
import { object_copy } from "./object_copy.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { property_set } from "./property_set.mjs";
import { js_parse_expression } from "./js_parse_expression.mjs";
import { app_learn_js_expression_from_js } from "./app_learn_js_expression_from_js.mjs";
import { app_learn_js_expression_names_apart } from "./app_learn_js_expression_names_apart.mjs";
import { app_learn_js_expression_calleds } from "./app_learn_js_expression_calleds.mjs";
import { subtract } from "./subtract.mjs";
import { list_size_equal } from "./list_size_equal.mjs";
import { error } from "./error.mjs";
export function app_learn_js_program_step_slice_tree(
  slice,
  slice_from,
  values,
  operators,
) {
  arguments_assert(arguments, 4);
  ("the shape a learner presses in order for slice, the code of one expression on a line of a program starting at slice_from, with every name standing as values holds it and every call stepped over among operators holding what it gave back; throws where the slice cannot be read so");
  ("2026-12-05, at the human's asking, whose words were: should the user have to choose the order of solving the whole thing? A call of a function already stepped into once, as double(n) in return double(n) + 1, is stepped over and comes as one operator carrying what it gave back. It is pressed in its turn among the names and operators, as a call in a line run in parts is, so the whole line is pressed in order rather than asked n, then double(5), then 10 + 1");
  ("A call that is all there is to solve, as return double(n), throws, so it is left asked as before, as a line run in parts leaves one: there is no order to choose");
  let values_called = object_copy(values);
  let calls_given = {};
  for (let operator of operators) {
    let expression_operator = property_get(operator, "expression");
    if (app_learn_js_expression_called_is(expression_operator)) {
      let called_name = property_get(expression_operator, "operator");
      property_set(values_called, called_name, {
        operator: called_name,
        inputs: [],
      });
      let from_called = property_get(operator, "from");
      let value_called = property_get(operator, "value");
      property_set(calls_given, from_called, value_called);
    }
  }
  let expression = js_parse_expression(slice);
  let shape = app_learn_js_expression_from_js(expression, values_called);
  let apart = app_learn_js_expression_names_apart(shape);
  let calleds = app_learn_js_expression_calleds(apart);
  for (let called of calleds) {
    let called_start = property_get(called, "start");
    let expression_start = property_get(expression, "start");
    let at = subtract(called_start, expression_start) + slice_from;
    let given = property_get(calls_given, at);
    property_set(called, "value", given);
  }
  let alone =
    app_learn_js_expression_called_is(apart) && list_size_equal(calleds, 1);
  if (alone) {
    error("a call that is all there is to solve has no order to choose");
  }
  return apart;
}
