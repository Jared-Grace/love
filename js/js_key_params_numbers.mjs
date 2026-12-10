import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { js_key_params_where } from "./js_key_params_where.mjs";
export function js_key_params_numbers(ast, reassigned) {
  "2026-12-09, for the learn_js function lessons that take an index, swap(list, i, j): the parameter names that can only ever hold a number, because the function they belong to is only ever called right here, and every call hands a written number to that parameter.";
  "Strict on purpose, since it lets a key through the check that keeps code from reaching the language's machinery. The function is declared once, is not exported, and every other mention of its name is the callee of a call - never handed on, stored or given a new value - so no call can arrive from anywhere this code does not show. Every call passes as many arguments as there are parameters, and in this parameter's place a written number, or a minus sign before one. The parameter is a plain name, bound exactly once in the whole code, counting every parameter and pattern, and never given a new value, so the spelling means this one parameter everywhere.";
  "Not picked: a call passing a name already proven a number, which would have this check trust the other one as well.";
  ("2026-12-10: the search over calls moved into ",
    fn_name("js_key_params_where"),
    ", shared with the rule for words; this keeps only what counts as a written number.");
  function written_number_is(argument) {
    if (equal(argument.type, "Literal")) {
      let is = equal(typeof argument.value, "number");
      return is;
    }
    let is2 =
      equal(argument.type, "UnaryExpression") &&
      equal(argument.operator, "-") &&
      equal(argument.argument.type, "Literal") &&
      equal(typeof argument.argument.value, "number");
    return is2;
  }
  let names = js_key_params_where(ast, reassigned, written_number_is);
  return names;
}
