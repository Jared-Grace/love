import { app_learn_js_operator_method_none_symbol } from "./app_learn_js_operator_method_none_symbol.mjs";
import { app_learn_js_operator_method_two_symbol } from "./app_learn_js_operator_method_two_symbol.mjs";
import { app_learn_js_operators_method_none_symbols } from "./app_learn_js_operators_method_none_symbols.mjs";
import { app_learn_js_operators_method_two_symbols } from "./app_learn_js_operators_method_two_symbols.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_node_type } from "./js_node_type.mjs";
import { equal } from "./equal.mjs";
import { js_unparse } from "./js_unparse.mjs";
import { property_get } from "./property_get.mjs";
import { js_node_type_is } from "./js_node_type_is.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_map_join_separator } from "./list_map_join_separator.mjs";
import { not } from "./not.mjs";
import { list_size_equal } from "./list_size_equal.mjs";
import { app_learn_js_operators_method } from "./app_learn_js_operators_method.mjs";
import { list_get } from "./list_get.mjs";
import { app_learn_js_operators_called_two } from "./app_learn_js_operators_called_two.mjs";
import { js_code_index } from "./js_code_index.mjs";
export function app_learn_js_expression_parsed_meaning(node) {
  arguments_assert(arguments, 1);
  ("what a line of javascript MEANS, once it has been read by a real javascript reader, written in the very same words a shape writes its own meaning in: a pair of brackets round every operator and no spaces anywhere, so Math.floor(14 / 4) * 4 comes out (Math.floor((14/4))*4)");
  ("The second of the two writers. One says what a shape means; this one says what the line that shape printed means, and the line is read here by javascript itself rather than by anything of ours - so a line javascript would take a different way cannot be written out the way we intended it. That is the whole of the check: the two writings are held against each other as plain text.");
  ("The lenient key that already existed reads nearly the same walk and answers a different question. It is built to call two rearrangements of one line the same - a run of numbers added in any order writes out as one key - which is exactly what must NOT be forgiven here, because a printed line that put the sides the other way round is a printed line that lies about its shape. So this walk forgives spacing and nothing else.");
  ("A kind of node no shape of this app can build is written out as a sentence with spaces in it. No shape's meaning ever holds a space, so such a line can never be mistaken for agreement, and the sentence names the kind so a reader sees at once what was found.");
  let type = js_node_type(node);
  let literal_is = equal(type, "Literal");
  if (literal_is) {
    ("a number, a true or a false stands for itself, spelled as it was written");
    let written = js_unparse(node);
    return written;
  }
  let unary_is = equal(type, "UnaryExpression");
  if (unary_is) {
    let symbol = property_get(node, "operator");
    let acted_on = property_get(node, "argument");
    let minus_is = equal(symbol, "-");
    let acted_on_literal_is = js_node_type_is(acted_on, "Literal");
    if (minus_is && acted_on_literal_is) {
      ("a minus standing in front of a plain number is part of how that number is spelled and not an operator anybody presses, so it is kept with the number");
      let negative_spelled = js_unparse(node);
      return negative_spelled;
    }
    let inside = app_learn_js_expression_parsed_meaning(acted_on);
    let one_sided = text_combine_multiple([symbol, "(", inside, ")"]);
    return one_sided;
  }
  let two_sided_types = ["BinaryExpression", "LogicalExpression"];
  let two_sided_is = list_includes(two_sided_types, type);
  if (two_sided_is) {
    let symbol_between = property_get(node, "operator");
    let left = property_get(node, "left");
    let right = property_get(node, "right");
    let left_meaning = app_learn_js_expression_parsed_meaning(left);
    let right_meaning = app_learn_js_expression_parsed_meaning(right);
    let both_sides = text_combine_multiple([
      "(",
      left_meaning,
      symbol_between,
      right_meaning,
      ")",
    ]);
    return both_sides;
  }
  ("2026-11-22: a name means itself, and an array its items by what each means, between square brackets with only a comma between them, as the shape writer spells one");
  if (equal(type, "Identifier")) {
    let name_written = js_unparse(node);
    return name_written;
  }
  if (equal(type, "ArrayExpression")) {
    let elements = property_get(node, "elements");
    let elements_joined = list_map_join_separator(
      elements,
      app_learn_js_expression_parsed_meaning,
      ",",
    );
    let array_meaning = text_combine_multiple(["[", elements_joined, "]"]);
    return array_meaning;
  }
  let call_is = equal(type, "CallExpression");
  if (call_is) {
    ('2026-11-22: an action reached by a dot, as a.includes("joy"), means what it acts on by what that means, then the dot and the action, then what is in its brackets inside brackets of its own - so an array written out before the dot is read as an array, not spelled back as it stands');
    let callee_node = property_get(node, "callee");
    let handed_list = property_get(node, "arguments");
    let dotted_is =
      js_node_type_is(callee_node, "MemberExpression") &&
      not(property_get(callee_node, "computed")) &&
      list_size_equal(handed_list, 1);
    if (dotted_is) {
      let object = property_get(callee_node, "property");
      let action_symbol = "." + property_get(object, "name");
      let list = app_learn_js_operators_method();
      let method_is = list_includes(list, action_symbol);
      if (method_is) {
        let acted_on_node = property_get(callee_node, "object");
        let acted_meaning =
          app_learn_js_expression_parsed_meaning(acted_on_node);
        let node2 = list_get(handed_list, 0);
        let handed_meaning = app_learn_js_expression_parsed_meaning(node2);
        let acted = text_combine_multiple([
          acted_meaning,
          action_symbol,
          "(",
          handed_meaning,
          ")",
        ]);
        return acted;
      }
    }
    ('2026-12-25: an action reached by a dot with nothing in its brackets, as "peace".toUpperCase(), or with two inputs, as "peace".slice(1, 3), means what it acts on, the dot and the action, then what each input means with only a comma between them, inside brackets of its own - as the shape writer spells each');
    let member_called_is =
      js_node_type_is(callee_node, "MemberExpression") &&
      not(property_get(callee_node, "computed"));
    if (member_called_is) {
      let property_node = property_get(callee_node, "property");
      let method_name = property_get(property_node, "name");
      let symbol_none = app_learn_js_operator_method_none_symbol(method_name);
      let symbol_two = app_learn_js_operator_method_two_symbol(method_name);
      let none_is =
        list_size_equal(handed_list, 0) &&
        list_includes(
          app_learn_js_operators_method_none_symbols(),
          symbol_none,
        );
      let two_inputs_is =
        list_size_equal(handed_list, 2) &&
        list_includes(app_learn_js_operators_method_two_symbols(), symbol_two);
      if (none_is || two_inputs_is) {
        let acted_on_node2 = property_get(callee_node, "object");
        let acted_meaning2 =
          app_learn_js_expression_parsed_meaning(acted_on_node2);
        let inputs_joined = list_map_join_separator(
          handed_list,
          app_learn_js_expression_parsed_meaning,
          ",",
        );
        let acted_dotted = text_combine_multiple([
          acted_meaning2,
          ".",
          method_name,
          "(",
          inputs_joined,
          ")",
        ]);
        return acted_dotted;
      }
    }
    let handed = property_get(node, "arguments");
    let one_is = list_size_equal(handed, 1);
    if (one_is) {
      let callee = property_get(node, "callee");
      let name = js_unparse(callee);
      let only = list_get(handed, 0);
      let inside_call = app_learn_js_expression_parsed_meaning(only);
      let called = text_combine_multiple([name, "(", inside_call, ")"]);
      return called;
    }
    ('2026-12-08: a call taking two inputs, as Math.max(2, 7) or Object.hasOwn(counts, "love"), means its first input, its name, then its second, inside one pair of brackets, as the shape writer spells an operator with a side either way of it');
    let two_is = list_size_equal(handed, 2);
    let callee2 = property_get(node, "callee");
    let name2 = js_unparse(callee2);
    let called_two = app_learn_js_operators_called_two();
    if (two_is && list_includes(called_two, name2)) {
      let node3 = list_get(handed, 0);
      let first = app_learn_js_expression_parsed_meaning(node3);
      let node4 = list_get(handed, 1);
      let second = app_learn_js_expression_parsed_meaning(node4);
      let called_both = text_combine_multiple(["(", first, name2, second, ")"]);
      return called_both;
    }
  }
  if (equal(type, "ObjectExpression")) {
    ("2026-12-08: an object written out means itself, written as the shape writer writes one, { joy: 7 }, each property name bare and each value by what it means; the spaces are the ones that writer puts there, so they agree");
    let properties = property_get(node, "properties");
    if (list_size_equal(properties, 0)) {
      let r = "{}";
      return r;
    }
    function property_meaning(property) {
      let key = property_get(property, "key");
      let key_written = js_unparse(key);
      let value_node = property_get(property, "value");
      let value_meaning = app_learn_js_expression_parsed_meaning(value_node);
      let written2 = text_combine_multiple([key_written, ": ", value_meaning]);
      return written2;
    }
    let inside_object = list_map_join_separator(
      properties,
      property_meaning,
      ", ",
    );
    let object_meaning = text_combine_multiple(["{ ", inside_object, " }"]);
    return object_meaning;
  }
  let member_is = equal(type, "MemberExpression");
  if (member_is) {
    ("2026-11-09: an item read by its index means what is read and what the index means inside brackets; a property read by a name, as a.length, means itself as written");
    let computed = property_get(node, "computed");
    if (computed) {
      let held_by = property_get(node, "object");
      let held_by_code = js_unparse(held_by);
      let read = property_get(node, "property");
      let read_meaning = app_learn_js_expression_parsed_meaning(read);
      let indexed = js_code_index(held_by_code, read_meaning);
      return indexed;
    }
    ('2026-12-25: a property read off anything but a name, as { name: "Ruth" }.name or people[1].first, means what it is read off inside brackets, then the dot and the name, as the shape writer spells one; read off a name, as a.length, it still means itself as written');
    let held_by_named = property_get(node, "object");
    let named_is = js_node_type_is(held_by_named, "Identifier");
    if (not(named_is)) {
      let held_meaning = app_learn_js_expression_parsed_meaning(held_by_named);
      let key_node = property_get(node, "property");
      let value = property_get(key_node, "name");
      let read_off = text_combine_multiple(["(", held_meaning, ").", value]);
      return read_off;
    }
    let property_read = js_unparse(node);
    return property_read;
  }
  let strange = text_combine_multiple([
    "a kind of line no shape of this app builds: ",
    type,
  ]);
  return strange;
}
