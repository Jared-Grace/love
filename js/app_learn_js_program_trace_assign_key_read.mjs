import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { list_last_or_null } from "./list_last_or_null.mjs";
import { null_is } from "./null_is.mjs";
import { app_learn_js_program_trace_value } from "./app_learn_js_program_trace_value.mjs";
export function app_learn_js_program_trace_assign_key_read(
  target,
  actions,
  code,
  values,
) {
  arguments_assert(arguments, 4);
  ('2026-12-08, at the human\'s asking: the name in the [ ] of what a line gives a value to, as w in counts[w] = 8; and i in a[i] = x;, is read with a step of its own, before the right side, as JavaScript reads it; the line then reads counts["love"] = 8;. target is the left of the =; a [ ] holding anything but a name is left as it was, read without a step');
  ("A line written the long way, as counts[w]++ written out as counts[w] = counts[w] + 1, has just been expanded, and is not read here: JavaScript reads w once for counts[w]++, and the long line's right side already reads it. Not picked: reading it in both places, which asks w twice for one ++");
  let computed = property_get(target, "computed");
  if (not(computed)) {
    return;
  }
  let key_node = property_get(target, "property");
  let key_type = property_get(key_node, "type");
  let b = equal(key_type, "Identifier");
  if (not(b)) {
    return;
  }
  let before = list_last_or_null(actions);
  let b2 = null_is(before);
  let expanded = not(b2) && equal(property_get(before, "kind"), "expand");
  if (expanded) {
    return;
  }
  app_learn_js_program_trace_value(key_node, actions, code, values);
}
