import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_name_kept_mark } from "./app_learn_js_expression_name_kept_mark.mjs";
import { fn_name } from "./fn_name.mjs";
import { object_is } from "./object_is.mjs";
import { property_exists } from "./property_exists.mjs";
export function app_learn_js_expression_name_kept_is(item) {
  arguments_assert(arguments, 1);
  ("whether a part of an expression shape is a name drawn in place of its value, as ",
    fn_name("app_learn_js_expression_name_kept"),
    " makes one");
  let o = object_is(item);
  if (o) {
    let property_name = app_learn_js_expression_name_kept_mark();
    let kept = property_exists(item, property_name);
    return kept;
  }
  return false;
}
