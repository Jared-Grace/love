import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_learn_js_operator_index_symbol } from "./app_learn_js_operator_index_symbol.mjs";
export function app_learn_js_expression_node_index_read(array_read, index) {
  arguments_assert(arguments, 2);
  ("reading one item of an array by its index, as one step of an expression shape, with the array a step of its own: array_read is the array's name still to be read, or the array it gave; a[i] while a is [7, 8] is pressed at a, which writes [7, 8] in its place, then at i, then at [7, 8][0], which gives 7");
  ("2026-12-29, at the human's asking, of a[i] in the lesson on adding two arrays item by item: it doesn't substitute [7, 8] for a first? Their rule of 2026-12-25, if the array is written out small then substitute, otherwise it stays where it's declared, had reached a.includes but not a[i]. So a small array is read as JavaScript reads it, the array first. A long one is still read as one press, by ",
    fn_name("app_learn_js_expression_node_index"),
    ", which keeps the name and has no name to read. The two are told apart by that name: this one has none");
  let symbol = app_learn_js_operator_index_symbol();
  let node = {
    left: array_read,
    operator: symbol,
    right: index,
  };
  return node;
}
