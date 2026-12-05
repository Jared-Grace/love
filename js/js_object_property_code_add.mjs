import { arguments_assert } from "./arguments_assert.mjs";
import { list_single } from "./list_single.mjs";
import { js_node_value_get } from "./js_node_value_get.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { js_parse_expression } from "./js_parse_expression.mjs";
import { property_get } from "./property_get.mjs";
import { js_object_property_key_name_or_null } from "./js_object_property_key_name_or_null.mjs";
import { js_object_expression_property_named_or_null } from "./js_object_expression_property_named_or_null.mjs";
import { null_is } from "./null_is.mjs";
import { assert_json } from "./assert_json.mjs";
import { list_add } from "./list_add.mjs";
export function js_object_property_code_add(ast, selects, code) {
  arguments_assert(arguments, 3);
  ("puts one more entry into the record selected, written as code - key: value - for a value that is more than one bare name, as a call is; the sister of the one that takes a key and a name, for the entries that one cannot write");
  ("It refuses a key the record already has, for the reason its sister gives: the later entry would quietly win");
  let node = list_single(selects);
  let record = js_node_value_get(node);
  let wrapped = text_combine_multiple(["({", code, "})"]);
  let parsed = js_parse_expression(wrapped);
  let parsed_properties = property_get(parsed, "properties");
  let property = list_single(parsed_properties);
  let key_name = js_object_property_key_name_or_null(property);
  let already = js_object_expression_property_named_or_null(record, key_name);
  let b = null_is(already);
  assert_json(b, {
    hint: "this record already keeps something under that name — would you like to pick a name it does not answer to yet?",
    key_name,
  });
  let properties = property_get(record, "properties");
  list_add(properties, property);
  return property;
}
