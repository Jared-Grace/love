import { fn_name } from "./fn_name.mjs";
import { js_key_params_arguments } from "./js_key_params_arguments.mjs";
export function js_key_params_where(ast, reassigned, argument_is) {
  "the parameter names whose every value is a written argument that argument_is accepts, because the function they belong to is only ever called right here, and every call hands such an argument to that parameter. Shared by the parameter rules for numbers and for words.";
  "Strict on purpose, since it lets a key through the check that keeps code from reaching the language's machinery. The function is declared once, is not exported, and every other mention of its name is the callee of a call - never handed on, stored or given a new value - so no call can arrive from anywhere this code does not show. Every call passes as many arguments as there are parameters. The parameter is a plain name, bound exactly once in the whole code, counting every parameter and pattern, and never given a new value, so the spelling means this one parameter everywhere.";
  ("2026-12-11: the search over calls moved into ",
    fn_name("js_key_params_arguments"),
    ", which hands back every argument each such parameter is given; this keeps only the parameters whose every argument argument_is accepts.");
  let found = js_key_params_arguments(ast, reassigned);
  let names = new Set();
  for (let [name, given] of found) {
    if (given.every(argument_is)) {
      names.add(name);
    }
  }
  return names;
}
