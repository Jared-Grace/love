import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { properties_get } from "./properties_get.mjs";
import { list_index_of } from "./list_index_of.mjs";
import { list_slice } from "./list_slice.mjs";
import { property_set } from "./property_set.mjs";
import { property_get } from "./property_get.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { greater_than } from "./greater_than.mjs";
import { text_size } from "./text_size.mjs";
import { add } from "./add.mjs";
export function app_learn_js_object_code_property_from(object, key) {
  arguments_assert(arguments, 2);
  ("where the value of the property named key starts in the object written as code, as ",
    fn_name("js_value_code"),
    ' writes it, { name: "Saul", town: "Tarsus" }: the properties before it written out, less their }, then the comma and space after them when there are any, then the key and its colon and space. The properties before it are the same in the object before and after its value changes, so it starts at the same place in both');
  ("2026-12-08, at the human's asking, for the object lessons stepped through, as ",
    fn_name("app_learn_js_array_code_item_from"),
    " says where an item starts");
  let keys = properties_get(object);
  let index = list_index_of(keys, key);
  let before = {};
  for (let k of list_slice(keys, 0, index)) {
    let value = property_get(object, k);
    property_set(before, k, value);
  }
  let before_code = js_value_code(before);
  let property_from = 2;
  ("the properties before it, less their closing space and }, then a comma and space: the two taken off and the two put back are the same count, so it starts as far in as they are long");
  if (greater_than(index, 0)) {
    property_from = text_size(before_code);
  }
  let left = text_size(key);
  let right = add(left, 2);
  let value_from = add(property_from, right);
  return value_from;
}
