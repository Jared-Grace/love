import { object_property_names } from "./object_property_names.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_is } from "./list_is.mjs";
import { null_is } from "./null_is.mjs";
import { object_is } from "./object_is.mjs";
import { equal } from "./equal.mjs";
import { property_get } from "./property_get.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_program_trace_calls_replaced(node, returned) {
  arguments_assert(arguments, 2);
  ("a copy of a line's node, each call in returned written there as the value it gave back, standing where the call stands in the code and marked returned; returned holds each call's node and its value. The node itself is left as it is, so a line run again calls again");
  function copy(part) {
    if (list_is(part)) {
      let items = part.map(copy);
      return items;
    }
    let plain = null_is(part) || not(object_is(part));
    if (plain) {
      return part;
    }
    for (let pair of returned) {
      let left = property_get(pair, "call");
      if (equal(left, part)) {
        let literal = {
          type: "Literal",
          value: property_get(pair, "value"),
          start: property_get(part, "start"),
          end: property_get(part, "end"),
          returned: true,
        };
        return literal;
      }
    }
    let made = {};
    for (let key of object_property_names(part)) {
      let value2 = property_get(part, key);
      let value3 = copy(value2);
      property_set(made, key, value3);
    }
    return made;
  }
  let copied = copy(node);
  return copied;
}
