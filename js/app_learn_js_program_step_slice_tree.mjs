import { properties_size } from "./properties_size.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { object_copy } from "./object_copy.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { property_set } from "./property_set.mjs";
import { app_learn_js_program_step_slice_shape } from "./app_learn_js_program_step_slice_shape.mjs";
import { app_learn_js_expression_calleds } from "./app_learn_js_expression_calleds.mjs";
import { list_size_equal } from "./list_size_equal.mjs";
import { not } from "./not.mjs";
import { error } from "./error.mjs";
import { app_learn_js_expression_stops_early_marked } from "./app_learn_js_expression_stops_early_marked.mjs";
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
  let apart = app_learn_js_program_step_slice_shape(
    slice,
    slice_from,
    values_called,
    calls_given,
  );
  let calleds = app_learn_js_expression_calleds(apart);
  ("a call in the slice that is not among operators is one the line never reached: every call operators holds starts at a place of its own inside the slice, so there is one such call exactly when the shape holds more calls than operators gave back. Such a line is left asked as before rather than pressed. 2026-12-19: but a call on the right of an && or an || the left side decided stands unread inside that right side, as it is written, so it is not counted and the line is pressed");
  let given_count = properties_size(calls_given);
  let b = list_size_equal(calleds, given_count);
  if (not(b)) {
    error("a call in this line was never reached");
  }
  ("2026-12-23, at the human's asking, whose words were: solve all inputs to primitives, then solve the fn call to its result, and this is all one expression solve. So a line that is a call and nothing else, as is_even(n), is pressed as every other line is: n, then the call, choosing what it gives back. This replaces: a call that is all there is to solve throws and is left asked, since it has no order to choose - which was so only of a call whose inputs are written out, and that is one press, as 2 + 3 is, and pressed since 2026-12-08 as 2 + 3 is");
  ("2026-12-05, at the human's asking: every && and || is marked to stop early, as a line run in parts marks it and as the expression lessons press it, so in a || b the learner presses a before b: the left side decides whether the right is read at all. Before this a line run in one go let b be pressed first");
  let marked = app_learn_js_expression_stops_early_marked(apart);
  return marked;
}
