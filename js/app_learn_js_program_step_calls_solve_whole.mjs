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
import { list_last_property } from "./list_last_property.mjs";
import { list_get_property } from "./list_get_property.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { null_is } from "./null_is.mjs";
import { greater_than } from "./greater_than.mjs";
import { property_set } from "./property_set.mjs";
import { app_learn_js_expression_name } from "./app_learn_js_expression_name.mjs";
import { text_slice } from "./text_slice.mjs";
import { app_learn_js_program_step_slice_shape } from "./app_learn_js_program_step_slice_shape.mjs";
import { app_learn_js_expression_stops_early_marked } from "./app_learn_js_expression_stops_early_marked.mjs";
import { catch_null } from "./catch_null.mjs";
import { app_learn_js_expression_calleds } from "./app_learn_js_expression_calleds.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { list_size_equal } from "./list_size_equal.mjs";
import { list_all } from "./list_all.mjs";
import { app_learn_js_expression_values_written_is } from "./app_learn_js_expression_values_written_is.mjs";
import { app_learn_js_expression_object_written_is } from "./app_learn_js_expression_object_written_is.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { app_learn_js_expression_nodes_ready_first } from "./app_learn_js_expression_nodes_ready_first.mjs";
import { list_first } from "./list_first.mjs";
import { property_exists } from "./property_exists.mjs";
import { app_learn_js_expression_solved } from "./app_learn_js_expression_solved.mjs";
import { json_equal_not } from "./json_equal_not.mjs";
import { app_learn_js_expression_code } from "./app_learn_js_expression_code.mjs";
import { list_last } from "./list_last.mjs";
import { object_copy_assign } from "./object_copy_assign.mjs";
import { object_copy_property_set } from "./object_copy_property_set.mjs";
import { list_set } from "./list_set.mjs";
import { list_filter_map_property } from "./list_filter_map_property.mjs";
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
    let value = list_last_property(returns, "value");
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
      let list2 = list_get_property(traced, index3, "actions");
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
      let shape = app_learn_js_program_step_slice_shape(
        slice,
        from_least,
        values,
        call_values,
      );
      let marked = app_learn_js_expression_stops_early_marked(shape);
      return marked;
    }
    let tree = catch_null(shape_read);
    if (null_is(tree)) {
      return null;
    }
    let calleds = app_learn_js_expression_calleds(tree);
    ('2026-12-09, asked through the session writing the function lessons, approved by the human: "On a call line, let the learner press the pieces in order rather than asking in a fixed order", as swap(a, 0, 1); presses a and then the call. So only a call with nothing else to press, as console.log(f()) or hello();, is called straight away. Not picked: every line whose whole is one call, which asked its inputs first in a fixed order');
    let presses_count = 0;
    for (let pressed_part of presses) {
      presses_count = presses_count + list_size(pressed_part);
    }
    let alone =
      app_learn_js_expression_called_is(tree) &&
      list_size_equal(calleds, 1) &&
      equal(presses_count, 1);
    ("2026-12-09: values are checked as the expression lines check them since 2026-12-08, text, arrays and objects written as code, so a call handed an array, as swap(a, 0, 1) is, can be pressed. Not picked: numbers and true or false only, whose reason stopped holding that day");
    ("2026-12-09: a call that is the whole line and gives nothing back, as swap(a, 0, 1); is, has nothing written in its place, so only its inputs need writing");
    let root_gives_nothing =
      app_learn_js_expression_called_is(tree) &&
      null_is(property_get(tree, "value"));
    ("2026-12-09: written as an if, not a ?: choice, because the tidying pass lifted the inputs read out of the choice and so read inputs off f() + 1, which has none, and threw");
    let written_is = false;
    if (root_gives_nothing) {
      let root_inputs = property_get(tree, "inputs");
      written_is = list_all(
        root_inputs,
        app_learn_js_expression_values_written_is,
      );
    } else {
      written_is = app_learn_js_expression_values_written_is(tree);
    }
    ("2026-12-09: a line that would write an object in, as grid_steps(from, to) would write { row: 8, col: 4 }, is asked as before, since it ran past a phone's right edge");
    let object_written = app_learn_js_expression_object_written_is(tree);
    if (alone || not(written_is) || object_written) {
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
        let right = calls_is(action);
        let b4 = equal(called, right);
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
  let list4 = list_filter_map_property(traced, lambda3, "group");
  let groups = list_unique(list4);
  for (let group of groups) {
    group_solve(group);
  }
  return result;
}
