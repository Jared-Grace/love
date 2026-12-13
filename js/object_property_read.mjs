import { arguments_assert } from "./arguments_assert.mjs";
import { property_name_internal_not_assert } from "./property_name_internal_not_assert.mjs";
export function object_property_read(object, key) {
  arguments_assert(arguments, 2);
  ("the value object holds under key, read exactly as JavaScript reads o.key or a[i]: a key the object has nothing under gives undefined rather than throwing, and so does an index past either end of an array, so a lesson can step through a[3] on a three-item array and land where JavaScript does");
  ("2026-12-13: this also reads an item by its index. The index read was written apart from it with the same steps, and the duplicates gate held learn_js back for it; an index is a property name of the array to JavaScript, so it is one idea. Not picked: keeping the index read's name, because it says list at the property callers; marking the pair as alike on purpose, because collapsing them is not a bug");
  property_name_internal_not_assert(key);
  let value = object[key];
  return value;
}
