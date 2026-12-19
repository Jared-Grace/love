import { arguments_assert } from "./arguments_assert.mjs";
import { object_copy } from "./object_copy.mjs";
import { property_get } from "./property_get.mjs";
import { js_list_type_nodes } from "./js_list_type_nodes.mjs";
import { app_learn_js_expression_from_js } from "./app_learn_js_expression_from_js.mjs";
import { catch_null } from "./catch_null.mjs";
import { not } from "./not.mjs";
import { null_is } from "./null_is.mjs";
import { subtract } from "./subtract.mjs";
import { equal } from "./equal.mjs";
import { text_slice } from "./text_slice.mjs";
import { app_learn_js_expression_name } from "./app_learn_js_expression_name.mjs";
import { property_set } from "./property_set.mjs";
export function app_learn_js_expression_rights_unread(
  expression,
  slice,
  values,
) {
  arguments_assert(arguments, 3);
  ("values, with every right side of an && or an || in expression that they cannot read added as one name holding nothing, spelled as slice, the code expression was read from, spells it; expression itself is changed to hold that name there");
  ('2026-12-19, at the human\'s asking, whose words were: expecting full interactive solver where they solve each part. A program stops early, so in i < a.length && a[i] === "joy" the right side is never read once i < a.length is false, and the trace holds no value for what is in it. Such a line could not be read into a shape at all, and was asked one question after another on the very steps the lesson is about. The right side now stands in the line as it is written, one piece that is never due');
  ("Innermost first, so in a && (b && c) with b false only c stands unread, and with a false the whole of (b && c) does");
  ("Not picked: giving the names in it their real values, which the trace does not hold since it never read them, and which would put a[i] past the end of the array");
  ("Whether the side truly was never read is not decided here: a line whose left side does not settle it comes to something else than the trace says, and is left asked as before");
  let values_unread = object_copy(values);
  let expression_start = property_get(expression, "start");
  ("the list comes innermost first already: the walk hands a piece over after everything below it");
  let logicals = js_list_type_nodes(expression, "LogicalExpression");
  for (let logical of logicals) {
    let right = property_get(logical, "right");
    function right_read() {
      let shape = app_learn_js_expression_from_js(right, values_unread);
      let r = {
        shape,
      };
      return r;
    }
    let read = catch_null(right_read);
    let b = null_is(read);
    if (not(b)) {
      continue;
    }
    let left = property_get(right, "start");
    let from = subtract(left, expression_start);
    let left2 = property_get(right, "end");
    let to = subtract(left2, expression_start);
    ("the ( ) a right side stands in go with it, so a && (b || c) is still written so");
    while (
      equal(text_slice(slice, subtract(from, 1), from), "(") &&
      equal(text_slice(slice, to, to + 1), ")")
    ) {
      from = subtract(from, 1);
      to = to + 1;
    }
    let written = text_slice(slice, from, to);
    let unread = app_learn_js_expression_name(written, null);
    property_set(values_unread, written, unread);
    property_set(logical, "right", {
      type: "Identifier",
      name: written,
    });
  }
  return values_unread;
}
