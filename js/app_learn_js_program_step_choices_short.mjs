import { list_is } from "./list_is.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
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
import { app_learn_js_value_kind } from "./app_learn_js_value_kind.mjs";
import { json_equal } from "./json_equal.mjs";
import { list_size } from "./list_size.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_lessons_exercises_each } from "./app_learn_js_lessons_exercises_each.mjs";
import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
export function app_learn_js_program_step_choices_short() {
  arguments_assert(arguments, 0);
  ("Every value a learner is asked for alone while stepping through a program whose wrong choices break the rule: at least two wrong choices of the right value's kind - an array against arrays, a number against numbers, text against text. Choices of another kind may stand beside them, as the name written as text does on purpose. Hands back how many questions were looked at beside them, since nothing found is also what this says on the day it stops reaching any.");
  ("2026-12-24, at the human's asking, after items.map(double) was offered wrong choices that were not arrays: a question whose only wrong choices are of another kind is given away by their look alone, so it asks nothing. The wrong choices are the page's own, from ",
    fn_name("app_learn_js_program_step_evaluate_decoys"),
    ", so the page and this cannot come to differ.");
  ("Allowed fewer: true and false, which have only each other; and a function, since a function made up would be one the program never declares, so one wrong choice of any kind is enough; and undefined and the empty array, for the same reason: there is no other undefined, and an array with an item in it would hold an item nothing in the program wrote. Not checked: an expression solved on a line of its own, whose steps are offered other wrong values, nor whether a wrong choice is a likely mistake, which no count can say.");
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
          let value_kind = app_learn_js_value_kind(value);
          let wrongs = [];
          let kind_other = [];
          for (let decoy of decoys) {
            let b = json_equal(decoy, value);
            if (not(b)) {
              list_add(wrongs, decoy);
              let left = app_learn_js_value_kind(decoy);
              if (not_equal(left, value_kind)) {
                list_add(kind_other, decoy);
              }
            }
          }
          let left2 = list_size(wrongs);
          let right = list_size(kind_other);
          let same_count = subtract(left2, right);
          let short_is = less_than(same_count, 2);
          if (equal(value_kind, "boolean")) {
            short_is = less_than(same_count, 1);
          }
          let empty_array_is = list_is(value) && list_empty_is(value);
          let made_up_none = list_includes(
            ["function", "undefined"],
            value_kind,
          );
          if (made_up_none || empty_array_is) {
            short_is = less_than(left2, 1);
          }
          if (short_is) {
            list_add(found, {
              lesson,
              code,
              name: property_get(action, "name"),
              value: js_value_code(value),
              wrongs: list_map(wrongs, js_value_code),
            });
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
