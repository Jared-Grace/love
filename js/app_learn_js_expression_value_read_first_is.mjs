import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_is } from "./list_is.mjs";
import { text_is } from "./text_is.mjs";
import { app_learn_js_expression_value_long_is } from "./app_learn_js_expression_value_long_is.mjs";
import { not } from "./not.mjs";
export function app_learn_js_expression_value_read_first_is(value) {
  arguments_assert(arguments, 1);
  ('whether a name\'s value is read as a step of its own before an item or the length is read off it: an array or a string written out small, so a[i] while a is [7, 8] is pressed at a, then at i, then at [7, 8][0], and s.length while s is "joy" at s, then at "joy".length. A long one, as ',
    fn_name("app_learn_js_expression_value_long_is"),
    " says, keeps its name, so the line never has the whole of it written in");
  ("2026-12-29, at the human's asking: strings as well as arrays, so one rule reads both the way JavaScript reads them");
  let kind_is = list_is(value) || text_is(value);
  let long_is = app_learn_js_expression_value_long_is(value);
  let read_first_is = kind_is && not(long_is);
  return read_first_is;
}
