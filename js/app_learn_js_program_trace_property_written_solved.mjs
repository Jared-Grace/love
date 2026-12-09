import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { text_slice } from "./text_slice.mjs";
import { not } from "./not.mjs";
import { property_equals } from "./property_equals.mjs";
import { app_learn_js_program_trace_value } from "./app_learn_js_program_trace_value.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { list_last } from "./list_last.mjs";
import { property_set } from "./property_set.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { list_is } from "./list_is.mjs";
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
  let b = property_equals(key_node, "type", "Identifier");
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
  ("2026-12-09: the step that solved the name inside the [ ] is marked with the object it picks a property of, so the guide says it is the name in the brackets, not the expression on the right of an = the line may not have.");
  let step_key = list_last(actions);
  property_set(step_key, "key_of", object_text);
  let held = property_get_or(values, object_text, null);
  let value = list_is(held);
  property_set(step_key, "key_picks_item", value);
  let key_code = js_value_code(key_value);
  let solved = text_combine_multiple([object_text, "[", key_code, "]"]);
  return solved;
}
