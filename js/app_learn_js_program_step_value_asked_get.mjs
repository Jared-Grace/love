import { arguments_assert } from "./arguments_assert.mjs";
import { js_parse } from "./js_parse.mjs";
import { js_list_type } from "./js_list_type.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { not } from "./not.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
export function app_learn_js_program_step_value_asked_get(code) {
  arguments_assert(arguments, 1);
  ("which parts of a line pressed in order, in the program code stepped through, still ask what they come to once pressed: given a part, true when its value is asked and false when it is filled in by itself");
  ("2026-12-05, at the human's asking, the human choosing A: you still choose every piece, and only the easy values fill in. In a program that declares a function, a name read or an operator worked out is filled in once pressed, since those were learned long before; only a call asks what it gave back, the one new thing these lessons teach. The order is still chosen, and a wrong press is still refused");
  ("Read off the program rather than handed in by a lesson: a program declares a function only from the function lessons on, so every lesson before them asks every value as it did, and every line of one program is asked alike");
  ("Not picked: a switch each lesson hands in, which would have been threaded through every lesson that steps a program, a dozen of them. Not picked: filling in only on a line holding a call, which would ask n in return n * 2 and fill it in two lines later in return double(n) + 1. Not picked, B: the app solving the easy parts by itself, which leaves nothing to choose but the call");
  let ast = js_parse(code);
  let declared = js_list_type(ast, "FunctionDeclaration");
  let fills = list_empty_not_is(declared);
  function value_asked_is(node) {
    let asked = not(fills) || app_learn_js_expression_called_is(node);
    return asked;
  }
  return value_asked_is;
}
