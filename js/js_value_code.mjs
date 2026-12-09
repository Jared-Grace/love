import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { text_to } from "./text_to.mjs";
import { list_map } from "./list_map.mjs";
import { object_is } from "./object_is.mjs";
import { properties_get } from "./properties_get.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { property_name_internal_not_assert } from "./property_name_internal_not_assert.mjs";
import { json_to } from "./json_to.mjs";
export function js_value_code(value) {
  arguments_assert(arguments, 1);
  ("a value written as JavaScript code writes it: a string in its quotes, and NaN, Infinity, -Infinity and undefined by their names");
  ("2026-10-17, at the human's asking: JSON has no way to write those four, so it writes NaN and the infinities as null and leaves undefined unwritten, and a learner whose line came to NaN was shown null. Everything JSON can write is still written by it, so every other value comes out as before. Not picked: writing every value with ",
    fn_name("text_to"),
    ", which loses a string's quotes. Inside a list or an object the four are still written as JSON writes them; no lesson holds one there yet");
  if (equal(value, undefined)) {
    let undefined_code = "undefined";
    return undefined_code;
  }
  if (equal(typeof value, "number") && not(Number.isFinite(value))) {
    let number_code = text_to(value);
    return number_code;
  }
  ('2026-11-13, at the human\'s asking: a list is written with a comma and a space between its items, as a lesson\'s own code writes it, so the note beside `let x = ["a", "b"];` reads the same and does not look as if assigning took the spaces out');
  ('2026-12-09, approved by the human, for a function used as a value, as log holds after let log = console.log;: "write a function value as its written name, not [Function: log]", so it is written as the code it was written as, console.log, which a learner could type. Not picked: Node\'s [Function: log], which cannot be typed and whose log only matches let log by chance');
  if (equal(typeof value, "function")) {
    let function_code = value.code;
    return function_code;
  }
  if (Array.isArray(value)) {
    let items = list_map(value, js_value_code);
    let list_code = "[" + items.join(", ") + "]";
    return list_code;
  }
  if (object_is(value)) {
    ('2026-12-08, at the human\'s asking, for the object lessons stepped through: an object is written as a lesson\'s own code writes one, each property name bare, as { name: "Saul", town: "Tarsus" }, and {} when it holds nothing. Found when console.log(p) was solved to {"name":"Saul","town":"Tarsus"}, which is JSON rather than the line a learner types');
    let keys = properties_get(value);
    if (list_empty_is(keys)) {
      let r = "{}";
      return r;
    }
    function property_code(key) {
      property_name_internal_not_assert(key);
      let line = key + ": " + js_value_code(value[key]);
      return line;
    }
    let lines = list_map(keys, property_code);
    let object_code = "{ " + lines.join(", ") + " }";
    return object_code;
  }
  let code = json_to(value);
  return code;
}
