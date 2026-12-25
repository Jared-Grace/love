import { greater_than } from "./greater_than.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { app_learn_js_expression_node_before_is } from "./app_learn_js_expression_node_before_is.mjs";
import { app_learn_js_expression_node_pair_is } from "./app_learn_js_expression_node_pair_is.mjs";
import { app_learn_js_expression_value_long_is } from "./app_learn_js_expression_value_long_is.mjs";
import { property_get } from "./property_get.mjs";
import { property_set } from "./property_set.mjs";
import { properties_size } from "./properties_size.mjs";
import { object_copy_assign } from "./object_copy_assign.mjs";
import { list_map_index } from "./list_map_index.mjs";
export function app_learn_js_expression_names_long_kept(item) {
  arguments_assert(arguments, 1);
  ("the same expression shape with every name whose value is long, as ",
    fn_name("app_learn_js_expression_value_long_is"),
    ' says, read already: its value stands in its place, so solving the line and its wrong answers are worked out as they always were, and the node holding it remembers the name under names_kept, so the line is drawn with the name. a.includes("love") is then one press, with a never written out as the long array it holds');
  ("2026-12-25, at the human's asking: if the array is written out small then substitute, otherwise it stays where it's declared. This is how an array read with [ ] already keeps its name, as a[i]");
  ("A name alone, the whole shape, is left a name, since a line that is one name is asked as before. A name in the brackets of an action taking two, as 1, i, is left too: once both are read the two become one list, which keeps no name. Not picked: a name kept as a piece of the shape that is not a node, which every solver and every wrong answer would have to read past");
  let node_is = app_learn_js_expression_node_is(item);
  if (not(node_is) || app_learn_js_expression_name_is(item)) {
    return item;
  }
  let kept = {};
  function side_kept(side, key) {
    if (app_learn_js_expression_name_is(side)) {
      let value = property_get(side, "value");
      if (app_learn_js_expression_value_long_is(value)) {
        let name = property_get(side, "name");
        property_set(kept, key, name);
        return value;
      }
      return side;
    }
    let inner = app_learn_js_expression_names_long_kept(side);
    return inner;
  }
  let sides = {};
  if (app_learn_js_expression_called_is(item)) {
    let inputs = property_get(item, "inputs");
    let inputs_kept = list_map_index(inputs, side_kept);
    property_set(sides, "inputs", inputs_kept);
  } else if (app_learn_js_expression_node_pair_is(item)) {
    let left_pair = property_get(item, "left");
    let value2 = app_learn_js_expression_names_long_kept(left_pair);
    property_set(sides, "left", value2);
    let right_pair = property_get(item, "right");
    let value3 = app_learn_js_expression_names_long_kept(right_pair);
    property_set(sides, "right", value3);
  } else {
    let right = property_get(item, "right");
    let value4 = side_kept(right, "right");
    property_set(sides, "right", value4);
    let before_is = app_learn_js_expression_node_before_is(item);
    if (not(before_is)) {
      let left = property_get(item, "left");
      let value5 = side_kept(left, "left");
      property_set(sides, "left", value5);
    }
  }
  let size = properties_size(kept);
  if (greater_than(size, 0)) {
    property_set(sides, "names_kept", kept);
  }
  let copied = object_copy_assign(item, sides);
  return copied;
}
