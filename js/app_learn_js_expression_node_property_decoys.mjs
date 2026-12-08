import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { object_is } from "./object_is.mjs";
import { object_values } from "./object_values.mjs";
import { list_concat } from "./list_concat.mjs";
import { json_equal_not } from "./json_equal_not.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_unique } from "./list_unique.mjs";
export function app_learn_js_expression_node_property_decoys(node, value) {
  arguments_assert(arguments, 2);
  ('the wrong values offered for reading a property, as .first in { first: "John", last: "Mark" }.first, whose right value is value: the whole object, the slip of stopping before the dot, and every other value the object holds, the slip of reading the wrong name - as an item read by its index is offered the other items');
  let held = property_get(node, "left");
  let others = object_is(held) ? object_values(held) : [];
  let candidates = list_concat([held], others);
  function wrong_is(candidate) {
    let differs = json_equal_not(candidate, value);
    return differs;
  }
  let wrong = list_filter(candidates, wrong_is);
  let unique = list_unique(wrong);
  return unique;
}
