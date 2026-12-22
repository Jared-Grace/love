import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_operators_method_two } from "./app_learn_js_operators_method_two.mjs";
import { app_learn_js_operator_method_two_symbol } from "./app_learn_js_operator_method_two_symbol.mjs";
import { list_map } from "./list_map.mjs";
export function app_learn_js_operators_method_two_symbols() {
  arguments_assert(arguments, 0);
  ("the marks an expression shape gives the actions reached by a dot that take two things in their brackets: .slice(,), .startsWith(,), and the rest of the actions named by the list of them");
  let names = app_learn_js_operators_method_two();
  function symbol_of(method_name) {
    let symbol = app_learn_js_operator_method_two_symbol(method_name);
    return symbol;
  }
  let symbols = list_map(names, symbol_of);
  return symbols;
}
