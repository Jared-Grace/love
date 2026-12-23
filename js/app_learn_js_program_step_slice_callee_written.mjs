import { arguments_assert } from "./arguments_assert.mjs";
import { list_size } from "./list_size.mjs";
import { list_last } from "./list_last.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { property_get } from "./property_get.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { text_size } from "./text_size.mjs";
import { text_slice } from "./text_slice.mjs";
import { text_combine } from "./text_combine.mjs";
import { equal } from "./equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { subtract } from "./subtract.mjs";
import { not } from "./not.mjs";
export function app_learn_js_program_step_slice_callee_written(
  slice,
  slice_from,
  actions,
) {
  arguments_assert(arguments, 3);
  ("slice, the code of one expression starting at slice_from in a program, as it reads once the name it calls is read, when the last of actions read that name as the function it holds: test(list[i]) reads has_e(list[i]) once test is read");
  ("2026-12-23, at the human's asking, whose words were: should it solve the list[i] first and then solve the test to console.log (or whatever the right order is that JS does)? JavaScript reads the name called before its inputs, so it is read first and the pressed line holds the function it gave");
  let size = list_size(actions);
  if (equal(size, 0)) {
    return slice;
  }
  let action = list_last(actions);
  let value = property_get_or(action, "value", null);
  let from = property_get(action, "from");
  let held_function_is = equal(typeof value, "function");
  if (not(held_function_is) || not_equal(from, slice_from)) {
    return slice;
  }
  let to = property_get(action, "to");
  let code = js_value_code(value);
  let from2 = subtract(to, slice_from);
  let to2 = text_size(slice);
  let after = text_slice(slice, from2, to2);
  let written = text_combine(code, after);
  return written;
}
