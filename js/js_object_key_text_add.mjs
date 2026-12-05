import { arguments_assert } from "./arguments_assert.mjs";
import { list_single } from "./list_single.mjs";
import { js_node_value_get } from "./js_node_value_get.mjs";
import { js_object_expression_property_named_or_null } from "./js_object_expression_property_named_or_null.mjs";
import { not } from "./not.mjs";
import { assert_json } from "./assert_json.mjs";
import { js_identifier_expression } from "./js_identifier_expression.mjs";
import { js_string } from "./js_string.mjs";
import { js_property } from "./js_property.mjs";
import { property_get } from "./property_get.mjs";
import { list_add } from "./list_add.mjs";
export function js_object_key_text_add(ast, selects, key_name, text) {
  "$plain key_name";
  "$plain text";
  "Puts one more written word into a record under a key of its own - the shape every table of sayings per language is, where a language code stands for what that language says.";
  "THE SISTER THAT PUTS A NAME UNDER A KEY could not do this: its value has to be a bare name, and a saying is a written word. Without this, adding a language to such a table was a hand edit every time.";
  "THE KEY HAS TO BE ONE BARE NAME AND THE WORD IS ONLY EVER WRITTEN AS A WORD, so nothing handed in here can become code.";
  "IT REFUSES A KEY THE RECORD ALREADY ANSWERS TO. Writing the same key twice leaves a record where the later entry quietly wins and the earlier one is unreachable, which reads as an addition that worked.";
  arguments_assert(arguments, 4);
  let node = list_single(selects);
  let record = js_node_value_get(node);
  let already = js_object_expression_property_named_or_null(record, key_name);
  let b = not(already);
  assert_json(b, {
    hint: "this record already keeps something under that key — would you like to pick a key it does not answer to yet?",
    key_name,
  });
  let key = js_identifier_expression(key_name);
  let value = js_string(text);
  let property = js_property(key, value);
  let properties = property_get(record, "properties");
  list_add(properties, property);
  return property;
}
