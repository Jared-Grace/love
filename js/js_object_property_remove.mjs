import { arguments_assert } from "./arguments_assert.mjs";
import { list_single } from "./list_single.mjs";
import { js_node_value_get } from "./js_node_value_get.mjs";
import { js_object_expression_property_named_or_null } from "./js_object_expression_property_named_or_null.mjs";
import { assert_json } from "./assert_json.mjs";
import { property_get } from "./property_get.mjs";
import { list_remove } from "./list_remove.mjs";
export function js_object_property_remove(ast, selects, key_name) {
  arguments_assert(arguments, 3);
  ("Takes one entry back out of a record, by the name it is kept under. The undoing of putting one in, which until this had no other half: a record of names, the lesson ids first among them, could only grow, and taking a lesson back out of the course left its entry for a hand edit the safe overwrite refuses.");
  ("It refuses a name the record does not keep rather than doing nothing quietly, since the two look identical afterwards and only one of them was meant.");
  ("It does not ask whether the entry is safe to drop. Whether a stored key has already left the repo is the caller's question, answered before this is run, and the gate over that record is what says so out loud.");
  let node = list_single(selects);
  let record = js_node_value_get(node);
  let found = js_object_expression_property_named_or_null(record, key_name);
  assert_json(found, {
    hint: "this record keeps nothing under that name - would you like to check the spelling?",
    key_name,
  });
  let properties = property_get(record, "properties");
  list_remove(properties, found);
  return found;
}
