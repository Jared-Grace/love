import { arguments_assert } from "./arguments_assert.mjs";
import { text_is } from "./text_is.mjs";
import { json_to } from "./json_to.mjs";
import { list_is } from "./list_is.mjs";
import { list_map } from "./list_map.mjs";
import { js_code_array } from "./js_code_array.mjs";
import { object_is } from "./object_is.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { text_to } from "./text_to.mjs";
export function app_learn_js_expression_value_code(value) {
  arguments_assert(arguments, 1);
  ('the code a value already worked out is written as inside an expression line: 6 as 6, true as true, and a piece of text in its quotes, as "peace"');
  ("Text in quotes because the line is code: peace with no quotes is a name, and a learner reading a[2] step to peace would be shown a name that was never there. Arrived with the array lessons, 2026-11-09, the first to work a line out to a piece of text.");
  if (text_is(value)) {
    let quoted = json_to(value);
    return quoted;
  }
  ('2026-11-22: an array in its square brackets, each item written the same way, as ["love", "joy"]. Found when the gate first held a.includes("joy") as a shape: once a was read, the line read love,joy,peace.includes("joy"), which is not the line JavaScript means');
  if (list_is(value)) {
    let codes = list_map(value, app_learn_js_expression_value_code);
    let array_code = js_code_array(codes);
    return array_code;
  }
  if (object_is(value)) {
    ('2026-12-08, at the human\'s asking, for the object lessons stepped through: an object in its curly braces, each property name bare and each value written the same way, as { name: "Saul", town: "Tarsus" }, the way the object lessons write one, written by the same function that writes the note beside a line, so the two read alike');
    let object_code = js_value_code(value);
    return object_code;
  }
  let text = text_to(value);
  return text;
}
