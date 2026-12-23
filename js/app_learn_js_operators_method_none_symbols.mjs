import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_operators_method_none } from "./app_learn_js_operators_method_none.mjs";
import { app_learn_js_operator_method_none_symbol } from "./app_learn_js_operator_method_none_symbol.mjs";
export function app_learn_js_operators_method_none_symbols() {
  arguments_assert(arguments, 0);
  ("the marks of every action reached by a dot with nothing in its brackets, as .toUpperCase()");
  let names = app_learn_js_operators_method_none();
  let symbols = [];
  for (let method_name of names) {
    let symbol = app_learn_js_operator_method_none_symbol(method_name);
    symbols.push(symbol);
  }
  return symbols;
}
