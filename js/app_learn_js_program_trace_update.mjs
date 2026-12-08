import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_program_trace_property_key_or_null } from "./app_learn_js_program_trace_property_key_or_null.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
import { error } from "./error.mjs";
import { text_slice } from "./text_slice.mjs";
import { app_learn_js_program_trace_property_written_solved } from "./app_learn_js_program_trace_property_written_solved.mjs";
import { app_learn_js_program_trace_long_way } from "./app_learn_js_program_trace_long_way.mjs";
import { app_learn_js_program_trace_assign } from "./app_learn_js_program_trace_assign.mjs";
export function app_learn_js_program_trace_update(
  expression,
  actions,
  code,
  values,
) {
  arguments_assert(arguments, 4);
  ("2026-10-15, at the human's asking: a++; is the shorter way to write a = a + 1;, and a--; of a = a - 1;, as the lessons on them teach, so they are run as a += 1; is: the name's value is asked for, then what the operator comes to, written into the line in place of the ++ as = and the value, so a++ reads a = 10. Not picked: ++a, which no lesson writes, and which gives a different value when it is used rather than run as a line, so it is refused rather than run as if it were the same");
  let prefix = property_get(expression, "prefix");
  let target = property_get(expression, "argument");
  let target_type2 = property_get(target, "type");
  ("2026-12-08, at the human's asking, for the object lessons stepped through: counts.joy++; and counts[w]++; are counts.joy = counts.joy + 1;, written out the long way with the property as written in place of the name");
  let property_key = app_learn_js_program_trace_property_key_or_null(
    target,
    values,
  );
  let property_is = null_not_is(property_key);
  if (prefix || (not_equal(target_type2, "Identifier") && not(property_is))) {
    error({
      message: "only a name followed by ++ or -- is run here",
      code,
      target_type: target_type2,
    });
  }
  let operator = property_get(expression, "operator");
  let symbol = text_slice(operator, 0, 1);
  ("2026-10-21, at the human's asking: the line is written the long way first, a = a + 1;, and then run as a line written that way is");
  let name = property_is
    ? app_learn_js_program_trace_property_written_solved(
        target,
        actions,
        code,
        values,
      )
    : property_get(target, "name");
  let long = app_learn_js_program_trace_long_way(
    expression,
    name,
    symbol,
    "1",
    actions,
    code,
  );
  let expression_long = property_get(long, "expression");
  let code_long = property_get(long, "code");
  app_learn_js_program_trace_assign(
    expression_long,
    actions,
    code_long,
    values,
  );
}
