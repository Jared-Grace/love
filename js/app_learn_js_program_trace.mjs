import { app_learn_js_program_trace_name_own_function_is } from "./app_learn_js_program_trace_name_own_function_is.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { js_parse } from "./js_parse.mjs";
import { property_set } from "./property_set.mjs";
import { app_learn_js_program_trace_function_value } from "./app_learn_js_program_trace_function_value.mjs";
import { app_learn_js_code_known_prefix } from "./app_learn_js_code_known_prefix.mjs";
import { not_equal } from "./not_equal.mjs";
import { property_get } from "./property_get.mjs";
import { list_add } from "./list_add.mjs";
import { js_visit_type } from "./js_visit_type.mjs";
import { error } from "./error.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { equal } from "./equal.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { property_list_size } from "./property_list_size.mjs";
import { less_than } from "./less_than.mjs";
import { property_exists } from "./property_exists.mjs";
import { list_is } from "./list_is.mjs";
import { list_copy } from "./list_copy.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { list_first } from "./list_first.mjs";
import { properties_get } from "./properties_get.mjs";
import { app_learn_js_program_trace_value } from "./app_learn_js_program_trace_value.mjs";
import { object_copy } from "./object_copy.mjs";
import { list_size } from "./list_size.mjs";
import { list_skip } from "./list_skip.mjs";
import { list_add_if_not_includes } from "./list_add_if_not_includes.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { text_slice } from "./text_slice.mjs";
import { list_size_assert } from "./list_size_assert.mjs";
import { list_get } from "./list_get.mjs";
import { app_learn_js_program_trace_line } from "./app_learn_js_program_trace_line.mjs";
import { app_learn_js_program_trace_line_last } from "./app_learn_js_program_trace_line_last.mjs";
import { null_is } from "./null_is.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { app_learn_js_program_trace_statement } from "./app_learn_js_program_trace_statement.mjs";
import { list_clear } from "./list_clear.mjs";
import { subtract } from "./subtract.mjs";
import { list_pop } from "./list_pop.mjs";
import { property_list_map_property } from "./property_list_map_property.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { list_last } from "./list_last.mjs";
import { property_initialize_list_add } from "./property_initialize_list_add.mjs";
import { object_is } from "./object_is.mjs";
import { property_delete_if_exists } from "./property_delete_if_exists.mjs";
import { list_index_of } from "./list_index_of.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { add } from "./add.mjs";
import { list_size_subtract } from "./list_size_subtract.mjs";
import { list_remove_at_count } from "./list_remove_at_count.mjs";
import { object_replace } from "./object_replace.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_program_trace_calls_inside } from "./app_learn_js_program_trace_calls_inside.mjs";
import { app_learn_js_program_trace_for_start_split_or_null } from "./app_learn_js_program_trace_for_start_split_or_null.mjs";
import { app_learn_js_program_trace_statement_piece } from "./app_learn_js_program_trace_statement_piece.mjs";
import { list_last_or_null } from "./list_last_or_null.mjs";
export function app_learn_js_program_trace(code) {
  arguments_assert(arguments, 1);
  ("every line of a program in the order the computer runs it, each with what running it does, in order: a name declared, an expression evaluated, a value assigned to a name, a value logged to the console. A line is done once its last thing is done. Asked for by the human 2026-10-13, so a learner can do every step of the running themselves before being asked what a program logs.");
  ("A line is the line a statement begins on, and an else if's line is the one its own if begins on. Not picked: counting a line holding only } or } else { as one that runs, since nothing on it is worked out; the computer goes from an if's line straight to the first line of the { ... } it picks.");
  ("A value written out is used as it stands, with nothing to evaluate; a name is evaluated by looking up the value it holds. Anything else stops rather than guessing, so a program this does not answer for is refused where it arrives.");
  let ast = js_parse(code);
  let values = {};
  let trace = [];
  ("2026-11-14, at the human's asking, for the break lesson: a loop goes round by running itself again as the last of the lines its { ... } hands on, so one loop is many runs, each inside the one before. A break stops every run still going until it reaches the first run of the loop it stands in, and the program goes on from there. loops holds the loops running now, innermost last; breaking says a break is on its way out");
  let loops = [];
  let breaking = false;
  ("2026-11-26, at the human's asking, for the function lessons: a function line run is a step of its own, declaring the function, and its body is not run there, so the program goes on below its }. A line calling a function declared above is a step that calls it; the function's own line comes next, where its parameters will be given their values, then its body, then the program goes on after the call. functions holds each function declared so far, by its name. Only a function with no parameters, called alone on its line, is followed so far; anything else stops");
  let functions = {};
  ("2026-12-09, for a function used as a value: function_values holds, by name, the value each declared function's name was given, so a name holding one of them, as f does inside call(f), can be followed back to the function. console is an object whose log is a function, so let log = console.log; reads it as any property is read");
  let function_values = {};
  property_set(values, "console", {
    log: app_learn_js_program_trace_function_value("console.log"),
  });
  ("2026-12-11, at the human's asking, for bubble sort: \"largest_to_end should be taught first, then not shown here\". The functions taught before that the program calls without showing them are declared before it runs, with no step, and every call of one is stepped over: one press, answered with what it gives back or with the arrays it changed. functions_own holds only the program's own, so a line calling only functions taught before is not followed into them. Not picked: putting them above the program and hiding their lines, which would leave every line number and place in the code counted from the hidden lines");
  let known_prefix = app_learn_js_code_known_prefix(code);
  let known_names = [];
  let functions_own = {};
  ("2026-12-11, for map calling each, taught before and not shown, with add written inside map: every function written in the code taught before, its places counted in that code and not in the program's, so one is never taken to be written around a function of the program, as each was taken to be around add, whose f then read each's f, add itself, over and over");
  let known_fns = [];
  ("2026-12-12: what calls stepped over have logged, gathered for the step that calls them; and how many calls stepped over are running now");
  let logs_over = [];
  let calls_over_depth = 0;
  if (not_equal(known_prefix, "")) {
    let known_ast = js_parse(known_prefix);
    function known_fn_add(v) {
      let item7 = property_get(v, "node");
      list_add(known_fns, item7);
    }
    for (let fn_type of [
      "FunctionDeclaration",
      "FunctionExpression",
      "ArrowFunctionExpression",
    ]) {
      js_visit_type(known_ast, fn_type, known_fn_add);
    }
    for (let known_node of property_get(known_ast, "body")) {
      let known_type = property_get(known_node, "type");
      if (not_equal(known_type, "FunctionDeclaration")) {
        error({
          message: "only functions can be taught before and not shown",
          code: known_prefix,
        });
      }
      let known_name = property_path_get_2(known_node, "id", "name");
      property_set(functions, known_name, known_node);
      let known_value = app_learn_js_program_trace_function_value(known_name);
      property_set(function_values, known_name, known_value);
      property_set(values, known_name, known_value);
      list_add(known_names, known_name);
    }
  }
  function known_calls_mark(node) {
    "each call in a line of a function taught before and not shown is stepped over, as a call inside a function's body is";
    function known_call_mark(v) {
      let call = property_get(v, "node");
      let callee = property_get(call, "callee");
      let left8 = property_get(callee, "type");
      let known_is =
        equal(left8, "Identifier") &&
        list_includes(known_names, property_get(callee, "name"));
      if (not(known_is)) {
        return;
      }
      let known_called_name = property_get(callee, "name");
      function over_run(inputs) {
        let value_known = call_over_value(known_called_name, inputs);
        return value_known;
      }
      property_set(call, "over_run", over_run);
    }
    js_visit_type(node, "CallExpression", known_call_mark);
  }
  function known_alone_run(called_name, call_expression, line) {
    "a function taught before and not shown, called alone on its line: its inputs read, then one step calling it, which says each name whose array it changed and what that name holds afterwards";
    function known_run(inputs_known) {
      call_over_run(called_name, inputs_known);
    }
    alone_over_run(called_name, call_expression, line, known_run);
  }
  function method_alone_or_null(statement_each) {
    "JavaScript's own method a call alone on its line makes on a name: forEach for a.forEach(f), sort for a.sort() and a.sort(compare); null for any other line";
    "2026-12-12: handed the whole line and asking its kind itself, since a line that is no expression has no expression to read. Not picked: asking the kind at the caller and reading the expression in a ? :, which the auto pass lifted out of the ? :, so it was read on every let line and threw";
    let statement_type = property_get(statement_each, "type");
    if (not_equal(statement_type, "ExpressionStatement")) {
      return null;
    }
    let expression_each = property_get(statement_each, "expression");
    let left11 = property_get(expression_each, "type");
    let b_call = equal(left11, "CallExpression");
    if (not(b_call)) {
      return null;
    }
    let callee_each = property_get(expression_each, "callee");
    let left12 = property_get(callee_each, "type");
    let member_is =
      equal(left12, "MemberExpression") &&
      not(property_get(callee_each, "computed")) &&
      equal(property_path_get_2(callee_each, "object", "type"), "Identifier");
    if (not(member_is)) {
      return null;
    }
    let method_alone = property_path_get_2(callee_each, "property", "name");
    let inputs_count = property_list_size(expression_each, "arguments");
    if (equal(method_alone, "forEach") && equal(inputs_count, 1)) {
      return method_alone;
    }
    if (equal(method_alone, "sort") && less_than(inputs_count, 2)) {
      return method_alone;
    }
    return null;
  }
  function function_declared_name(f_held) {
    "the name of the function declared in the program that a value is; an error when it is anything else";
    let function_held_is = equal(typeof f_held, "function");
    let name_held = function_held_is ? property_get(f_held, "code") : null;
    let declared_held =
      function_held_is &&
      property_exists(function_values, name_held) &&
      equal(property_get(function_values, name_held), f_held);
    if (not(declared_held)) {
      error({
        message:
          "a function handed to forEach or sort is followed only when it is one the program declares",
        code,
      });
    }
    return name_held;
  }
  function sort_alone_run(expression_sort, line) {
    "2026-12-12, asked through the session writing the function lessons, for JavaScript's own sort: a.sort(); and a.sort(compare); alone on their line are one press each, as a.forEach(f) is - compare read first, then sort run out of sight, compare called out of sight for each two items, and every name holding the array holds it sorted afterwards. Not picked: stepping into compare, against the 2026-12-05 rule that only the new function is stepped through";
    let callee_sort = property_path_get_2(expression_sort, "callee", "object");
    let array_sort = property_get(callee_sort, "name");
    function sort_run(inputs_sort) {
      let items_sort = property_get(values, array_sort);
      let b15 = list_is(items_sort);
      if (not(b15)) {
        error({
          message: "a.sort() is followed only when a holds an array",
          code,
        });
      }
      let sorted = list_copy(items_sort);
      if (list_empty_is(inputs_sort)) {
        sorted.sort();
      } else {
        let first = list_first(inputs_sort);
        let compare_name = function_declared_name(first);
        function compare_over(x, y) {
          let compared = call_over_value(compare_name, [x, y]);
          return compared;
        }
        sorted.sort(compare_over);
      }
      for (let name_sorted of properties_get(values)) {
        let left13 = property_get(values, name_sorted);
        if (equal(left13, items_sort)) {
          property_set(values, name_sorted, sorted);
        }
      }
    }
    alone_over_run("sort", expression_sort, line, sort_run);
  }
  function for_each_alone_run(expression_each, line) {
    "2026-12-12, asked through the session writing the function lessons, for JavaScript's own forEach after the program's own each: a.forEach(f); alone on its line is stepped over as items.map(double) is - f read first, then one press for a.forEach, f run out of sight for each item, and what f logs logged at that press. Not picked: stepping into f for each item, against the 2026-12-05 rule that only the new function is stepped through";
    let callee_object = property_path_get_2(
      expression_each,
      "callee",
      "object",
    );
    let array_each = property_get(callee_object, "name");
    function each_run(inputs_each) {
      let items_each = property_get(values, array_each);
      let b16 = list_is(items_each);
      if (not(b16)) {
        error({
          message: "a.forEach(f) is followed only when a holds an array",
          code,
        });
      }
      let first2 = list_first(inputs_each);
      let name_each = function_declared_name(first2);
      for (let item_each of items_each) {
        call_over_run(name_each, [item_each]);
      }
    }
    alone_over_run("forEach", expression_each, line, each_run);
  }
  function alone_over_run(called_name, call_expression, line, run) {
    "a call stepped over, alone on its line: its inputs read, then one step calling it, which says each name whose array it changed and what that name holds afterwards, and logs what it logged";
    let actions_alone = [];
    let inputs_alone = [];
    for (let arg_alone of property_get(call_expression, "arguments")) {
      let input_alone = app_learn_js_program_trace_value(
        arg_alone,
        actions_alone,
        code,
        values,
      );
      list_add(inputs_alone, input_alone);
    }
    let held_before = object_copy(values);
    let logs_start = list_size(logs_over);
    run(inputs_alone);
    let logs_alone = list_skip(logs_over, logs_start);
    ("each array the call changed is said once, through the name handed in where there is one, else through the first name holding it: every other name holding the same array is written again with it by the step-through, as after a reverse");
    let changes = [];
    let arrays_said = [];
    let names_asked = [];
    for (let arg_named of property_get(call_expression, "arguments")) {
      let left9 = property_get(arg_named, "type");
      if (equal(left9, "Identifier")) {
        let item8 = property_get(arg_named, "name");
        list_add(names_asked, item8);
      }
    }
    for (let name_held of properties_get(values)) {
      list_add_if_not_includes(names_asked, name_held);
    }
    for (let name_changed of names_asked) {
      let held_start = property_get_or(held_before, name_changed, null);
      let held_after = property_get_or(values, name_changed, null);
      let changed_is =
        not_equal(held_start, held_after) &&
        not(list_includes(arrays_said, held_start));
      if (changed_is) {
        list_add(arrays_said, held_start);
        list_add(changes, {
          name: name_changed,
          value: held_after,
        });
      }
    }
    let from_alone = property_get(call_expression, "start");
    let to_alone = property_get(call_expression, "end");
    list_add(actions_alone, {
      kind: "call_over",
      name: called_name,
      text: text_slice(code, from_alone, to_alone),
      from: from_alone,
      to: to_alone,
      changes,
      logs: logs_alone,
    });
    list_add(trace, {
      line,
      actions: actions_alone,
    });
  }
  function function_held_or_null(called_name) {
    "the function declared above that the name holds as a value, as f does once call(hello); has run; null when it holds none";
    let b5 = property_exists(values, called_name);
    if (not(b5)) {
      return null;
    }
    let held = property_get(values, called_name);
    let b6 = equal(typeof held, "function");
    if (not(b6)) {
      return null;
    }
    let held_name = property_get(held, "code");
    let b7 =
      property_exists(function_values, held_name) &&
      equal(property_get(function_values, held_name), held);
    if (not(b7)) {
      return null;
    }
    let declared_held = property_get(functions, held_name);
    return declared_held;
  }
  function function_called_or_null(node) {
    "the function a line calls alone on its line, when it is one declared above; null for any other line";
    let left = property_get(node, "type");
    if (not_equal(left, "ExpressionStatement")) {
      return null;
    }
    let expression = property_get(node, "expression");
    let left2 = property_get(expression, "type");
    if (not_equal(left2, "CallExpression")) {
      return null;
    }
    let callee = property_get(expression, "callee");
    let left3 = property_get(callee, "type");
    if (not_equal(left3, "Identifier")) {
      return null;
    }
    let called_name = property_get(callee, "name");
    let b2 = property_exists(functions, called_name);
    if (not(b2)) {
      let held_declared = function_held_or_null(called_name);
      return held_declared;
    }
    let declared = property_get(functions, called_name);
    return declared;
  }
  function param_actions(called, call_node, call_line, arg_values) {
    "2026-11-27, at the human's asking, for the inputs lessons: the function's own line, pressed as the function called, declares each parameter and assigns it the value its input in the call was solved to, as a let line declares and assigns, the note going above the function's line; the value goes up from the call line, where it now stands solved. Each parameter is declared and assigned in turn, its note a row of its own above the function's line; a parameter that is not a plain name stops";
    let params = property_get(called, "params");
    let args = property_get(call_node, "arguments");
    let count = list_size(params);
    list_size_assert(args, count);
    let actions = [];
    for (let k = 0; less_than(k, count); k++) {
      let param = list_get(params, k);
      let arg = list_get(args, k);
      let param_type = property_get(param, "type");
      if (not_equal(param_type, "Identifier")) {
        error({
          message: "only a parameter that is a plain name is followed so far",
          code,
        });
      }
      let param_name = property_get(param, "name");
      let value = list_get(arg_values, k);
      property_set(values, param_name, value);
      ('2026-12-09, asked through the session writing the function lessons, approved by the human: "A parameter takes ONE step, like a let line." It is declared already holding its value, as a let line is since 2026-12-05, and the value still goes up from the call line, which from_line names. Not picked: a declare holding undefined and then an assign.');
      list_add(actions, {
        kind: "declare",
        name: param_name,
        from: property_get(param, "start"),
        to: property_get(param, "end"),
        value,
        value_from: property_get(arg, "start"),
        value_to: property_get(arg, "end"),
        param: true,
        from_line: call_line,
      });
    }
    return actions;
  }
  function function_statement_run(node) {
    "a function line declared, or a function called and its body run; false for any other line";
    let type = property_get(node, "type");
    let line = app_learn_js_program_trace_line(node, code);
    if (equal(type, "FunctionDeclaration")) {
      let declared_name = property_path_get_2(node, "id", "name");
      property_set(functions, declared_name, node);
      property_set(functions_own, declared_name, node);
      ("2026-12-09, for a function used as a value: declaring a function gives its name the function as a value, as JavaScript does, so call(hello); hands hello on as any name is handed on");
      let function_value =
        app_learn_js_program_trace_function_value(declared_name);
      property_set(function_values, declared_name, function_value);
      property_set(values, declared_name, function_value);
      let entry_define = {
        line,
        actions: [
          {
            kind: "define",
            name: declared_name,
          },
        ],
      };
      ('2026-12-09, the human, asked through the session writing the function lessons: "for declaring a fn, should it highlight the whole fn? and any part of the fn is selectable to declare it?" Yes to both: the declaration is one statement from function down to its }, taken in at once, so it is lit whole and a press on any of its lines chooses it, as a let written over several lines is. Not picked: lighting only its first line, which made the body lines look as if they were waiting to run; the guide line after it already says the body does not run.');
      let define_line_last = app_learn_js_program_trace_line_last(node, code);
      if (less_than(line, define_line_last)) {
        property_set(entry_define, "line_last", define_line_last);
      }
      list_add(trace, entry_define);
      return true;
    }
    let method_alone = method_alone_or_null(node);
    if (equal(method_alone, "forEach")) {
      let value8 = property_get(node, "expression");
      for_each_alone_run(value8, line);
      return true;
    }
    if (equal(method_alone, "sort")) {
      let value9 = property_get(node, "expression");
      sort_alone_run(value9, line);
      return true;
    }
    let called = function_called_or_null(node);
    if (null_is(called)) {
      return false;
    }
    let expression_called = property_get(node, "expression");
    let called_alone_name = property_path_get_2(called, "id", "name");
    if (list_includes(known_names, called_alone_name)) {
      known_alone_run(called_alone_name, expression_called, line);
      return true;
    }
    ('2026-12-09, asked through the session writing the function lessons, approved by the human: "On a call line, let the learner press the pieces in order rather than asking in a fixed order." A call alone on its line is a group of its own, as a line holding calls is, so its inputs and the call can be pressed whole. Not picked: asking its inputs first and then the call, as before');
    let running_alone = {
      actions: [],
      group: list_size(trace),
      called: false,
    };
    let entry_called = call_run(called, expression_called, line, running_alone);
    let returned_alone = property_get(entry_called, "returned");
    if (null_not_is(returned_alone)) {
      error({
        message:
          "a call alone on its line of a function that returns is not followed so far",
        code,
      });
    }
    return true;
  }
  function line_calls_run(node, calls) {
    "2026-12-02, at the human's asking, for return: a line holding calls, as console.log(double(5) + 1); does, runs in parts: the line up to a call, the function's own line, its body up to its return, and then the line goes on, resumed, with what the call returned standing in place of the call. The entries the line itself makes share a group, so what the line does in all can be read off any of them";
    "2026-12-03, at the human's asking: each call runs when JavaScript reaches it, so in 2 * 3 + f() the * is solved before f is called, and in false && f() it is never called. Not picked: every call first, as before, which ran a call JavaScript skips";
    let line = app_learn_js_program_trace_line(node, code);
    let running = {
      actions: [],
      group: list_size(trace),
      called: false,
    };
    for (let call of calls) {
      let name_called = property_path_get_2(call, "callee", "name");
      let called = property_get(functions, name_called);
      function called_run() {
        let ran = call_run(called, call, line, running);
        let returned = property_get(ran, "returned");
        if (null_is(returned)) {
          error({
            message:
              "a call inside a line of a function that does not return is not followed so far",
            code,
          });
        }
        let returned_value = property_get(returned, "value");
        return returned_value;
      }
      property_set(call, "called_run", called_run);
    }
    let running_actions = property_get(running, "actions");
    app_learn_js_program_trace_statement(node, running_actions, code, values);
    let entry_last = {
      line,
      actions: running_actions,
    };
    entry_group_set(entry_last, running);
    list_add(trace, entry_last);
  }
  function entry_group_set(entry_part, running) {
    "a part of a line holding calls joined to the parts before it: resumed when the line has already called a function. A line whose calls never ran is one part, and stands alone";
    let called_before = property_get(running, "called");
    if (called_before) {
      property_set(entry_part, "resumed", true);
      let group = property_get(running, "group");
      property_set(entry_part, "group", group);
    }
  }
  function call_run(called, call_expression, line, running) {
    "a function called, on the given line, and its body run; entry is the entry of the line calling it, and returned is what it returned, or null. running holds the actions of the line since its last call, its group, and whether it has called a function yet";
    let called_name = property_path_get_2(called, "id", "name");
    ("2026-11-27, at the human's asking, for a variable as the input: each input in the call is solved first, as anything solved in a line is, and then the function is called. text is the call as written, so the guide can name it");
    let call_actions = property_get(running, "actions");
    let call_args = property_get(call_expression, "arguments");
    let arg_values = [];
    for (let arg2 of call_args) {
      let arg2_type = property_get(arg2, "type");
      let b3 = property_exists(arg2, "called_run");
      if (
        not(b3) &&
        not_equal(arg2_type, "Literal") &&
        not_equal(arg2_type, "Identifier") &&
        not_equal(arg2_type, "BinaryExpression") &&
        not_equal(arg2_type, "ArrayExpression") &&
        not_equal(arg2_type, "ObjectExpression") &&
        not_equal(arg2_type, "UnaryExpression") &&
        not_equal(arg2_type, "MemberExpression")
      ) {
        ("2026-12-02, at the human's asking, for a sum and an array as the input: a sum is solved in the call as a sum is anywhere, and an array whose items are written out stands as it is written. Asked next: a negative number stands as it is written, and an item of an array is solved in the call as it is anywhere");
        error({
          message:
            "only an input that is a value written out, a name, an operator, an array, an object or an item of an array is followed so far",
          code,
        });
      }
      ("2026-12-25, at the human's asking: a name holding the function of the same name, as double in twice(double, 3), is not asked here either, as it is not in items.map(double)");
      if (app_learn_js_program_trace_name_own_function_is(values, arg2)) {
        let own_name = property_get(arg2, "name");
        let item10 = property_get(values, own_name);
        list_add(arg_values, item10);
        continue;
      }
      let arg_value = app_learn_js_program_trace_value(
        arg2,
        call_actions,
        code,
        values,
      );
      list_add(arg_values, arg_value);
    }
    let from2 = property_get(call_expression, "start");
    let to2 = property_get(call_expression, "end");
    let call_text = text_slice(code, from2, to2);
    list_add(call_actions, {
      kind: "call_function",
      name: called_name,
      text: call_text,
      from: from2,
      to: to2,
    });
    let entry_call = {
      line,
      actions: list_copy(call_actions),
    };
    ("what the line does after the call is the next part's, so it starts again with nothing");
    list_clear(call_actions);
    entry_group_set(entry_call, running);
    let group_running = property_get(running, "group");
    if (null_not_is(group_running)) {
      property_set(entry_call, "group", group_running);
    }
    property_set(running, "called", true);
    list_add(trace, entry_call);
    let inside_from = list_size(trace);
    let function_line = app_learn_js_program_trace_line(called, code);
    let left4 = property_get(called, "end");
    let end_line = app_learn_js_program_trace_line(
      {
        start: subtract(left4, 1),
      },
      code,
    );
    ("2026-12-11, asked through the session writing the function lessons, for sort stepping into swap(list, i, at): every name is held in one table, so swap's list and i took the place of sort's own list and i, and deleting them when swap was over left sort with no i, which its next swap threw on. What the table held before the call is kept, and once the call is over each name the function binds - a parameter or a let in its body - goes back to what it held outside, or goes if it held nothing");
    let values_outside = object_copy(values);
    let hidden = frames_hide(called);
    list_add(frames, {
      fn: called,
      bound: frame_names_bound(called),
      outside: values_outside,
    });
    let entered_actions = param_actions(
      called,
      call_expression,
      line,
      arg_values,
    );
    let entered = {
      line: function_line,
      actions: entered_actions,
      enter: called_name,
      end_line,
    };
    list_add(trace, entered);
    let body = property_path_get_2(called, "body", "body");
    list_add(calls_running, {
      line,
      from: from2,
      to: to2,
      text: call_text,
    });
    calls_over_mark(called);
    statements_run(body);
    list_pop(calls_running);
    let returned_now = returning;
    returning = null;
    ("2026-11-27: the parameters are names only while the call runs, so once the last line it runs is complete their note goes, and the name holds nothing outside the function");
    let param_names = property_list_map_property(called, "params", "name");
    if (list_empty_not_is(param_names)) {
      let last_entry = list_last(trace);
      property_initialize_list_add(last_entry, "leaves", {
        line: function_line,
        names: param_names,
      });
    }
    ("An array handed in and changed inside, as swap changes list, is a new copy by the end, so a name outside that held the array handed in holds the copy: each parameter's array at the start is matched to what it holds at the end. Not picked: putting the table back whole, which would undo the change the function made to the array; and a table per call, which every line that reads a name would have to be changed to look through. Still wrong: a function giving its parameter a whole new array, as list = [1];, would hand that array to the name outside too; no lesson does so yet");
    let arrays_start = [];
    let arrays_end = [];
    for (let k2 = 0; less_than(k2, list_size(param_names)); k2++) {
      let start_value = list_get(arg_values, k2);
      let param_name3 = list_get(param_names, k2);
      let end_value = property_get_or(values, param_name3, null);
      let changeable = list_is(start_value) || object_is(start_value);
      if (changeable && not_equal(start_value, end_value)) {
        list_add(arrays_start, start_value);
        list_add(arrays_end, end_value);
      }
    }
    let names_bound = list_copy(param_names);
    function declared_add(v) {
      let declarator = property_get(v, "node");
      let id = property_get(declarator, "id");
      let left6 = property_get(id, "type");
      if (equal(left6, "Identifier")) {
        let item2 = property_get(id, "name");
        list_add(names_bound, item2);
      }
    }
    let ast2 = property_get(called, "body");
    js_visit_type(ast2, "VariableDeclarator", declared_add);
    for (let name_bound of names_bound) {
      let b9 = property_exists(values_outside, name_bound);
      if (not(b9)) {
        property_delete_if_exists(values, name_bound);
        continue;
      }
      let value_outside = property_get(values_outside, name_bound);
      if (list_includes(arrays_start, value_outside)) {
        let at_start = list_index_of(arrays_start, value_outside);
        value_outside = list_get(arrays_end, at_start);
      }
      property_set(values, name_bound, value_outside);
    }
    list_pop(frames);
    frames_unhide(hidden, arrays_start, arrays_end);
    if (null_is(returned_now)) {
      let after = list_size(trace);
      property_set(returns, after, called_name);
    }
    ("2026-12-02: every line run inside a call whose value comes back notes the line calling it, so that line can stay marked as the one waiting");
    if (null_not_is(returned_now)) {
      for (
        let inside = inside_from;
        less_than(inside, list_size(trace));
        inside++
      ) {
        let entry_inside = list_get(trace, inside);
        property_initialize_list_add(entry_inside, "call_lines", line);
      }
    }
    let r = {
      entry: entry_call,
      returned: returned_now,
    };
    return r;
  }
  ("2026-12-02, for return: calls_running holds the calls whose bodies are running, innermost last; returning holds what a return gives back while it is on its way out of the body, and stops the rest of the body");
  let calls_running = [];
  let returning = null;
  ("2026-12-11, at the human's asking, from the session writing the function lessons, for map built on each: a function reads the names of the function it is written in, not those of the function calling it, as JavaScript does. Every name is held in one table, so while a call runs, frames holds each call running, innermost last, with the names its own function binds and what the table held as it began. On a call, a name bound by a call running whose function is not written around the one called is put back to what it held before that call began, and the table is set back once the call is over. So in function outer(f) { function inner() { console.log(f); } call(inner); }, inner reads outer's f, not call's. Not picked: a table of names per call, each pointing to the one it was written in, which is how JavaScript holds them but would change every place the trace reads a name. Known limit: a function handed out of the call it was written in, and called after that call is over, is not followed, as no lesson does that");
  let frames = [];
  function frame_names_bound(fn_node) {
    "the names a function binds itself: its parameters, and the names its body declares outside any function written inside it";
    let bound = property_list_map_property(fn_node, "params", "name");
    let fn_body = property_get(fn_node, "body");
    let nested = [];
    function nested_add(v) {
      let item3 = property_get(v, "node");
      list_add(nested, item3);
    }
    js_visit_type(fn_body, "FunctionDeclaration", nested_add);
    function inside_nested(node) {
      for (let n of nested) {
        let a = property_get(n, "start");
        let b10 = property_get(node, "start");
        if (
          less_than(a, b10) &&
          less_than_equal(property_get(node, "end"), property_get(n, "end"))
        ) {
          return true;
        }
      }
      return false;
    }
    for (let n of nested) {
      let b11 = inside_nested(n);
      if (not(b11)) {
        let item4 = property_path_get_2(n, "id", "name");
        list_add(bound, item4);
      }
    }
    function own_declared_add(v) {
      let declarator = property_get(v, "node");
      let id = property_get(declarator, "id");
      let left7 = property_get(id, "type");
      if (equal(left7, "Identifier") && not(inside_nested(declarator))) {
        let item5 = property_get(id, "name");
        list_add(bound, item5);
      }
    }
    js_visit_type(fn_body, "VariableDeclarator", own_declared_add);
    return bound;
  }
  function frames_hide(called) {
    "the names a call running binds, whose function is not written around called, put back to what they held before that call began; what they held is returned, to be set back";
    let hidden = {};
    let names_resolved = [];
    ("only the names called itself mentions are put back: another name a call running binds, as map's result while each runs, is left as the table holds it, so a function written inside map that each calls still finds it");
    let names_read = [];
    function name_read_add(v) {
      let object3 = property_get(v, "node");
      let item6 = property_get(object3, "name");
      list_add_if_not_includes(names_read, item6);
    }
    js_visit_type(called, "Identifier", name_read_add);
    for (
      let k = subtract(list_size(frames), 1);
      greater_than_equal(k, 0);
      k--
    ) {
      let frame = list_get(frames, k);
      let frame_fn = property_get(frame, "fn");
      let a2 = property_get(frame_fn, "start");
      let b12 = property_get(called, "start");
      let left10 = list_includes(known_fns, frame_fn);
      let right = list_includes(known_fns, called);
      let same_code = equal(left10, right);
      let around =
        same_code &&
        less_than(a2, b12) &&
        less_than_equal(
          property_get(called, "end"),
          property_get(frame_fn, "end"),
        );
      let outside = property_get(frame, "outside");
      for (let n of property_get(frame, "bound")) {
        if (
          list_includes(names_resolved, n) ||
          not(list_includes(names_read, n))
        ) {
          continue;
        }
        if (around) {
          list_add(names_resolved, n);
          continue;
        }
        let b13 = property_exists(hidden, n);
        if (not(b13)) {
          property_set(hidden, n, {
            had: property_exists(values, n),
            value: property_get_or(values, n, null),
          });
        }
        if (property_exists(outside, n)) {
          let value4 = property_get(outside, n);
          property_set(values, n, value4);
        } else {
          property_delete_if_exists(values, n);
        }
      }
    }
    return hidden;
  }
  function frames_unhide(hidden, arrays_start, arrays_end) {
    "the names frames_hide put back, set to what they held again; an array handed in and changed inside is the changed copy, as for a name outside the call";
    for (let n of properties_get(hidden)) {
      let h = property_get(hidden, n);
      if (property_get(h, "had")) {
        let value_held = property_get(h, "value");
        if (list_includes(arrays_start, value_held)) {
          let at_start = list_index_of(arrays_start, value_held);
          value_held = list_get(arrays_end, at_start);
        }
        property_set(values, n, value_held);
      } else {
        property_delete_if_exists(values, n);
      }
    }
  }
  ("2026-12-05, at the human's asking, for functions calling functions: only the new function is stepped through. A call made inside a function's body is of a function taught before, so it is stepped over - pressed once, as Math.floor is, and answered with the value it gives back - while a call from the program itself, outside every function, is stepped into. Not picked: each lesson naming the functions it steps over, which every lesson would have to keep in step with the course, where the program already says which function is the new one by calling it from outside");
  function calls_over_mark(called) {
    "each call in a function's body of a function the program declares is marked to be stepped over: its value is worked out by running the function out of sight, and nothing it runs is added to the trace";
    let body_node = property_get(called, "body");
    ("2026-12-10, for map: a call of a parameter holding a function, as f(list[i]) is in let value = f(list[i]), is stepped over as a call of the function it holds, found when the call runs, since what f holds is only known then. A call standing alone on its line, as fn(list[i]); in each, is left to be stepped into as before, so it is not marked");
    ("Not picked: stepping into f, which would step through double inside map, a function taught before - against the 2026-12-05 rule that only the new function is stepped through");
    let param_names_over = property_list_map_property(called, "params", "name");
    let alone_calls = [];
    function alone_mark(v) {
      let statement = property_get(v, "node");
      let item = property_get(statement, "expression");
      list_add(alone_calls, item);
    }
    js_visit_type(body_node, "ExpressionStatement", alone_mark);
    function call_mark(v) {
      let call = property_get(v, "node");
      let callee = property_get(call, "callee");
      let callee_type = property_get(callee, "type");
      if (not_equal(callee_type, "Identifier")) {
        return;
      }
      let over_name = property_get(callee, "name");
      let b4 = property_exists(functions, over_name);
      let param_called =
        not(b4) &&
        list_includes(param_names_over, over_name) &&
        not(list_includes(alone_calls, call));
      if (not(b4) && not(param_called)) {
        return;
      }
      function over_run(inputs) {
        let name_run = over_name;
        if (param_called) {
          let held_declared = function_held_or_null(over_name);
          if (null_is(held_declared)) {
            error({
              message:
                "a parameter called inside a function is followed only when it holds a function the program declares",
              code,
            });
          }
          let object2 = property_get(held_declared, "id");
          name_run = property_get(object2, "name");
        }
        let value_over = call_over_value(name_run, inputs);
        return value_over;
      }
      property_set(call, "over_run", over_run);
      ("2026-12-23, at the human's asking, whose words were: should it solve the list[i] first and then solve the test to console.log (or whatever the right order is that JS does)? JavaScript reads the name called before its inputs, so a parameter holding a function, as test in test(list[i]), is read first, a press of its own, and the line reads has_e(list[i]) from then on");
      property_set(call, "callee_read", param_called);
    }
    js_visit_type(body_node, "CallExpression", call_mark);
  }
  function call_over_value(over_name, inputs) {
    "what a call stepped over gives back; a function that gives nothing back is not followed here";
    let returned_got = call_over_run(over_name, inputs);
    if (null_is(returned_got)) {
      error({
        message:
          "a call stepped over of a function that does not return is not followed so far",
        code,
      });
    }
    let value_got = property_get(returned_got, "value");
    return value_got;
  }
  function call_over_run(over_name, inputs) {
    "2026-12-11: a function taught before and not shown runs from its own code, so while its body runs the code read is its own, and the program's code again afterwards";
    let code_caller = code;
    if (list_includes(known_names, over_name)) {
      code = known_prefix;
    }
    let returned_run = call_over_returned(over_name, inputs);
    code = code_caller;
    return returned_run;
  }
  function call_over_returned(over_name, inputs) {
    "what a call stepped over returned, or null when it returned nothing: the function's body run with its parameters holding the inputs, and then the trace and the names put back as they were, so the call leaves nothing behind but what it returned and the arrays it changed";
    let over_called = property_get(functions, over_name);
    let values_before = object_copy(values);
    calls_over_depth = add(calls_over_depth, 1);
    let hidden_over = frames_hide(over_called);
    let bound_over = frame_names_bound(over_called);
    list_add(frames, {
      fn: over_called,
      bound: bound_over,
      outside: values_before,
    });
    let size_before = list_size(trace);
    let names_over = property_list_map_property(over_called, "params", "name");
    let size = list_size(names_over);
    list_size_assert(inputs, size);
    for (let k = 0; less_than(k, list_size(names_over)); k++) {
      let property_name = list_get(names_over, k);
      let value3 = list_get(inputs, k);
      property_set(values, property_name, value3);
    }
    list_add(calls_running, {
      line: null,
      from: null,
      to: null,
      text: null,
    });
    calls_over_mark(over_called);
    let body_over = property_path_get_2(over_called, "body", "body");
    statements_run(body_over);
    list_pop(calls_running);
    let returned_over = returning;
    returning = null;
    list_pop(frames);
    ("2026-12-12, for a.forEach(log): what a call stepped over logs is still logged, at the step that calls it, in the order it was logged. A call stepped over inside another one leaves its logs where it ran, as an entry holding only them, so the outer call gathers them in order. Not picked: dropping them with the rest of the steps inside, which left forEach(log) logging nothing");
    let logs_inside = [];
    for (let entry_inside of list_skip(trace, size_before)) {
      for (let action_inside of property_get(entry_inside, "actions")) {
        let left15 = property_get(action_inside, "kind");
        if (equal(left15, "log")) {
          list_add(logs_inside, action_inside);
        }
      }
    }
    let count2 = list_size_subtract(trace, size_before);
    list_remove_at_count(trace, size_before, count2);
    calls_over_depth = subtract(calls_over_depth, 1);
    if (less_than(0, calls_over_depth)) {
      if (list_empty_not_is(logs_inside)) {
        list_add(trace, {
          line: null,
          actions: logs_inside,
        });
      }
    } else {
      for (let log_inside of logs_inside) {
        let item9 = property_get(log_inside, "value");
        list_add(logs_over, item9);
      }
    }
    ("2026-12-11, at the human's asking, for bubble sort written as list = largest_to_end(list);: an array handed in and changed inside is a new copy by the end, so every name that held the array handed in holds the copy afterwards, as a call stepped into does. Not picked: putting the names back whole, which undid what the function did to the array");
    let arrays_over_start = [];
    let arrays_over_end = [];
    for (let k3 = 0; less_than(k3, list_size(names_over)); k3++) {
      let start_over = list_get(inputs, k3);
      let key = list_get(names_over, k3);
      let end_over = property_get_or(values, key, null);
      let changeable_over = list_is(start_over) || object_is(start_over);
      if (changeable_over && not_equal(start_over, end_over)) {
        list_add(arrays_over_start, start_over);
        list_add(arrays_over_end, end_over);
      }
    }
    ("2026-12-11, for map calling each, taught before and not shown, which calls add, written inside map, which pushes onto map's result: an array changed through a name the function reaches from outside, neither handed in nor its own, is kept changed too. Not picked: only the arrays handed in, which threw away every item add pushed");
    for (let name_reached of properties_get(values_before)) {
      let own_or_hidden =
        list_includes(bound_over, name_reached) ||
        property_exists(hidden_over, name_reached);
      if (own_or_hidden) {
        continue;
      }
      let start_reached = property_get(values_before, name_reached);
      let end_reached = property_get_or(values, name_reached, null);
      let changeable_reached =
        list_is(start_reached) || object_is(start_reached);
      let b14 = list_includes(arrays_over_start, start_reached);
      let new_reached = not(b14);
      if (
        changeable_reached &&
        new_reached &&
        not_equal(start_reached, end_reached)
      ) {
        list_add(arrays_over_start, start_reached);
        list_add(arrays_over_end, end_reached);
      }
    }
    object_replace(values, values_before);
    for (let name_kept of properties_get(values)) {
      let held_kept = property_get(values, name_kept);
      if (list_includes(arrays_over_start, held_kept)) {
        let at_over = list_index_of(arrays_over_start, held_kept);
        let value5 = list_get(arrays_over_end, at_over);
        property_set(values, name_kept, value5);
      }
    }
    return returned_over;
  }
  function maps_mark(node) {
    ("2026-12-10, for JavaScript's own map, as in let doubled = items.map(double); and return from_0.map(",
      fn_name("add_1"),
      ");: a.map(f), with a a name and f handed as one input, is stepped over as a call of a function taught before is - f read first, as any input is, then one press for items.map, answered with a new array of what f gives back for each item, f run out of sight for each one");
    ("Not picked: stepping into f for each item, against the 2026-12-05 rule that only the new function is stepped through; and reading items first, which a.length and a[i] do not do either - the array's name is kept as written");
    ("Only a.map with a name before the dot: a.map(f).map(g) is refused where it arrives, as before");
    function map_mark(v) {
      let call = property_get(v, "node");
      let callee = property_get(call, "callee");
      let left5 = property_get(callee, "type");
      let map_is =
        equal(left5, "MemberExpression") &&
        not(property_get(callee, "computed")) &&
        list_includes(
          ["map", "filter"],
          property_path_get_2(callee, "property", "name"),
        ) &&
        equal(property_path_get_2(callee, "object", "type"), "Identifier") &&
        equal(property_list_size(call, "arguments"), 1);
      if (not(map_is)) {
        return;
      }
      let array_name = property_path_get_2(callee, "object", "name");
      ("2026-12-10, asked through the session writing the function lessons, for JavaScript's own filter after the program's own: a.filter(f) is stepped over the same way, answered with a new array of the items for which f gives back something true, as JavaScript keeps them");
      let method_name = property_path_get_2(callee, "property", "name");
      function over_run(inputs) {
        let items = property_get(values, array_name);
        let f_held = list_first(inputs);
        let held_function_is = equal(typeof f_held, "function");
        let held_name = held_function_is ? property_get(f_held, "code") : null;
        let declared =
          held_function_is &&
          property_exists(function_values, held_name) &&
          equal(property_get(function_values, held_name), f_held);
        let b8 = list_is(items);
        if (not(b8) || not(declared)) {
          error({
            message:
              "a.map(f) and a.filter(f) are followed only when a holds an array and f a function the program declares",
            code,
          });
        }
        function item_mapped(item) {
          let value_mapped = call_over_value(held_name, [item]);
          return value_mapped;
        }
        if (equal(method_name, "filter")) {
          let kept_items = [];
          for (let item of items) {
            if (item_mapped(item)) {
              list_add(kept_items, item);
            }
          }
          return kept_items;
        }
        let mapped = list_map(items, item_mapped);
        return mapped;
      }
      property_set(call, "over_run", over_run);
      ("2026-12-23, at the human's asking: which of the two it is and what it is called on are kept, so the learner can be asked what it does before what it gives back");
      property_set(call, "does_method", method_name);
      property_set(call, "does_array", array_name);
    }
    js_visit_type(node, "CallExpression", map_mark);
  }
  function return_run(node) {
    "a return run: what is after it is solved, and then its value goes back to the call";
    let line = app_learn_js_program_trace_line(node, code);
    let argument = property_get(node, "argument");
    if (null_is(argument)) {
      error({
        message: "a return with nothing after it is not followed so far",
        code,
      });
    }
    let actions = [];
    let value = app_learn_js_program_trace_value(
      argument,
      actions,
      code,
      values,
    );
    let call = list_last(calls_running);
    list_add(actions, {
      kind: "return",
      value,
      from: property_get(argument, "start"),
      to: property_get(argument, "end"),
      call_line: property_get(call, "line"),
      call_from: property_get(call, "from"),
      call_to: property_get(call, "to"),
      call_text: property_get(call, "text"),
    });
    list_add(trace, {
      line,
      actions,
    });
    returning = {
      value,
    };
  }
  ("returns: the index in the trace of the first line run after a function's body is done, by the function's name, so that line can say the computer came back from the call");
  let returns = {};
  function statements_run(statements) {
    for (let statement of statements) {
      if (breaking || null_not_is(returning)) {
        return;
      }
      statement_run(statement);
    }
  }
  function statement_run(node) {
    "one statement run, its lines added to the trace in the order they run: its own line once what it does is done, then the lines of any { ... } it picks";
    "an expression line begins where its expression does, so the line added for it is the one its expression is on";
    "2026-10-26: a while can run forever, so a program whose run grows past this many lines is refused rather than followed without end; no lesson's loop comes near it";
    let lines_most = 10000;
    let b = list_size(trace);
    if (less_than(lines_most, b)) {
      error({
        message: "this program runs too many lines to follow",
        code,
      });
    }
    maps_mark(node);
    if (function_statement_run(node)) {
      return;
    }
    let node_type = property_get(node, "type");
    if (equal(node_type, "ReturnStatement")) {
      return_run(node);
      return;
    }
    known_calls_mark(node);
    let calls_held = app_learn_js_program_trace_calls_inside(
      node,
      functions_own,
    );
    if (list_empty_not_is(calls_held) && list_empty_is(calls_running)) {
      line_calls_run(node, calls_held);
      return;
    }
    let split = app_learn_js_program_trace_for_start_split_or_null(node);
    if (null_not_is(split)) {
      statements_run(split);
      return;
    }
    let actions = [];
    let run = app_learn_js_program_trace_statement(node, actions, code, values);
    let line = app_learn_js_program_trace_line(node, code);
    let entry = {
      line,
      actions,
    };
    let piece = app_learn_js_program_trace_statement_piece(node, code);
    if (null_not_is(piece)) {
      property_set(entry, "piece", piece);
    }
    ("2026-12-08, at the human's asking: a line that begins a statement written over several lines, as let people = [ does, holds every line down to the ]; ending it, so choosing it chooses them all. Only a statement that is one step, a declaration or an expression; an if, a for or a while keeps its { } lines apart, since each of them runs in its turn");
    let statement_type = property_get(node, "type");
    let one_step =
      equal(statement_type, "VariableDeclaration") ||
      equal(statement_type, "ExpressionStatement");
    let line_last = app_learn_js_program_trace_line_last(node, code);
    if (one_step && null_is(piece) && less_than(line, line_last)) {
      property_set(entry, "line_last", line_last);
    }
    list_add(trace, entry);
    let type = property_get(node, "type");
    if (
      equal(type, "IfStatement") ||
      equal(type, "WhileStatement") ||
      equal(type, "ForStatement")
    ) {
      ("an if's line also says what its condition came to, since a condition written out as true or false is not evaluated and so is in none of its actions; a guide saying why the next line runs reads it here");
      let value = property_get(run, "condition");
      property_set(entry, "condition", value);
      let value2 = property_get(run, "alternate");
      property_set(entry, "alternate", value2);
      ("2026-11-04: the condition as written, read off the statement, so what is said about it holds for a for too, whose ( ) hold more than its condition");
      let test = property_get(node, "test");
      let test_from = property_get(test, "start");
      let test_to = property_get(test, "end");
      let condition_text = text_slice(code, test_from, test_to);
      property_set(entry, "condition_text", condition_text);
    }
    if (equal(type, "BreakStatement")) {
      property_set(entry, "break", true);
      breaking = true;
      return;
    }
    let loop_is = equal(type, "WhileStatement") || equal(type, "ForStatement");
    let loop_first = loop_is && not_equal(list_last_or_null(loops), node);
    if (loop_first) {
      list_add(loops, node);
    }
    let next = property_get(run, "next");
    statements_run(next);
    if (loop_first) {
      list_pop(loops);
      breaking = false;
    }
  }
  let value7 = property_get(ast, "body");
  statements_run(value7);
  for (let k = 0; less_than(k, list_size(trace)); k++) {
    if (property_exists(returns, k)) {
      let returned_from = property_get(returns, k);
      let object = list_get(trace, k);
      property_set(object, "after_call", returned_from);
    }
  }
  return trace;
}
