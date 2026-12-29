import { property_exists_not } from "./property_exists_not.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_learn_js_expression_name_kept_is } from "./app_learn_js_expression_name_kept_is.mjs";
import { app_learn_js_expression_names_kept_drawn } from "./app_learn_js_expression_names_kept_drawn.mjs";
import { equal } from "./equal.mjs";
import { app_learn_js_operators_method_none_symbols } from "./app_learn_js_operators_method_none_symbols.mjs";
import { app_learn_js_expression_node_pair_is } from "./app_learn_js_expression_node_pair_is.mjs";
import { app_learn_js_expression_pair_items } from "./app_learn_js_expression_pair_items.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_operators_method_two_symbols } from "./app_learn_js_operators_method_two_symbols.mjs";
import { app_learn_js_operator_method_two_dotted } from "./app_learn_js_operator_method_two_dotted.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { not } from "./not.mjs";
import { app_learn_js_expression_value_code } from "./app_learn_js_expression_value_code.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { property_list_map } from "./property_list_map.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { js_code_called } from "./js_code_called.mjs";
import { app_learn_js_expression_node_index_is } from "./app_learn_js_expression_node_index_is.mjs";
import { js_code_index } from "./js_code_index.mjs";
import { app_learn_js_expression_node_property_is } from "./app_learn_js_expression_node_property_is.mjs";
import { app_learn_js_operator_rank } from "./app_learn_js_operator_rank.mjs";
import { app_learn_js_expression_side_code } from "./app_learn_js_expression_side_code.mjs";
import { app_learn_js_expression_node_before_is } from "./app_learn_js_expression_node_before_is.mjs";
import { app_learn_js_operator_called_is } from "./app_learn_js_operator_called_is.mjs";
import { app_learn_js_operator_code_before } from "./app_learn_js_operator_code_before.mjs";
import { app_learn_js_operators_method } from "./app_learn_js_operators_method.mjs";
import { list_includes } from "./list_includes.mjs";
import { app_learn_js_operators_called_two } from "./app_learn_js_operators_called_two.mjs";
import { app_learn_js_operator_rank_least_left } from "./app_learn_js_operator_rank_least_left.mjs";
import { app_learn_js_operator_rank_least_right } from "./app_learn_js_operator_rank_least_right.mjs";
import { app_learn_js_operator_code } from "./app_learn_js_operator_code.mjs";
export function app_learn_js_expression_code(item) {
  arguments_assert(arguments, 1);
  ("the code a learner reads for a whole expression shape: the shape for 1 + 2 * 3 prints as 1 + 2 * 3, and the shape for (1 + 2) * 3 prints with its parentheses");
  ("Parentheses are worked out rather than remembered. The shape says which operator holds which, so a parenthesis is needed exactly where leaving it out would let a reader take the parts in a different order - and that is a question the ranks answer. Remembering instead which parentheses were typed would let a shape print as a line that does not mean it.");
  if (app_learn_js_expression_name_kept_is(item)) {
    let name_kept = property_get(item, "name");
    return name_kept;
  }
  let drawn = app_learn_js_expression_names_kept_drawn(item);
  let b = equal(drawn, item);
  if (not(b)) {
    let code_drawn = app_learn_js_expression_code(drawn);
    return code_drawn;
  }
  let node_is = app_learn_js_expression_node_is(item);
  if (not(node_is)) {
    let text = app_learn_js_expression_value_code(item);
    return text;
  }
  ("2026-10-17: a name not yet read is written as the name, the way the line was typed");
  if (app_learn_js_expression_name_is(item)) {
    let name = property_get(item, "name");
    return name;
  }
  if (app_learn_js_expression_called_is(item)) {
    let function_name = property_get(item, "operator");
    let input_codes = property_list_map(
      item,
      "inputs",
      app_learn_js_expression_code,
    );
    let inputs_code = list_join_comma_space(input_codes);
    let called_code = js_code_called(function_name, inputs_code);
    return called_code;
  }
  let index_read_is =
    app_learn_js_expression_node_index_is(item) &&
    property_exists_not(item, "name");
  if (index_read_is) {
    ("2026-12-29: an item read off an array that is a step of its own, as ",
      fn_name("app_learn_js_expression_node_index_read"),
      " makes one, is written as the array as it stands, a or [7, 8], then the index in brackets");
    let symbol_index = property_get(item, "operator");
    let rank_index = app_learn_js_operator_rank(symbol_index);
    let array_read = property_get(item, "left");
    let array_code = app_learn_js_expression_side_code(array_read, rank_index);
    let index_read = property_get(item, "right");
    let index_read_code = app_learn_js_expression_code(index_read);
    let indexed_read = js_code_index(array_code, index_read_code);
    return indexed_read;
  }
  if (app_learn_js_expression_node_index_is(item)) {
    ("2026-11-09: an item read by its index is written with the array's name and the index inside its brackets, which gather the index whatever it holds");
    let array_name = property_get(item, "name");
    let index = property_get(item, "right");
    let index_code = app_learn_js_expression_code(index);
    let indexed = js_code_index(array_name, index_code);
    return indexed;
  }
  let symbol = property_get(item, "operator");
  if (app_learn_js_expression_node_property_is(item)) {
    ("2026-12-08: a property read by its name is written as the object, gathered only if something weaker stands there, then the dot and the name joined to it, as people[1].first is");
    let rank_property = app_learn_js_operator_rank(symbol);
    let object_read = property_get(item, "left");
    let object_code = app_learn_js_expression_side_code(
      object_read,
      rank_property,
    );
    let key_read = property_get(item, "right");
    let property_code = object_code + symbol + key_read;
    return property_code;
  }
  let before_is = app_learn_js_expression_node_before_is(item);
  if (before_is) {
    ("a one-sided operator asks its single side for its own strength rather than one above it: !!true needs no parentheses because the second ! is worked out first anyway, while !(3 < 5) does");
    let acted_on = property_get(item, "right");
    let called = app_learn_js_operator_called_is(symbol);
    if (called) {
      ("an operator spelled as a name with brackets keeps them round whatever is inside, so it is never asked whether the inside needs gathering: after the division in Math.floor(14 / 4) has been worked out the line reads Math.floor(3.5), where a gathering would have left Math.floor3.5");
      let inside_code = app_learn_js_expression_code(acted_on);
      let code_called = js_code_called(symbol, inside_code);
      return code_called;
    }
    let rank = app_learn_js_operator_rank(symbol);
    let acted_on_code = app_learn_js_expression_side_code(acted_on, rank);
    let methods_none = app_learn_js_operators_method_none_symbols();
    if (list_includes(methods_none, symbol)) {
      ("2026-12-23: an action with nothing in its brackets, as .toUpperCase(), is written after what it acts on");
      let code_after = acted_on_code + symbol;
      return code_after;
    }
    let code_before = app_learn_js_operator_code_before(symbol, acted_on_code);
    return code_before;
  }
  ("each side asks for the strength it has to reach, and the two sides do not ask for the same one: the side an operator works out LAST has to be gathered when it holds an operator of equal strength, because otherwise a reader takes the line the other way round. 8 / 4 / 2 is not 8 / (4 / 2), while nothing on the left of a divide ever needs that - and a power is the other way round, so (2 ** 3) ** 2 keeps its marks and 2 ** 3 ** 2 needs none.");
  ('2026-11-14: a.indexOf("joy") is written the same way');
  let methods = app_learn_js_operators_method();
  if (list_includes(methods, symbol)) {
    ('2026-11-13: "obey".includes("e"): the string, gathered only if something weaker stands there, then .includes, then the piece whole in its brackets');
    let rank_includes = app_learn_js_operator_rank(symbol);
    let held = property_get(item, "left");
    let held_code = app_learn_js_expression_side_code(held, rank_includes);
    let part = property_get(item, "right");
    let part_code = app_learn_js_expression_code(part);
    let code_includes = js_code_called(held_code + symbol, part_code);
    return code_includes;
  }
  let called_two = app_learn_js_operators_called_two();
  if (list_includes(called_two, symbol)) {
    ("Math.max(t, 10): the name, then both things in its brackets, a comma between, each whole since the brackets and the comma already keep them apart");
    let item2 = property_get(item, "left");
    let first_code = app_learn_js_expression_code(item2);
    let item3 = property_get(item, "right");
    let second_code = app_learn_js_expression_code(item3);
    let both_code = first_code + ", " + second_code;
    let code_called_two = js_code_called(symbol, both_code);
    return code_called_two;
  }
  ("2026-12-22: s.slice(i, i + 1): what it acts on, gathered only if something weaker stands there, then .slice, then its two inputs in its brackets, a comma between, each whole since the brackets and the comma keep them apart; the two inputs still to be worked out are written the same way, with no brackets of their own");
  if (app_learn_js_expression_node_pair_is(item)) {
    let list = app_learn_js_expression_pair_items(item);
    let pair_codes = list_map(list, app_learn_js_expression_code);
    let pair_code = list_join_comma_space(pair_codes);
    return pair_code;
  }
  let methods_two = app_learn_js_operators_method_two_symbols();
  if (list_includes(methods_two, symbol)) {
    let rank_two = app_learn_js_operator_rank(symbol);
    let held_two = property_get(item, "left");
    let held_two_code = app_learn_js_expression_side_code(held_two, rank_two);
    let inputs_two = property_get(item, "right");
    let list2 = app_learn_js_expression_pair_items(inputs_two);
    let input_two_codes = list_map(list2, app_learn_js_expression_code);
    let inputs_two_code = list_join_comma_space(input_two_codes);
    let dotted = app_learn_js_operator_method_two_dotted(symbol);
    let code_two = js_code_called(held_two_code + dotted, inputs_two_code);
    return code_two;
  }
  let rank_left = app_learn_js_operator_rank_least_left(symbol);
  let left = property_get(item, "left");
  let left_code = app_learn_js_expression_side_code(left, rank_left);
  let rank_right = app_learn_js_operator_rank_least_right(symbol);
  let right = property_get(item, "right");
  let right_code = app_learn_js_expression_side_code(right, rank_right);
  let code = app_learn_js_operator_code(left_code, symbol, right_code);
  return code;
}
