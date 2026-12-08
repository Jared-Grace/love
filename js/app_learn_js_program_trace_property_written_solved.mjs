import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { text_slice } from "./text_slice.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { app_learn_js_program_trace_value } from "./app_learn_js_program_trace_value.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
export function app_learn_js_program_trace_property_written_solved(
  target,
  actions,
  code,
  values,
) {
  arguments_assert(arguments, 4);
  ('2026-12-08, at the human\'s asking, in their words: "solve w first in case side effects?". counts[w]++ reads counts and w once and then gives counts["joy"] its new value, while counts[w] = counts[w] + 1 reads w twice, which differ when reading it changes something, as counts[i++]++ does. So a name in the [ ] of a property written the shorter way is read first, with a step of its own, and what is handed back is the property as the long way writes it, with the name\'s value in the [ ]: counts["joy"], so the long line reads counts["joy"] = counts["joy"] + 1. A property with no name in its [ ], as counts.joy or counts["joy"], is handed back as written. Not picked: writing the long way first and reading w in it, which read w once only because the left w was skipped, and showed a line JavaScript does not run');
  let target_from = property_get(target, "start");
  let target_to = property_get(target, "end");
  let written = text_slice(code, target_from, target_to);
  let computed = property_get(target, "computed");
  if (not(computed)) {
    return written;
  }
  let key_node = property_get(target, "property");
  let key_type = property_get(key_node, "type");
  let b = equal(key_type, "Identifier");
  if (not(b)) {
    return written;
  }
  let key_value = app_learn_js_program_trace_value(
    key_node,
    actions,
    code,
    values,
  );
  let object_to = property_path_get_2(target, "object", "end");
  let object_text = text_slice(code, target_from, object_to);
  let key_code = js_value_code(key_value);
  let solved = text_combine_multiple([object_text, "[", key_code, "]"]);
  return solved;
}
