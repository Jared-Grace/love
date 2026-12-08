import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_parse } from "./js_parse.mjs";
import { add } from "./add.mjs";
import { list_last } from "./list_last.mjs";
import { text_size } from "./text_size.mjs";
import { list_add } from "./list_add.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { list_get } from "./list_get.mjs";
import { property_get } from "./property_get.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
import { js_visit_types } from "./js_visit_types.mjs";
export function app_learn_js_program_line_statement_start_or_null(lines, i) {
  arguments_assert(arguments, 2);
  ("the line a statement starts on, when line i is a later line of that same statement - let people = [ written over several lines, each object on a line of its own and ]; on the last - and null when line i starts a statement or holds none. A statement holding { } of lines, an if, a loop or a function, is not counted, since a line inside its { } is a statement of its own");
  ("2026-12-08, at the human's asking, for the list-of-objects lessons, where pressing a line inside the list said nothing");
  let code = list_join_newline(lines);
  let ast = js_parse(code);
  let line_starts = [0];
  for (let line of lines) {
    let left = list_last(line_starts);
    let left2 = text_size(line);
    let right = add(left2, 1);
    let next = add(left, right);
    list_add(line_starts, next);
  }
  function line_of(offset) {
    let line_index = 0;
    while (less_than_equal(list_get(line_starts, add(line_index, 1)), offset)) {
      line_index = add(line_index, 1);
    }
    return line_index;
  }
  let found = null;
  function statement_check(v) {
    let node = property_get(v, "node");
    let value = property_get(node, "start");
    let first = line_of(value);
    let left3 = property_get(node, "end");
    let difference = subtract(left3, 1);
    let last = line_of(difference);
    if (less_than(first, i) && less_than_equal(i, last)) {
      found = first;
    }
  }
  js_visit_types(
    ast,
    ["VariableDeclaration", "ExpressionStatement", "ReturnStatement"],
    statement_check,
  );
  return found;
}
