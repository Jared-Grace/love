import { app_learn_js_expression_name_mark } from "./app_learn_js_expression_name_mark.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { object_is } from "./object_is.mjs";
import { property_exists } from "./property_exists.mjs";
export function app_learn_js_expression_name_is(item) {
  arguments_assert(arguments, 1);
  ("whether a part of an expression shape is a name still to be read, as ",
    fn_name("app_learn_js_expression_name"),
    " makes one");
  let o = object_is(item);
  if (o) {
    let property_name = app_learn_js_expression_name_mark();
    let named = property_exists(item, property_name);
    return named;
  }
  return false;
}
