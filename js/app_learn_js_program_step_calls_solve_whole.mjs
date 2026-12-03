import { arguments_assert } from "./arguments_assert.mjs";
import { list_copy } from "./list_copy.mjs";
import { property_equals } from "./property_equals.mjs";
import { less_than } from "./less_than.mjs";
import { list_size } from "./list_size.mjs";
import { list_get } from "./list_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { equal } from "./equal.mjs";
import { list_add } from "./list_add.mjs";
import { not } from "./not.mjs";
import { subtract } from "./subtract.mjs";
import { property_get } from "./property_get.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { list_last } from "./list_last.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { null_is } from "./null_is.mjs";
import { greater_than } from "./greater_than.mjs";
import { property_set } from "./property_set.mjs";
import { app_learn_js_expression_name } from "./app_learn_js_expression_name.mjs";
import { text_slice } from "./text_slice.mjs";
import { js_parse_expression } from "./js_parse_expression.mjs";
import { app_learn_js_expression_from_js } from "./app_learn_js_expression_from_js.mjs";
import { app_learn_js_expression_names_apart } from "./app_learn_js_expression_names_apart.mjs";
import { app_learn_js_expression_stops_early_marked } from "./app_learn_js_expression_stops_early_marked.mjs";
import { app_learn_js_expression_calleds } from "./app_learn_js_expression_calleds.mjs";
import { property_exists } from "./property_exists.mjs";
import { catch_null } from "./catch_null.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { list_size_equal } from "./list_size_equal.mjs";
import { app_learn_js_expression_values_number_boolean_is } from "./app_learn_js_expression_values_number_boolean_is.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { app_learn_js_expression_nodes_ready_first } from "./app_learn_js_expression_nodes_ready_first.mjs";
import { list_first } from "./list_first.mjs";
import { app_learn_js_expression_solved } from "./app_learn_js_expression_solved.mjs";
import { json_equal_not } from "./json_equal_not.mjs";
import { app_learn_js_expression_code } from "./app_learn_js_expression_code.mjs";
import { object_copy_assign } from "./object_copy_assign.mjs";
import { object_copy_property_set } from "./object_copy_property_set.mjs";
import { list_set } from "./list_set.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { list_unique } from "./list_unique.mjs";
export function app_learn_js_program_step_calls_solve_whole(code, traced) {
  arguments_assert(arguments, 2);
  ("the trace of a program with each line that has a call and something else to solve, as console.log(f() + g()) has, solved whole: its calls, its names and its operators pressed in the order JavaScript takes them, pressing a call calling it. A line run in parts, before each call and after it, has in each part one action carrying the line as it stands then, which ends at the call");
  ("2026-12-03, at the human's asking, whose words were: eval, then f() and g() and + are choices: f() + g(), and if you choose ...() then it calls it. A call that is all there is to solve, as in console.log(f()), has no order to choose, so it is called straight away as before");
  ("A line is left as the trace gives it wherever its shape cannot be read whole - a string or an array in it, two values side by side - or where pressing it in order would not come to just what the trace says");
  let result = list_copy(traced);
  function calls_is(action) {
    let r = property_equals(action, "kind", "call_function");
    return r;
  }
  function press_is(action) {
    let r2 = property_equals(action, "kind", "evaluate") || calls_is(action);
    return r2;
  }
  function group_parts(group) {
    "the places in the trace of the entries of one line run";
    let parts = [];
    for (let index = 0; less_than(index, list_size(traced)); index++) {
      let entry = list_get(traced, index);
      let left = property_get_or(entry, "group", null);
      if (equal(left, group)) {
        list_add(parts, index);
      }
    }
    return parts;
  }
  function call_value(parts, part) {
    "what the call ending a part gave back, read off the return just before the next part; null when it gave nothing back";
    let next = part + 1;
    let b = list_size(parts);
    let b2 = less_than(next, b);
    if (not(b2)) {
      return null;
    }
    let left2 = list_get(parts, next);
    let index2 = subtract(left2, 1);
    let returning = list_get(traced, index2);
    function lambda(action) {
      let eq = property_equals(action, "kind", "return");
      return eq;
    }
    let list = property_get(returning, "actions");
    let returns = list_filter(list, lambda);
    if (list_empty_is(returns)) {
      return null;
    }
    let object = list_last(returns);
    let value = property_get(object, "value");
    return value;
  }
  function group_solve(group) {
    let parts = group_parts(group);
    let presses = [];
    let values = {};
    let from_least = null;
    let to_most = null;
    let call_values = {};
    for (let part = 0; less_than(part, list_size(parts)); part++) {
      let index3 = list_get(parts, part);
      let entry = list_get(traced, index3);
      let list2 = property_get(entry, "actions");
      let pressed = list_filter(list2, press_is);
      list_add(presses, pressed);
      for (let action of pressed) {
        let from = property_get(action, "from");
        let to = property_get(action, "to");
        let within_short =
          property_equals(action, "kind", "evaluate") &&
          null_not_is(property_get(action, "expression")) &&
          null_not_is(property_get(action, "within"));
        if (
          null_is(from) ||
          within_short ||
          not(equal(property_get_or(action, "lead", ""), ""))
        ) {
          return null;
        }
        from_least =
          null_is(from_least) || less_than(from, from_least)
            ? from
            : from_least;
        to_most = null_is(to_most) || greater_than(to, to_most) ? to : to_most;
        let name = property_get(action, "name");
        ("a call holds no expression, and this is read before it is known whether the press is a call");
        let value3 = property_get_or(action, "expression", null);
        if (calls_is(action)) {
          let value2 = call_value(parts, part);
          property_set(call_values, from, value2);
          property_set(values, name, {
            operator: name,
            inputs: [],
          });
        } else if (null_is(value3)) {
          let value4 = property_get(action, "value");
          let named = app_learn_js_expression_name(name, value4);
          property_set(values, name, named);
        }
      }
    }
    let slice = text_slice(code, from_least, to_most);
    function shape_read() {
      let expression = js_parse_expression(slice);
      let shape = app_learn_js_expression_from_js(expression, values);
      let apart = app_learn_js_expression_names_apart(shape);
      let marked = app_learn_js_expression_stops_early_marked(apart);
      for (let called of app_learn_js_expression_calleds(marked)) {
        let left3 = property_get(called, "start");
        let right = property_get(expression, "start");
        let at = subtract(left3, right) + from_least;
        ("a call the line never reaches gives nothing back, and is never pressed, so any value does for it");
        let given = property_exists(call_values, at)
          ? property_get(call_values, at)
          : 0;
        property_set(called, "value", given);
      }
      return marked;
    }
    let tree = catch_null(shape_read);
    if (null_is(tree)) {
      return null;
    }
    let calleds = app_learn_js_expression_calleds(tree);
    let alone =
      app_learn_js_expression_called_is(tree) && list_size_equal(calleds, 1);
    if (alone || not(app_learn_js_expression_values_number_boolean_is(tree))) {
      return null;
    }
    let current = tree;
    let part_trees = [];
    let part_call_codes = [];
    for (let pressed of presses) {
      list_add(part_trees, current);
      let call_code = null;
      for (let action of pressed) {
        let b3 = app_learn_js_expression_node_is(current);
        if (not(b3)) {
          return null;
        }
        let list3 = app_learn_js_expression_nodes_ready_first(current);
        let first = list_first(list3);
        let called = app_learn_js_expression_called_is(first);
        let right2 = calls_is(action);
        let b4 = equal(called, right2);
        if (not(b4)) {
          return null;
        }
        if (called) {
          let left4 = property_get(first, "operator");
          let right3 = property_get(action, "name");
          let same =
            equal(left4, right3) &&
            property_exists(call_values, property_get(action, "from"));
          if (not(same)) {
            return null;
          }
        } else {
          let value = app_learn_js_expression_solved(first, first);
          let expected = property_get(action, "value");
          if (json_equal_not(value, expected)) {
            return null;
          }
        }
        if (called) {
          call_code = app_learn_js_expression_code(first);
        }
        current = app_learn_js_expression_solved(current, first);
      }
      list_add(part_call_codes, call_code);
    }
    if (app_learn_js_expression_node_is(current)) {
      return null;
    }
    let solved_parts = [];
    for (let part = 0; less_than(part, list_size(parts)); part++) {
      let index4 = list_get(parts, part);
      let entry = list_get(traced, index4);
      let pressed = list_get(presses, part);
      let whole_tree = list_get(part_trees, part);
      let actions = [];
      let placed = list_empty_is(pressed);
      for (let action of property_get(entry, "actions")) {
        let b5 = press_is(action);
        if (not(b5)) {
          list_add(actions, action);
          continue;
        }
        if (not(placed)) {
          placed = true;
          function lambda2(press) {
            let b6 = calls_is(press);
            let n = not(b6);
            return n;
          }
          let evaluates = list_filter(pressed, lambda2);
          let last = list_last(pressed);
          let call_ends = calls_is(last);
          let whole = app_learn_js_expression_code(whole_tree);
          let solving = {
            kind: "evaluate",
            name: whole,
            whole,
            value: call_ends ? null : current,
            whole_value: current,
            from: from_least,
            to: to_most,
            expression: whole_tree,
            within: null,
            lead: "",
            tree: whole_tree,
            calls: true,
            call: call_ends ? list_last(pressed) : null,
            parts: evaluates,
          };
          if (call_ends) {
            let value5 = list_get(part_call_codes, part);
            property_set(solving, "call_code", value5);
          }
          if (greater_than(part, 0)) {
            property_set(solving, "continues", true);
          }
          list_add(actions, solving);
        }
        if (calls_is(action)) {
          let continued = object_copy_assign(action, {
            continues: true,
          });
          list_add(actions, continued);
        }
      }
      list_add(solved_parts, actions);
    }
    for (let part = 0; less_than(part, list_size(parts)); part++) {
      let index = list_get(parts, part);
      let entry = list_get(traced, index);
      let value6 = list_get(solved_parts, part);
      let solved_entry = object_copy_property_set(entry, "actions", value6);
      list_set(result, index, solved_entry);
    }
    return null;
  }
  function lambda3(entry) {
    let value7 = property_get_or(entry, "group", null);
    let nn = null_not_is(value7);
    return nn;
  }
  let grouped = list_filter(traced, lambda3);
  let list4 = list_map_property(grouped, "group");
  let groups = list_unique(list4);
  for (let group of groups) {
    group_solve(group);
  }
  return result;
}
