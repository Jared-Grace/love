import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_name_internal_not_assert } from "./property_name_internal_not_assert.mjs";
export function object_property_read(object, key) {
  arguments_assert(arguments, 2);
  ("the value object holds under key, read exactly as JavaScript reads o.key: a key the object has nothing under gives undefined rather than throwing, as ",
    fn_name("object_property_read"),
    " does for an index past the end");
  property_name_internal_not_assert(key);
  let value = object[key];
  return value;
}
