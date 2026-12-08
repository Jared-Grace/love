import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { property_get } from "./property_get.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { not } from "./not.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { object_is } from "./object_is.mjs";
import { text_is } from "./text_is.mjs";
export function app_learn_js_program_trace_property_key_or_null(
  target,
  values,
) {
  arguments_assert(arguments, 2);
  ('the name of the property a line gives a value to, when target is a property of an object a name holds - p.name, p["name"], or counts[w] with w holding a name - and null for anything else, an item of an array included');
  ("2026-12-08, at the human's asking, for the object lessons stepped through. The name in the [ ] is read without a step of its own, as an array's index is when an item is set, since its value already shows on its // line");
  let left = property_get(target, "type");
  let member =
    equal(left, "MemberExpression") &&
    equal(property_path_get_2(target, "object", "type"), "Identifier");
  if (not(member)) {
    return null;
  }
  let object_name = property_path_get_2(target, "object", "name");
  let held = property_get_or(values, object_name, null);
  let b = object_is(held);
  if (not(b)) {
    return null;
  }
  let key_node = property_get(target, "property");
  let key_type = property_get(key_node, "type");
  let b2 = property_get(target, "computed");
  if (not(b2)) {
    let key_plain = property_get(key_node, "name");
    return key_plain;
  }
  if (equal(key_type, "Literal") && text_is(property_get(key_node, "value"))) {
    let key_written = property_get(key_node, "value");
    return key_written;
  }
  if (equal(key_type, "Identifier")) {
    let key_name = property_get(key_node, "name");
    let key_held = property_get(values, key_name);
    if (text_is(key_held)) {
      return key_held;
    }
  }
  return null;
}
