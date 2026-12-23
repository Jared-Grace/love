import { arguments_assert } from "./arguments_assert.mjs";
import { js_node_type } from "./js_node_type.mjs";
import { property_get } from "./property_get.mjs";
import { list_map } from "./list_map.mjs";
import { error } from "./error.mjs";
import { equal } from "./equal.mjs";
export function app_learn_js_expression_from_js_literal(node) {
  arguments_assert(arguments, 1);
  ('the value node writes out, as "e" or 3 or ["a", "b"], for an item of an array written out in a line; anything with a name or a part still to work out in it throws, so the line is asked as before rather than read wrong');
  let type = js_node_type(node);
  if (equal(type, "ArrayExpression")) {
    let elements = property_get(node, "elements");
    let items = list_map(elements, app_learn_js_expression_from_js_literal);
    return items;
  }
  if (equal(type, "UnaryExpression")) {
    let symbol = property_get(node, "operator");
    let acted_on = property_get(node, "argument");
    let minus_number =
      equal(symbol, "-") && equal(js_node_type(acted_on), "Literal");
    if (minus_number) {
      let number = property_get(acted_on, "value");
      let r = -number;
      return r;
    }
  }
  if (equal(type, "Literal")) {
    let value = property_get(node, "value");
    return value;
  }
  error(
    "only a value written out can be an item of an array written out: " + type,
  );
}
