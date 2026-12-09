import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { property_get } from "./property_get.mjs";
import { not } from "./not.mjs";
import { property_equals } from "./property_equals.mjs";
import { app_learn_js_program_trace_value } from "./app_learn_js_program_trace_value.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { text_slice } from "./text_slice.mjs";
import { list_last } from "./list_last.mjs";
import { property_set } from "./property_set.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { list_is } from "./list_is.mjs";
export function app_learn_js_program_trace_assign_key_read(
  target,
  actions,
  code,
  values,
) {
  arguments_assert(arguments, 4);
  ('2026-12-08, at the human\'s asking: the name in the [ ] of what a line gives a value to, as w in counts[w] = 8; and i in a[i] = x;, is read with a step of its own, before the right side, as JavaScript reads it; the line then reads counts["love"] = 8;. target is the left of the =; a [ ] holding anything but a name is left as it was, read without a step');
  ('A line written the shorter way, as counts[w]++, has w read before it is written out the long way, so the long line reads counts["joy"] = counts["joy"] + 1 and holds no name in its [ ] to read here; see ',
    fn_name("app_learn_js_program_trace_property_written_solved"));
  let computed = property_get(target, "computed");
  if (not(computed)) {
    return;
  }
  let key_node = property_get(target, "property");
  let b = property_equals(key_node, "type", "Identifier");
  if (not(b)) {
    return;
  }
  app_learn_js_program_trace_value(key_node, actions, code, values);
  ("2026-12-09: the step is marked with what the [ ] picks from, as counts in counts[w], so the guide says the name is the one in the brackets rather than the expression on the right; see the key_of in ",
    fn_name("app_learn_js_program_trace_property_written_solved"));
  let target_from = property_get(target, "start");
  let object_to = property_path_get_2(target, "object", "end");
  let object_text = text_slice(code, target_from, object_to);
  let step_key = list_last(actions);
  property_set(step_key, "key_of", object_text);
  ("2026-12-09: the [ ] of an array picks an item and of an object a property, so the step says which, for the guide to name it");
  let held = property_get_or(values, object_text, null);
  let value = list_is(held);
  property_set(step_key, "key_picks_item", value);
}
