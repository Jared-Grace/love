import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_parse } from "./js_parse.mjs";
import { property_get } from "./property_get.mjs";
import { subtract } from "./subtract.mjs";
import { property_equals } from "./property_equals.mjs";
import { not } from "./not.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { list_add } from "./list_add.mjs";
export function app_learn_js_program_functions_known(known) {
  arguments_assert(arguments, 1);
  ("each function declared in known, the code of the functions taught before that a lesson runs without showing, as its name and the indexes of its lines in known, the shape ",
    fn_name("app_learn_js_program_functions_hidden"),
    " gives, so a magnifying glass can open one");
  ("2026-12-12, at the human's asking: a lesson that hides the functions taught before by leaving them out of its program, rather than by the rule that hides them inside it, gets the same glass, so the reader can still open what is not shown");
  let ast = js_parse(known);
  let body = property_get(ast, "body");
  function line_of(offset) {
    let before = known.slice(0, offset);
    let line = subtract(before.split("\n").length, 1);
    return line;
  }
  let functions = [];
  for (let statement of body) {
    let declared = property_equals(statement, "type", "FunctionDeclaration");
    if (not(declared)) {
      continue;
    }
    let name = property_path_get_2(statement, "id", "name");
    let start = property_get(statement, "start");
    let first = line_of(start);
    let end = property_get(statement, "end");
    let last = line_of(end);
    let lines = [];
    for (let line = first; less_than_equal(line, last); line++) {
      list_add(lines, line);
    }
    list_add(functions, {
      name,
      lines,
    });
  }
  return functions;
}
