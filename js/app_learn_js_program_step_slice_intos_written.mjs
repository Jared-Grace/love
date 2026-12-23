import { arguments_assert } from "./arguments_assert.mjs";
import { list_size } from "./list_size.mjs";
import { list_get } from "./list_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { list_add } from "./list_add.mjs";
import { text_size } from "./text_size.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_value_code } from "./app_learn_js_expression_value_code.mjs";
import { text_slice } from "./text_slice.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { less_than } from "./less_than.mjs";
import { subtract } from "./subtract.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { not } from "./not.mjs";
export function app_learn_js_program_step_slice_intos_written(
  slice,
  slice_from,
  actions,
) {
  arguments_assert(arguments, 3);
  ('slice, the code of one expression starting at slice_from in a program, as it reads once each action at the end of actions that wrote its value into the line is written there: a.reverse().join("") reads ["e", "p", "o", "h"].join("") once a.reverse() is. Only the actions at the very end count, the ones taken just before this expression, so a line run again in a loop is never written over with what it gave back last time');
  ('2026-12-23, at the human\'s asking, so a.reverse().join("") is pressed rather than asked: the pressed line was read from the program as written, where a.reverse() has no shape a learner presses, so the line was asked whole');
  let intos = [];
  let index = list_size(actions);
  while (less_than(0, index)) {
    index = subtract(index, 1);
    let action = list_get(actions, index);
    let into = property_get_or(action, "into", false);
    if (not(into)) {
      break;
    }
    list_add(intos, action);
  }
  ("intos is right to left already, since the walk went back from the end, and an action written into the line comes after any written left of it; writing the rightmost first keeps every place to its left where the program put it");
  let written = slice;
  let slice_to = slice_from + text_size(slice);
  for (let action of intos) {
    let from = property_get(action, "from");
    let to = property_get(action, "to");
    let inside =
      greater_than_equal(from, slice_from) && less_than_equal(to, slice_to);
    if (not(inside)) {
      continue;
    }
    let value = property_get(action, "value");
    let code = app_learn_js_expression_value_code(value);
    let to2 = subtract(from, slice_from);
    let before = text_slice(written, 0, to2);
    let from2 = subtract(to, slice_from);
    let to3 = text_size(written);
    let after = text_slice(written, from2, to3);
    written = text_combine_multiple([before, code, after]);
  }
  return written;
}
