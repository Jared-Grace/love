import { app_learn_js_expression_names_long_kept } from "./app_learn_js_expression_names_long_kept.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_parse_expression } from "./js_parse_expression.mjs";
import { app_learn_js_expression_rights_unread } from "./app_learn_js_expression_rights_unread.mjs";
import { app_learn_js_expression_from_js } from "./app_learn_js_expression_from_js.mjs";
import { app_learn_js_expression_names_apart } from "./app_learn_js_expression_names_apart.mjs";
import { app_learn_js_expression_calleds } from "./app_learn_js_expression_calleds.mjs";
import { property_get } from "./property_get.mjs";
import { subtract } from "./subtract.mjs";
import { property_exists } from "./property_exists.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_program_step_slice_shape(
  slice,
  slice_from,
  values,
  call_values,
) {
  arguments_assert(arguments, 4);
  ("the shape of slice, the code of one expression on a line of a program starting at slice_from, with every name standing as values holds it, and every call of a function the program declares holding what call_values says it gave back, keyed by where in the program the call starts; a call call_values does not name is one the line never reached, and holds 0, since it is never pressed and any value does for it");
  ("2026-12-05, at the human's asking: the one way a line of the step-through is read into a shape, whether it is run in one go or in parts around its calls, so a change to how a call stands in the line reaches both, as the change of 2026-12-03 reached only the line run in parts");
  let expression = js_parse_expression(slice);
  ("2026-12-19: a right side of an && or an || the line never read, as a[i] with i past the end, stands as one name spelled as it is written, so the line still has a shape");
  let values_unread = app_learn_js_expression_rights_unread(
    expression,
    slice,
    values,
  );
  let shape = app_learn_js_expression_from_js(expression, values_unread);
  let apart = app_learn_js_expression_names_apart(shape);
  for (let called of app_learn_js_expression_calleds(apart)) {
    let called_start = property_get(called, "start");
    let expression_start = property_get(expression, "start");
    let at = subtract(called_start, expression_start) + slice_from;
    let given = property_exists(call_values, at)
      ? property_get(call_values, at)
      : 0;
    property_set(called, "value", given);
  }
  let kept = app_learn_js_expression_names_long_kept(apart);
  return kept;
}
