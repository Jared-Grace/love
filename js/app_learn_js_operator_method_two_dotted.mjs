import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_operators_method_two } from "./app_learn_js_operators_method_two.mjs";
import { app_learn_js_operator_method_two_symbol } from "./app_learn_js_operator_method_two_symbol.mjs";
import { list_find } from "./list_find.mjs";
export function app_learn_js_operator_method_two_dotted(symbol) {
  arguments_assert(arguments, 1);
  ("how the action an expression shape marks with symbol is written in a line, the dot and its name: .slice for the mark of a.slice(1, 3)");
  ("Found by the list of the actions rather than by cutting the brackets off the mark, so the mark's spelling is decided in one place only");
  let names = app_learn_js_operators_method_two();
  function marked_is(method_name) {
    let left = app_learn_js_operator_method_two_symbol(method_name);
    let same = equal(left, symbol);
    return same;
  }
  let method_name = list_find(names, marked_is);
  let dotted = "." + method_name;
  return dotted;
}
