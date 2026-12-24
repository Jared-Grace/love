import { app_learn_js_program_step_value_asked_get } from "./app_learn_js_program_step_value_asked_get.mjs";
import { app_learn_js_expression_node_is } from "./app_learn_js_expression_node_is.mjs";
import { app_learn_js_expression_nodes_ready } from "./app_learn_js_expression_nodes_ready.mjs";
import { list_first } from "./list_first.mjs";
import { app_learn_js_expression_called_is } from "./app_learn_js_expression_called_is.mjs";
import { app_learn_js_expression_solved } from "./app_learn_js_expression_solved.mjs";
import { app_learn_js_program_step_solve_node_decoys } from "./app_learn_js_program_step_solve_node_decoys.mjs";
import { app_learn_js_expression_code } from "./app_learn_js_expression_code.mjs";
import { app_learn_js_decoys_short_is } from "./app_learn_js_decoys_short_is.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_learn_js_program_step_correction } from "./app_learn_js_program_step_correction.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { app_learn_js_program_step_trace } from "./app_learn_js_program_step_trace.mjs";
import { property_exists } from "./property_exists.mjs";
import { property_set } from "./property_set.mjs";
import { app_learn_js_program_step_evaluate_decoys } from "./app_learn_js_program_step_evaluate_decoys.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_lessons_exercises_each } from "./app_learn_js_lessons_exercises_each.mjs";
import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
export function app_learn_js_program_step_choices_short() {
  arguments_assert(arguments, 0);
  ("Every value a learner is asked for alone while stepping through a program whose wrong choices break the rule: at least two wrong choices of the right value's kind - an array against arrays, a number against numbers, text against text. Choices of another kind may stand beside them, as the name written as text does on purpose. Hands back how many questions were looked at beside them, since nothing found is also what this says on the day it stops reaching any.");
  ("2026-12-24, at the human's asking, after items.map(double) was offered wrong choices that were not arrays: a question whose only wrong choices are of another kind is given away by their look alone, so it asks nothing. The wrong choices are the page's own, from ",
    fn_name("app_learn_js_program_step_evaluate_decoys"),
    ", so the page and this cannot come to differ.");
  ("What counts as too few is ",
    fn_name("app_learn_js_decoys_short_is"),
    ". Not checked: an expression solved on a line of its own, whose steps are offered other wrong values, nor whether a wrong choice is a likely mistake, which no count can say.");
  ("held and held_before are kept as the page keeps them for the cases that offer choices: set by a declare with a value, an assign, a push and a pop. Not followed: a call ending, which takes its parameters off the page; a name left held here is one more choice offered, never one fewer, so it can hide a short question only where that name's value is of the same kind.");
  let rounds = 2;
  let walked = 0;
  let seen = [];
  let found = [];
  function visit_each(exercise_visit) {
    let exercise = property_get(exercise_visit, "exercise");
    let info = property_get_or(exercise, "info", null);
    let correction = property_get_or(info, "correction", null);
    if (not_equal(correction, app_learn_js_program_step_correction)) {
      return;
    }
    let qa = property_get(exercise_visit, "qa");
    let code = property_get(qa, "question");
    if (list_includes(seen, code)) {
      return;
    }
    list_add(seen, code);
    let lesson = property_get(exercise_visit, "lesson");
    let entries = app_learn_js_program_step_trace(code);
    let held = {};
    let held_before = {};
    let state = {
      held,
      held_before,
    };
    function held_set(name, value) {
      if (property_exists(held, name)) {
        let before = property_get_or(held_before, name, []);
        let item = property_get(held, name);
        list_add(before, item);
        property_set(held_before, name, before);
      }
      property_set(held, name, value);
    }
    for (let entry of entries) {
      let actions = property_get(entry, "actions");
      for (let action of actions) {
        let action_kind = property_get(action, "kind");
        if (
          equal(action_kind, "evaluate") &&
          not(property_exists(action, "tree"))
        ) {
          walked++;
          let value = property_get(action, "value");
          let decoys = app_learn_js_program_step_evaluate_decoys(action, state);
          let short_is = app_learn_js_decoys_short_is(value, decoys);
          if (short_is) {
            list_add(found, {
              lesson,
              code,
              name: property_get(action, "name"),
              value: js_value_code(value),
              wrongs: list_map(decoys, js_value_code),
            });
          }
        }
        if (equal(action_kind, "evaluate") && property_exists(action, "tree")) {
          ("2026-12-24, at the human's asking: an expression solved on a line of its own is walked as the page walks it - the part JavaScript works out next, then the line it leaves - and every part the learner is asked for is held to the same rule. A part the page fills in by itself asks nothing, so it is not counted. A call stops the walk, since the page ends the solving there for now");
          let current = property_get(action, "tree");
          let asked_is = app_learn_js_program_step_value_asked_get(code);
          while (app_learn_js_expression_node_is(current)) {
            let list = app_learn_js_expression_nodes_ready(current);
            let node = list_first(list);
            if (app_learn_js_expression_called_is(node)) {
              break;
            }
            if (asked_is(node)) {
              walked++;
              let value6 = app_learn_js_expression_solved(node, node);
              let decoys2 = app_learn_js_program_step_solve_node_decoys(
                current,
                node,
                state,
              );
              if (app_learn_js_decoys_short_is(value6, decoys2)) {
                list_add(found, {
                  lesson,
                  code,
                  name: app_learn_js_expression_code(node),
                  value: js_value_code(value6),
                  wrongs: list_map(decoys2, js_value_code),
                });
              }
            }
            current = app_learn_js_expression_solved(current, node);
          }
        }
        let declare_is =
          equal(action_kind, "declare") && property_exists(action, "value");
        if (declare_is || equal(action_kind, "assign")) {
          let value2 = property_get(action, "name");
          let value3 = property_get(action, "value");
          held_set(value2, value3);
        }
        if (equal(action_kind, "push") || equal(action_kind, "pop")) {
          let value4 = property_get(action, "name");
          let value5 = property_get(action, "after");
          held_set(value4, value5);
        }
      }
    }
  }
  app_learn_js_lessons_exercises_each(rounds, visit_each);
  let r = {
    walked,
    found,
  };
  return r;
}
