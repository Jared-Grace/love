import { app_learn_js_program_step_slice_callee_written } from "./app_learn_js_program_step_slice_callee_written.mjs";
import { app_learn_js_program_step_slice_intos_written } from "./app_learn_js_program_step_slice_intos_written.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_equals } from "./property_equals.mjs";
import { property_get } from "./property_get.mjs";
import { null_is } from "./null_is.mjs";
import { not } from "./not.mjs";
import { list_add } from "./list_add.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_size } from "./list_size.mjs";
import { less_than } from "./less_than.mjs";
import { list_last } from "./list_last.mjs";
import { not_equal } from "./not_equal.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { app_learn_js_expression_name } from "./app_learn_js_expression_name.mjs";
import { property_set } from "./property_set.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { equal } from "./equal.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { property_exists } from "./property_exists.mjs";
import { text_slice } from "./text_slice.mjs";
import { app_learn_js_program_step_slice_tree } from "./app_learn_js_program_step_slice_tree.mjs";
import { catch_null } from "./catch_null.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { app_learn_js_expression_values_written_is } from "./app_learn_js_expression_values_written_is.mjs";
import { app_learn_js_expression_value } from "./app_learn_js_expression_value.mjs";
import { undefined_is } from "./undefined_is.mjs";
import { json_equal_not } from "./json_equal_not.mjs";
import { app_learn_js_expression_code } from "./app_learn_js_expression_code.mjs";
import { object_copy_assign } from "./object_copy_assign.mjs";
import { list_get } from "./list_get.mjs";
import { subtract } from "./subtract.mjs";
import { object_copy_assign_undefined_allowed } from "./object_copy_assign_undefined_allowed.mjs";
import { list_set } from "./list_set.mjs";
import { text_size } from "./text_size.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
export function app_learn_js_program_step_actions_solve_whole(code, actions) {
  arguments_assert(arguments, 2);
  ("the actions of one line of a program's trace, as a learner stepping through it is asked them: an expression holding more than one operator is solved whole, as the expression lessons solve a line - one action carrying the expression's shape, whose names and operators the learner presses in the order JavaScript takes them, choosing what each comes to. code is the whole program, since the trace places every action in it");
  ("Asked for by the human 2026-10-17: when solving an expression, as in let a = ..., the entire expression should be solved step by step, like the existing expression solver - you choose the next operator to solve, and you choose the solved value.");
  ("2026-10-17, at the human's asking: a name is read when JavaScript reaches it and not before, so the names stand in the pressed line as names, each one pressed in its turn among the operators. In a * b + c, c is read after the * is worked out. Reading every name first would teach an order JavaScript does not keep, and one that gives the wrong value once a line changes what it reads, as ++s * s does.");
  ("Not picked: every name first, then the operators, which is how this was first built. Not picked: each name just before the operator that uses it, which reads s + ++s as 6 where JavaScript gets 5.");
  ("2026-11-21, at the human's asking: an expression is solved whole whenever it holds an operator and at least two presses, names and operators counted together, so a + b, with three presses, is pressed in order by the learner rather than asked a, then b, then the sum in the order the computer takes; the learner is then the one learning the order. An expression with one press, as 2 + 3 or a name alone, is still asked for by its value, since its only press cannot be wrong. This replaces: an expression with one operator still asked for by its value, as the step lessons built on it were shown and kept, which held only when the expression had no names.");
  ("An expression is left as the trace gives it, one operator after another, wherever its shape cannot be read whole: a line written the short way, as a += b * 2, whose operator has no place of its own in the line until it is written the long way; a value that is a string, which the pressed line would write without its quotes; or a shape that works out to anything but what the trace says, which would mean the two read the line by different rules.");
  ('2026-12-08, seen on the human\'s phone in counts[w]++ stepped through: the line written the long way, counts["love"] = counts["love"] + 1, asked What is 8 + 1? rather than letting the learner press its pieces in order. Every action after a line is written the long way is placed in the program as it then reads, the long line in place of the short one, and the expression was cut from the program as first written, so it read as nothing and the line was asked step by step. So the program is followed as it is written out: after an expand, it reads with the long line in place. A line written the short way is then pressed in order once it is written the long way, as i++ written as i = i + 1 is, since its operator now has a place of its own in the line. Not picked: only lines with a property in them, which would leave i++ asked as questions for no reason the learner can see');
  let code_now = code;
  let result = [];
  let run = [];
  function evaluate_is(action) {
    let r = property_equals(action, "kind", "evaluate");
    return r;
  }
  function operator_is(action) {
    let expression = property_get(action, "expression");
    let b = null_is(expression);
    let r2 = not(b);
    return r2;
  }
  function run_plain() {
    for (let action of run) {
      list_add(result, action);
    }
  }
  function run_whole() {
    '2026-12-08, at the human\'s asking, whose words were: is it better to teach that it\'s an operator like the other presses? and not just operators, but steps. Every step is pressed, the last and the only one too, so a line with one press, as 2 + 3, is pressed and then its value chosen, as every other line is: one rule, find the step and press it, then say what it comes to. This replaces: an expression with one press asked for by its value, since its only press cannot be wrong. Not picked: the last press pressed for the learner, which the human asked about first, since a press the learner never made marks the last step out from the rest; nor one-press lines left asked, which keeps two rules where one does';
    let operators = list_filter(run, operator_is);
    let a = list_size(operators);
    ("2026-12-08, at the human\'s asking, whose words were: solve expression then see: w then choose w. Does that make sense? if only 1 thing to choose no other tokens/pieces then solve expression should choose it? maybe that\'s just lone identifier? So a name standing alone, with no other piece on its line to find it among, is asked for by its value as before, choosing Solve an expression having already chosen it; a line of more than one piece is pressed, even with one press to make, as 2 + 3 is. Not picked: pressing a name alone, built and seen once that day, whose press only repeated the choice just made");
    if (less_than(a, 1)) {
      return false;
    }
    let root = list_last(operators);
    let left = list_last(run);
    if (not_equal(left, root)) {
      return false;
    }
    let root_from = property_get(root, "from");
    let root_to = property_get(root, "to");
    ("2026-12-08: a name read wholly before the expression, as i in a[i] = a[i] * 2, which is read for the [ ] left of the = before the right side, is asked as before, on its own, and the expression after it is solved whole. Kept in the run, it would be left out of the pressed line, which holds only the expression, and never asked");
    let leading_count = 0;
    for (let action of run) {
      let action_from = property_get(action, "from");
      let b5 = operator_is(action);
      ("2026-12-23, at the human's asking: a name holding a function, read as the name a call is made by, as test in test(list[i]), is read before the call's inputs, as JavaScript reads it, so it is asked on its own first, and the expression is then pressed reading has_e(list[i])");
      let callee_is =
        not(b5) &&
        equal(action_from, root_from) &&
        equal(typeof property_get_or(action, "value", null), "function");
      let leading_is =
        callee_is ||
        (not(b5) &&
          not(null_is(action_from)) &&
          less_than_equal(property_get(action, "to"), root_from));
      if (not(leading_is)) {
        break;
      }
      leading_count = leading_count + 1;
    }
    if (greater_than(leading_count, 0)) {
      let leading = run.slice(0, leading_count);
      for (let action of leading) {
        list_add(result, action);
      }
      run = run.slice(leading_count);
      let presses_after = list_size(run);
      if (less_than(presses_after, 1)) {
        return false;
      }
    }
    for (let operator of operators) {
      let left2 = property_get(operator, "lead");
      let short_is =
        not_equal(left2, "") || not(null_is(property_get(operator, "within")));
      if (short_is) {
        return false;
      }
      let a2 = property_get(operator, "from");
      let inside =
        greater_than_equal(a2, root_from) &&
        less_than_equal(property_get(operator, "to"), root_to);
      if (not(inside)) {
        return false;
      }
    }
    function name_is(action) {
      let b2 = operator_is(action);
      let r3 = not(b2);
      return r3;
    }
    let names = list_filter(run, name_is);
    let values = {};
    for (let named of names) {
      let from = property_get(named, "from");
      if (null_is(from)) {
        return false;
      }
      let name = property_get(named, "name");
      let value = property_get(named, "value");
      let expression_named = app_learn_js_expression_name(name, value);
      property_set(values, name, expression_named);
    }
    ('2026-12-08, seen on the human\'s phone in counts[w]++ stepped through: an object or array read with [ ], as counts in counts["love"] + 1 or a in a[i] * 2, is read by the [ ] step itself, so no step names it, and the shape could not be read with no value for it; so it is given the value the [ ] step read it from');
    for (let operator of operators) {
      let expression_read = property_get(operator, "expression");
      let read_name = property_get_or(expression_read, "name", null);
      let left3 = property_get(expression_read, "operator");
      let bracket_is =
        equal(left3, "[]") &&
        null_not_is(read_name) &&
        not(property_exists(values, read_name));
      if (bracket_is) {
        let read_from = property_get(expression_read, "left");
        let expression_read_name = app_learn_js_expression_name(
          read_name,
          read_from,
        );
        property_set(values, read_name, expression_read_name);
      }
    }
    let slice_as_written = text_slice(code_now, root_from, root_to);
    let slice_intos = app_learn_js_program_step_slice_intos_written(
      slice_as_written,
      root_from,
      result,
    );
    let slice = app_learn_js_program_step_slice_callee_written(
      slice_intos,
      root_from,
      result,
    );
    function parse() {
      let shape_read = app_learn_js_program_step_slice_tree(
        slice,
        root_from,
        values,
        operators,
      );
      return shape_read;
    }
    let tree = catch_null(parse);
    if (null_is(tree)) {
      return false;
    }
    ("2026-12-10: a shape that is one name and nothing else, as p.town alone in console.log(p.town); now reads once a property read off a plain name is one name, has no order to choose, so it is asked as before, p and then its property, which keeps the object seen giving up the value it holds - the fade asked for the same day");
    let tree_named = app_learn_js_expression_name_is(tree);
    if (tree_named) {
      return false;
    }
    ('2026-12-08, at the human\'s asking: a line holding text, an array or an object is pressed in order too, as Object.hasOwn(counts, "joy") is, since the pressed line now writes each of them as code');
    let plain = app_learn_js_expression_values_written_is(tree);
    if (not(plain)) {
      return false;
    }
    ("2026-12-08: a shape that cannot be worked out, as total + item.price once total += item.price is written the long way, is left asked as before, as a shape that cannot be read is");
    function work() {
      let worked_out = app_learn_js_expression_value(tree);
      let r5 = {
        worked_out,
      };
      return r5;
    }
    let worked_box = catch_null(work);
    if (null_is(worked_box)) {
      return false;
    }
    let worked = property_get(worked_box, "worked_out");
    let right = property_get(root, "value");
    ("2026-12-09, for a loop reading one past the end of an array, as list[2] is in a wrong program looping while i <= list.length: an expression coming to undefined is asked as before, on its own, since the pressed line has nothing to write undefined as");
    if (undefined_is(right) || undefined_is(worked)) {
      return false;
    }
    ('2026-12-19: compared by what is written out, not by being the same thing, since s.split(" ") worked out twice gives two arrays holding the same items, and the line would be asked for that alone');
    if (json_equal_not(worked, right)) {
      return false;
    }
    let whole = app_learn_js_expression_code(tree);
    let solving = object_copy_assign(root, {
      name: whole,
      whole,
      tree,
    });
    list_add(result, solving);
    return true;
  }
  function run_end() {
    let start = list_size(result);
    let done = run_whole();
    if (not(done)) {
      run_plain();
    }
    run = [];
    run_continues_mark(start);
  }
  function run_continues_mark(start) {
    "2026-10-17, at the human's asking: solving an expression is chosen once, and every step of it after that is asked straight on - each name in it, then its operators - without choosing Solve an expression again. So each step after the first inside the one expression is marked continues. Inside is inside the span of the run's last operator, which holds the whole expression; a run with no operator, or a step with no place in the line, as the a that a += b adds to, is chosen as before. Not picked: chaining every evaluating in a run, which would join names that only sit side by side, as two things logged";
    let top = null;
    for (let index = start; less_than(index, list_size(result)); index++) {
      let action = list_get(result, index);
      if (operator_is(action)) {
        top = action;
      }
    }
    if (null_is(top)) {
      return;
    }
    let top_from = property_get(top, "from");
    let top_to = property_get(top, "to");
    function inside_is(action) {
      let from = property_get(action, "from");
      if (null_is(from)) {
        return false;
      }
      let r4 =
        greater_than_equal(from, top_from) &&
        less_than_equal(property_get(action, "to"), top_to);
      return r4;
    }
    for (let index = start + 1; less_than(index, list_size(result)); index++) {
      let index2 = subtract(index, 1);
      let before = list_get(result, index2);
      let action = list_get(result, index);
      let joined = inside_is(before) && inside_is(action);
      if (joined) {
        ("2026-12-09: copied keeping a value of undefined, which a step reading past the end of an array carries");
        let marked = object_copy_assign_undefined_allowed(action, {
          continues: true,
        });
        list_set(result, index, marked);
      }
    }
  }
  ("a run of evaluating with nothing else between may still hold two expressions one after the other, as an if's condition and the line inside its { } can; each ends at an operator that no operator after it in the run holds inside its own span");
  function top_is(index) {
    let action = list_get(actions, index);
    let b3 = operator_is(action);
    if (not(b3)) {
      return false;
    }
    let from3 = property_get(action, "from");
    let to = property_get(action, "to");
    for (let later = index + 1; less_than(later, list_size(actions)); later++) {
      let after = list_get(actions, later);
      let b4 = evaluate_is(after);
      if (not(b4)) {
        return true;
      }
      let holds =
        operator_is(after) &&
        less_than_equal(property_get(after, "from"), from3) &&
        greater_than_equal(property_get(after, "to"), to);
      if (holds) {
        return false;
      }
    }
    return true;
  }
  for (let index = 0; less_than(index, list_size(actions)); index++) {
    let action = list_get(actions, index);
    if (evaluate_is(action)) {
      list_add(run, action);
      if (top_is(index)) {
        run_end();
      }
      continue;
    }
    run_end();
    ('2026-12-09, asked through the session writing the function lessons: "on a line like swap(a, 0, 1);, choosing Solve an expression once covers the whole line, including the call. There\'s no second choice after a is solved." So a function called right after its inputs are solved goes on as the steps of one expression do; Call a function stays the answer for a call with nothing solved first, as hello(); is. Not picked: asking again and taking either Call a function or Solve an expression as right, which asked twice about one line.');
    let call_after_solved =
      property_equals(action, "kind", "call_function") &&
      less_than(0, list_size(result)) &&
      evaluate_is(list_last(result)) &&
      null_not_is(property_get_or(list_last(result), "from", null)) &&
      greater_than_equal(
        property_get(list_last(result), "from"),
        property_get(action, "from"),
      ) &&
      less_than_equal(
        property_get(list_last(result), "to"),
        property_get(action, "to"),
      );
    if (call_after_solved) {
      action = object_copy_assign(action, {
        continues: true,
      });
    }
    list_add(result, action);
    if (property_equals(action, "kind", "expand")) {
      let expand_from = property_get(action, "from");
      let expand_to = property_get(action, "to");
      let code_size = text_size(code_now);
      let sliced = text_slice(code_now, 0, expand_from);
      let value2 = property_get(action, "written");
      let sliced2 = text_slice(code_now, expand_to, code_size);
      code_now = text_combine_multiple([sliced, value2, sliced2]);
    }
  }
  run_end();
  return result;
}
