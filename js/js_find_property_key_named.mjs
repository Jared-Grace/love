import { arguments_assert } from "./arguments_assert.mjs";
import { js_list_type_nodes } from "./js_list_type_nodes.mjs";
import { js_object_property_key_name_or_null } from "./js_object_property_key_name_or_null.mjs";
import { equal } from "./equal.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_size } from "./list_size.mjs";
import { assert_json } from "./assert_json.mjs";
import { list_single } from "./list_single.mjs";
export function js_find_property_key_named(ast, key_name) {
  "$plain key_name";
  "The one named part of a record anywhere in a file whose key is the name given - so a record kept under a name inside another record, which holds no word of its own to be found by, is reached by the name it is kept under.";
  "IT REFUSES ANYTHING BUT EXACTLY ONE. None means the name is not in the file; two means the file uses it twice and the caller cannot have meant both.";
  arguments_assert(arguments, 2);
  let properties = js_list_type_nodes(ast, "Property");
  function named_is(property) {
    let name = js_object_property_key_name_or_null(property);
    let eq = equal(name, key_name);
    return eq;
  }
  let found = list_filter(properties, named_is);
  let count = list_size(found);
  let one_is = equal(count, 1);
  assert_json(one_is, {
    hint: "exactly one property of that name has to be in the file; none means it is not there and two means the file writes it twice",
    key_name,
    count,
  });
  let property = list_single(found);
  return property;
}
