import { list_is } from "./list_is.mjs";
import { app_learn_js_expression_value_long_is } from "./app_learn_js_expression_value_long_is.mjs";
import { app_learn_js_expression_node_index_read } from "./app_learn_js_expression_node_index_read.mjs";
import { app_learn_js_expression_from_js_literal } from "./app_learn_js_expression_from_js_literal.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { app_learn_js_operator_method_none_symbol } from "./app_learn_js_operator_method_none_symbol.mjs";
import { app_learn_js_operators_method_none_symbols } from "./app_learn_js_operators_method_none_symbols.mjs";
import { app_learn_js_operator_method_two_symbol } from "./app_learn_js_operator_method_two_symbol.mjs";
import { app_learn_js_operators_method_two_symbols } from "./app_learn_js_operators_method_two_symbols.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { app_learn_js_operator_pair_symbol } from "./app_learn_js_operator_pair_symbol.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_node_type } from "./js_node_type.mjs";
import { equal } from "./equal.mjs";
import { property_get } from "./property_get.mjs";
import { js_value_name_built_in_is } from "./js_value_name_built_in_is.mjs";
import { js_value_names } from "./js_value_names.mjs";
import { app_learn_js_expression_node_before } from "./app_learn_js_expression_node_before.mjs";
import { list_includes } from "./list_includes.mjs";
import { app_learn_js_expression_node } from "./app_learn_js_expression_node.mjs";
import { js_unparse } from "./js_unparse.mjs";
import { property_exists } from "./property_exists.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_operator_called_is } from "./app_learn_js_operator_called_is.mjs";
import { list_size_equal } from "./list_size_equal.mjs";
import { list_get } from "./list_get.mjs";
import { app_learn_js_operators_called_two } from "./app_learn_js_operators_called_two.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { app_learn_js_expression_node_index } from "./app_learn_js_expression_node_index.mjs";
import { js_code_length } from "./js_code_length.mjs";
import { list_size } from "./list_size.mjs";
import { app_learn_js_expression_name } from "./app_learn_js_expression_name.mjs";
import { object_is } from "./object_is.mjs";
import { not } from "./not.mjs";
import { app_learn_js_operator_property_symbol } from "./app_learn_js_operator_property_symbol.mjs";
import { error } from "./error.mjs";
import { app_learn_js_operators_method } from "./app_learn_js_operators_method.mjs";
export function app_learn_js_expression_from_js(node, values) {
  arguments_assert(arguments, 2);
  ("the expression shape a line of javascript reads as, once javascript itself has read it, with every name standing as the value values holds for it: a + b * 2, with a 1 and b 3, gives the shape 1 + 3 * 2");
  ("The way into the shape the expression lessons step through, for a line a learner wrote rather than one a lesson built. Stepping a program's line through that shape means a program and an expression lesson take a line apart by one rule, in one order, rather than by two that only happen to agree today.");
  let type = js_node_type(node);
  if (equal(type, "Literal")) {
    let value = property_get(node, "value");
    return value;
  }
  ('2026-12-23, at the human\'s asking, so a.reverse().join("") is pressed rather than asked: a.reverse() is written into the line as the array it gave back, ["e", "p", "o", "h"], and so an array written out of values written out is one value, as a name holding it is. Not picked: an array with something still to work out in it, as [a, b + 1], which no line needs yet and whose items would each want pressing');
  if (equal(type, "ArrayExpression")) {
    let elements = property_get(node, "elements");
    let items = list_map(elements, app_learn_js_expression_from_js_literal);
    return items;
  }
  if (equal(type, "Identifier")) {
    let name = property_get(node, "name");
    ("2026-10-17: NaN, Infinity and undefined stand as the value JavaScript gives them, unless the line's names hold one of them");
    if (js_value_name_built_in_is(values, name)) {
      let built_in = js_value_names();
      let value_built_in = property_get(built_in, name);
      return value_built_in;
    }
    let value_named = property_get(values, name);
    return value_named;
  }
  if (equal(type, "UnaryExpression")) {
    let symbol = property_get(node, "operator");
    let acted_on = property_get(node, "argument");
    let acted_on_shape = app_learn_js_expression_from_js(acted_on, values);
    let minus_spelled_is =
      equal(symbol, "-") && equal(js_node_type(acted_on), "Literal");
    if (minus_spelled_is) {
      ("a minus in front of a plain number is how that number is spelled, not an operator anybody presses");
      let minus_spelled = -acted_on_shape;
      return minus_spelled;
    }
    let before = app_learn_js_expression_node_before(symbol, acted_on_shape);
    return before;
  }
  let two_sided_types = ["BinaryExpression", "LogicalExpression"];
  if (list_includes(two_sided_types, type)) {
    let symbol_between = property_get(node, "operator");
    let node2 = property_get(node, "left");
    let left = app_learn_js_expression_from_js(node2, values);
    let node3 = property_get(node, "right");
    let right = app_learn_js_expression_from_js(node3, values);
    let between = app_learn_js_expression_node(left, symbol_between, right);
    return between;
  }
  if (equal(type, "CallExpression")) {
    let handed = property_get(node, "arguments");
    let ast = property_get(node, "callee");
    let name_called = js_unparse(ast);
    let callee_type = js_node_type(ast);
    let declared_call =
      equal(callee_type, "Identifier") &&
      property_exists(values, name_called) &&
      app_learn_js_expression_called_is(property_get(values, name_called));
    if (declared_call) {
      ("2026-12-03: a call of a function the program declares, which values holds under the function's name as a call with no inputs; where it starts is kept, so whoever asked can say what that one call gave back");
      function input_shape(input) {
        let shape = app_learn_js_expression_from_js(input, values);
        return shape;
      }
      let called_shape = {
        operator: name_called,
        inputs: list_map(handed, input_shape),
        value: null,
        start: property_get(node, "start"),
      };
      return called_shape;
    }
    let called = app_learn_js_operator_called_is(name_called);
    if (called && list_size_equal(handed, 1)) {
      let node4 = list_get(handed, 0);
      let inside = app_learn_js_expression_from_js(node4, values);
      let call = app_learn_js_expression_node_before(name_called, inside);
      return call;
    }
    let called_two = app_learn_js_operators_called_two();
    if (list_includes(called_two, name_called) && list_size_equal(handed, 2)) {
      let node5 = list_get(handed, 0);
      let first = app_learn_js_expression_from_js(node5, values);
      let node6 = list_get(handed, 1);
      let second = app_learn_js_expression_from_js(node6, values);
      let call_two = app_learn_js_expression_node(first, name_called, second);
      return call_two;
    }
    ('2026-12-19, at the human\'s asking, whose words of i < a.length were: expecting full interactive solver where they solve each part. So an action reached by a dot with one input, as b.includes(a[i]) or s.split(" "), is read as the expression lessons already shape one: what it acts on to its left, its input to its right. Before this such a line could not be read, so a program asked b, then i, then a[i], then the answer. Not picked: actions of two inputs, as s.slice(1, 3), whose shape keeps both inputs as one pair of values, with no place for a name still to be read');
    let dotted =
      equal(callee_type, "MemberExpression") &&
      not(property_get(ast, "computed")) &&
      list_size_equal(handed, 1);
    if (dotted) {
      let action_node = property_get(ast, "property");
      let action_symbol = "." + property_get(action_node, "name");
      let methods = app_learn_js_operators_method();
      if (list_includes(methods, action_symbol)) {
        let acted_node = property_get(ast, "object");
        let acted = app_learn_js_expression_from_js(acted_node, values);
        let node7 = list_get(handed, 0);
        let handed_shape = app_learn_js_expression_from_js(node7, values);
        let action = app_learn_js_expression_node(
          acted,
          action_symbol,
          handed_shape,
        );
        return action;
      }
    }
    ("2026-12-22, at the human's asking: an action reached by a dot with two inputs, as s.slice(i, i + sep.length), is read as what it acts on to its left and its two inputs to its right, the pair the expression lessons hand it; while either input is still to be worked out the two stand as a pair of their own, so each is pressed in its turn, left to right, before the action is");
    let dotted_two =
      equal(callee_type, "MemberExpression") &&
      not(property_get(ast, "computed")) &&
      list_size_equal(handed, 2);
    if (dotted_two) {
      let action_node_two = property_get(ast, "property");
      let action_name_two = property_get(action_node_two, "name");
      let symbol_two = app_learn_js_operator_method_two_symbol(action_name_two);
      let methods_two = app_learn_js_operators_method_two_symbols();
      if (list_includes(methods_two, symbol_two)) {
        let acted_node_two = property_get(ast, "object");
        let acted_two = app_learn_js_expression_from_js(acted_node_two, values);
        let first_node = list_get(handed, 0);
        let first_input = app_learn_js_expression_from_js(first_node, values);
        let second_node = list_get(handed, 1);
        let second_input = app_learn_js_expression_from_js(second_node, values);
        let waiting =
          app_learn_js_expression_node_is(first_input) ||
          app_learn_js_expression_node_is(second_input);
        let inputs_two = [first_input, second_input];
        if (waiting) {
          let symbol2 = app_learn_js_operator_pair_symbol();
          inputs_two = app_learn_js_expression_node(
            first_input,
            symbol2,
            second_input,
          );
        }
        let action_two = app_learn_js_expression_node(
          acted_two,
          symbol_two,
          inputs_two,
        );
        return action_two;
      }
    }
    ("2026-12-23, at the human's asking: an action reached by a dot with nothing in its brackets, as c.toUpperCase(), is read as one side, what it acts on, and the action written after it, so it is pressed in its turn as the other actions by a dot are");
    let dotted_none =
      equal(callee_type, "MemberExpression") &&
      not(property_get(ast, "computed")) &&
      list_empty_is(handed);
    if (dotted_none) {
      let action_node_none = property_get(ast, "property");
      let action_name_none = property_get(action_node_none, "name");
      let symbol_none =
        app_learn_js_operator_method_none_symbol(action_name_none);
      let methods_none = app_learn_js_operators_method_none_symbols();
      if (list_includes(methods_none, symbol_none)) {
        let acted_node_none = property_get(ast, "object");
        let acted_none = app_learn_js_expression_from_js(
          acted_node_none,
          values,
        );
        let action_none = app_learn_js_expression_node_before(
          symbol_none,
          acted_none,
        );
        return action_none;
      }
    }
  }
  if (equal(type, "MemberExpression")) {
    ("2026-11-09, at the human's asking: an array's name is kept as it is written, so a.length and a[2] are each one press, and the line never has the whole array written into it. Only an array held by a plain name is read this way, since that is all the array lessons write");
    let held_by = property_get(node, "object");
    let held_by_type = js_node_type(held_by);
    if (equal(held_by_type, "Identifier")) {
      let array_name = property_get(held_by, "name");
      ("2026-12-18, seen by the human in i < a.length of a for stepped through, asked What is 1 < 3? rather than pressed in order: a program's line reads a.length as one name, so values holds it under a.length and may hold no a at all. A property values holds whole is that name, so it is taken before the array is looked for");
      let read_whole = js_unparse(node);
      let b = property_get(node, "computed");
      let whole_is = not(b) && property_exists(values, read_whole);
      if (whole_is) {
        let named_whole = property_get(values, read_whole);
        return named_whole;
      }
      let held = property_get(values, array_name);
      let items = held;
      if (app_learn_js_expression_name_is(held)) {
        items = property_get(held, "value");
      }
      let computed = property_get(node, "computed");
      let read = property_get(node, "property");
      ("2026-12-29, at the human's asking, of a.length and a[i] in the lesson on adding two arrays item by item: it doesn't substitute [7, 8] for a first? So an array written out small, as their rule of 2026-12-25 has it, is read first, as JavaScript reads it - a, then .length or the index - and only a long one keeps its name as one press");
      let array_read_is =
        list_is(items) && not(app_learn_js_expression_value_long_is(items));
      if (computed) {
        let index = app_learn_js_expression_from_js(read, values);
        if (array_read_is) {
          let indexed_read = app_learn_js_expression_node_index_read(
            held,
            index,
          );
          return indexed_read;
        }
        let indexed = app_learn_js_expression_node_index(
          array_name,
          items,
          index,
        );
        return indexed;
      }
      let read_name = property_get(read, "name");
      if (equal(read_name, "length")) {
        if (array_read_is) {
          let property_symbol_length = app_learn_js_operator_property_symbol();
          let length_read = app_learn_js_expression_node(
            held,
            property_symbol_length,
            read_name,
          );
          return length_read;
        }
        let length_code = js_code_length(array_name);
        let size = list_size(items);
        let length = app_learn_js_expression_name(length_code, size);
        return length;
      }
      ('2026-12-10, at the human\'s asking, of counts.joy = counts.joy + 1; in prop_increment, asked "What is counts?" one name at a time: "should user click and choose to solve expression? rather than it ask?" So a property read by its name off an object held by a plain name, as counts.joy, is one name holding that property\'s value, one press, as a.length is, and a line holding it is pressed in the order the learner chooses. Not picked: reading counts first and .joy after, two presses for one idea already taught in prop_bracket; and buttons asking which part is solved first, a second way of choosing beside the one the expression lessons teach');
      if (object_is(items) && property_exists(items, read_name)) {
        ("2026-12-22, at the human's asking, whose words of i < a.length were: expecting full interactive solver where they solve each part, and of p.name on 2026-12-09: should it replace the p first? So a property read off an object held by a plain name, as counts.joy, is two presses, the name and then .joy, as people[1].first already is; a line holding one alone, as console.log(p.name);, is then pressed rather than asked. Not picked: one press for the read, chosen 2026-12-10, which left a lone read asked and taught the . one way in a longer line and another alone");
        let object_read = app_learn_js_expression_from_js(held_by, values);
        let property_symbol_read = app_learn_js_operator_property_symbol();
        let property_read = app_learn_js_expression_node(
          object_read,
          property_symbol_read,
          read_name,
        );
        return property_read;
      }
    }
    ("2026-12-08, at the human's asking: a property read by its name off an item, as .first in people[1].first, is a step of its own after the item is read, the object on its left and the property's name on its right");
    let property_after_item =
      equal(held_by_type, "MemberExpression") &&
      not(property_get(node, "computed"));
    if (property_after_item) {
      let object_shape = app_learn_js_expression_from_js(held_by, values);
      let property_node = property_get(node, "property");
      let key_read = property_get(property_node, "name");
      let property_symbol = app_learn_js_operator_property_symbol();
      let property_read = app_learn_js_expression_node(
        object_shape,
        property_symbol,
        key_read,
      );
      return property_read;
    }
  }
  error(
    "only a value written out, a name, an operator, a call the expression lessons press, or an array's length or item read by its name can become an expression shape: " +
      type,
  );
}
