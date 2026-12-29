import { fn_name } from "./fn_name.mjs";
import { property_exists_not } from "./property_exists_not.mjs";
import { app_learn_js_operators_method_none_symbols } from "./app_learn_js_operators_method_none_symbols.mjs";
import { app_learn_js_operators_method_two_symbols } from "./app_learn_js_operators_method_two_symbols.mjs";
import { app_learn_js_expression_pair_items } from "./app_learn_js_expression_pair_items.mjs";
import { app_learn_js_operator_method_two_dotted } from "./app_learn_js_operator_method_two_dotted.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_is } from "./list_is.mjs";
import { list_map_join_separator } from "./list_map_join_separator.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { not } from "./not.mjs";
import { app_learn_js_expression_value_code } from "./app_learn_js_expression_value_code.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_expression_node_index_is } from "./app_learn_js_expression_node_index_is.mjs";
import { js_code_index } from "./js_code_index.mjs";
import { app_learn_js_expression_node_property_is } from "./app_learn_js_expression_node_property_is.mjs";
import { app_learn_js_expression_node_before_is } from "./app_learn_js_expression_node_before_is.mjs";
import { app_learn_js_operators_method } from "./app_learn_js_operators_method.mjs";
import { list_includes } from "./list_includes.mjs";
export function app_learn_js_expression_meaning(item) {
  arguments_assert(arguments, 1);
  ("what a shape MEANS, written out with a pair of brackets round every single operator and nothing at all left to the reader: the shape printed as Math.floor(14 / 4) * 4 comes out (Math.floor((14/4))*4)");
  ("Nobody reads this. It exists to be held against the same sentence read out of the LINE the shape printed as, and two things that are equal as text are the same shape - so the comparison needs no walk of its own and cannot quietly pass a pair of shapes it failed to look inside.");
  ("Brackets everywhere rather than only where they are needed, because deciding where they are needed is exactly the thing being checked. A writing that left them out wherever the strengths make them unnecessary would agree with a line that dropped a pair it needed, which is the one fault this was built to find.");
  ("No spaces anywhere, for the same reason: how a line is spaced is how it is spelled, not what it means, and a check that failed on a space would go red on a day nothing was wrong.");
  ('2026-11-22: an array means its items, each by what it means, between square brackets with only a comma between them, as ["love","joy"] - spelled as the line reader below spells one, with no spaces');
  if (list_is(item)) {
    let items_joined = list_map_join_separator(
      item,
      app_learn_js_expression_meaning,
      ",",
    );
    let array_meaning = text_combine_multiple(["[", items_joined, "]"]);
    return array_meaning;
  }
  let node_is = app_learn_js_expression_node_is(item);
  if (not(node_is)) {
    ("a value is already the whole of what it means");
    let text = app_learn_js_expression_value_code(item);
    return text;
  }
  ("2026-11-09: a name still to be read means itself, as a.length does, and an item read by its index means the array's name and what the index means inside brackets - the array lessons' two pieces, spelled as the line spells them");
  if (app_learn_js_expression_name_is(item)) {
    let name = property_get(item, "name");
    return name;
  }
  let symbol = property_get(item, "operator");
  let right = property_get(item, "right");
  let right_meaning = app_learn_js_expression_meaning(right);
  if (app_learn_js_expression_node_index_is(item)) {
    ("2026-12-29: an array that is a step of its own, as ",
      fn_name("app_learn_js_expression_node_index_read"),
      " makes one, means what it means, in brackets as a property's object does");
    if (property_exists_not(item, "name")) {
      let array_read = property_get(item, "left");
      let array_meaning = app_learn_js_expression_meaning(array_read);
      let array_bracketed = text_combine_multiple(["(", array_meaning, ")"]);
      let indexed_read = js_code_index(array_bracketed, right_meaning);
      return indexed_read;
    }
    let array_name = property_get(item, "name");
    let indexed = js_code_index(array_name, right_meaning);
    return indexed;
  }
  if (app_learn_js_expression_node_property_is(item)) {
    ("2026-12-08: a property read by its name means what the object means, then the dot and the name, as (people[1]).first");
    let object_read = property_get(item, "left");
    let object_meaning = app_learn_js_expression_meaning(object_read);
    let key_read = property_get(item, "right");
    let property_meaning = text_combine_multiple([
      "(",
      object_meaning,
      ")",
      symbol,
      key_read,
    ]);
    return property_meaning;
  }
  let before_is = app_learn_js_expression_node_before_is(item);
  if (before_is) {
    ('2026-12-25: an action with nothing in its brackets, as .toUpperCase(), means what it acts on, then the action as it is written, as "peace".toUpperCase() - the way an action taking one input is written below, without its input');
    let methods_none = app_learn_js_operators_method_none_symbols();
    if (list_includes(methods_none, symbol)) {
      let acted_none = text_combine_multiple([right_meaning, symbol]);
      return acted_none;
    }
    let one_sided = text_combine_multiple([symbol, "(", right_meaning, ")"]);
    return one_sided;
  }
  let left = property_get(item, "left");
  let left_meaning = app_learn_js_expression_meaning(left);
  ("2026-11-22: an action reached by a dot means what it acts on, then the dot and the action, then what is in its brackets inside brackets of its own, as a.slice((1+1)) - the way Math.floor((14/4)) is written above, so a pair a line needs round the inside is never forgiven");
  ('2026-12-25: an action taking two inputs, as .slice(1, 3), means what it acts on, then the dot and the action, then what each input means with only a comma between them, inside brackets of its own, as "peace".slice(1,(1+2)). The two inputs mean the same whether they are still a pair to press or already pressed into a list, since either way they are what the brackets hold');
  let methods_two = app_learn_js_operators_method_two_symbols();
  if (list_includes(methods_two, symbol)) {
    let inputs_two = app_learn_js_expression_pair_items(right);
    let inputs_joined = list_map_join_separator(
      inputs_two,
      app_learn_js_expression_meaning,
      ",",
    );
    let dotted = app_learn_js_operator_method_two_dotted(symbol);
    let acted_two = text_combine_multiple([
      left_meaning,
      dotted,
      "(",
      inputs_joined,
      ")",
    ]);
    return acted_two;
  }
  let list = app_learn_js_operators_method();
  let method_is = list_includes(list, symbol);
  if (method_is) {
    let acted = text_combine_multiple([
      left_meaning,
      symbol,
      "(",
      right_meaning,
      ")",
    ]);
    return acted;
  }
  let both_sides = text_combine_multiple([
    "(",
    left_meaning,
    symbol,
    right_meaning,
    ")",
  ]);
  return both_sides;
}
