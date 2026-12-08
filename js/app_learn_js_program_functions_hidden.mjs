import { property_path_get_2 } from "./property_path_get_2.mjs";
import { property_equals } from "./property_equals.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_parse } from "./js_parse.mjs";
import { property_get } from "./property_get.mjs";
import { list_add } from "./list_add.mjs";
import { js_list_type_nodes } from "./js_list_type_nodes.mjs";
import { not_equal } from "./not_equal.mjs";
import { subtract } from "./subtract.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
export function app_learn_js_program_functions_hidden(code) {
  arguments_assert(arguments, 1);
  ("the indexes of the lines of a program that are drawn out of sight: every line of a function taught before, which is a function declared at the top of the program that is called inside another function and never by the program itself, outside every function");
  ("2026-12-07, at the human's asking: with functions calling functions, the program grew by every function taught before, so only the new function is shown, and the ones from before are opened from a button. The rule is the trace's own: a call inside a function's body of a function the program declares is stepped over, and a call from outside is stepped into, so what is hidden is exactly what is never stepped through. A function declared and never called is not hidden, since the lesson on it is about it never being called.");
  ("Not picked: each lesson naming the functions it hides, which every lesson would have to keep in step with the course, where the program already says which function is new by calling it from outside");
  let ast = js_parse(code);
  let body = property_get(ast, "body");
  let declared = [];
  let called_outside = [];
  let called_inside = [];
  for (let statement of body) {
    let inside = property_equals(statement, "type", "FunctionDeclaration");
    if (inside) {
      list_add(declared, statement);
    }
    for (let call of js_list_type_nodes(statement, "CallExpression")) {
      let callee = property_get(call, "callee");
      let left2 = property_get(callee, "type");
      if (not_equal(left2, "Identifier")) {
        continue;
      }
      let name = property_get(callee, "name");
      list_add(inside ? called_inside : called_outside, name);
    }
  }
  function line_of(offset) {
    let before = code.slice(0, offset);
    let line = subtract(before.split("\n").length, 1);
    return line;
  }
  let hidden = [];
  for (let declaration of declared) {
    let name2 = property_path_get_2(declaration, "id", "name");
    let hide =
      list_includes(called_inside, name2) &&
      not(list_includes(called_outside, name2));
    if (not(hide)) {
      continue;
    }
    let value = property_get(declaration, "start");
    let first = line_of(value);
    let value2 = property_get(declaration, "end");
    let last = line_of(value2);
    let lines = [];
    for (let line2 = first; less_than_equal(line2, last); line2++) {
      list_add(lines, line2);
    }
    list_add(hidden, {
      name: name2,
      lines,
    });
  }
  return hidden;
}
