import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { property_name_internal_not_assert } from "./property_name_internal_not_assert.mjs";
export function property_set_undefined_allowed(object, property_name, value) {
  arguments_assert(arguments, 3);
  (fn_name("property_set"),
    " for a value that may truthfully be undefined, as what a program reads from a property its object does not have is; ",
    fn_name("property_set"),
    " refuses undefined because elsewhere it almost always means something failed to compute");
  property_name_internal_not_assert(property_name);
  object[property_name] = value;
}
