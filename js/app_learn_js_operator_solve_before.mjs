import { app_learn_js_operator_method_none_symbol } from "./app_learn_js_operator_method_none_symbol.mjs";
import { text_upper_to } from "./text_upper_to.mjs";
import { text_lower_to } from "./text_lower_to.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_operators_unary } from "./js_operators_unary.mjs";
import { ceil } from "./ceil.mjs";
import { abs } from "./abs.mjs";
import { negative } from "./negative.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_find_property } from "./list_find_property.mjs";
import { null_not_is_assert_json } from "./null_not_is_assert_json.mjs";
import { property_get } from "./property_get.mjs";
export function app_learn_js_operator_solve_before(symbol, right) {
  arguments_assert(arguments, 2);
  ("what one operator written before a single value works out to: !, true gives false");
  ("The one-sided twin of the step a step-by-step solver takes between two values. A learner pressing the parts of a line one at a time presses these the same way they press the rest, so the pressing needs answering the same way, from the one list that already says what each of these symbols means.");
  ("2026-11-12: Math.ceil and Math.abs are added here rather than to the shared list, which the repo's own rewriting of code reads too, so naming them there would turn every Math.ceil in the repo into something else");
  let shared = js_operators_unary();
  let ceiling = {
    operator: "Math.ceil",
    fn: ceil,
  };
  let absolute = {
    operator: "Math.abs",
    fn: abs,
  };
  ("2026-12-04, for Minus before a name: - before a name is solved here too, added beside the Math ones for the same reason - the shared list is read by the repo's own rewriting of code, where every minus is a subtraction");
  let minus = {
    operator: "-",
    fn: negative,
  };
  ("2026-12-23: c.toUpperCase() and c.toLowerCase() are solved here too, an action with one side, what it acts on, written after it rather than before");
  let upper = {
    operator: app_learn_js_operator_method_none_symbol("toUpperCase"),
    fn: text_upper_to,
  };
  let lower = {
    operator: app_learn_js_operator_method_none_symbol("toLowerCase"),
    fn: text_lower_to,
  };
  let operators = list_concat(shared, [ceiling, absolute, minus, upper, lower]);
  let operator = list_find_property(operators, "operator", symbol);
  null_not_is_assert_json(operator, {
    symbol,
  });
  let fn = property_get(operator, "fn");
  let value = fn(right);
  return value;
}
