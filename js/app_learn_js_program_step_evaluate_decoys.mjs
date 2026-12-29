import { app_learn_js_decoys_closest } from "./app_learn_js_decoys_closest.mjs";
import { app_learn_js_decoys_same_kind_fill } from "./app_learn_js_decoys_same_kind_fill.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { null_is } from "./null_is.mjs";
import { app_learn_js_program_step_operator_decoys } from "./app_learn_js_program_step_operator_decoys.mjs";
import { app_learn_js_decoys_near_add } from "./app_learn_js_decoys_near_add.mjs";
import { app_learn_js_program_step_name_decoys } from "./app_learn_js_program_step_name_decoys.mjs";
import { not } from "./not.mjs";
export function app_learn_js_program_step_evaluate_decoys(action, state) {
  arguments_assert(arguments, 2);
  ("The wrong values a step-by-step quiz offers for a value asked for alone - not a whole expression solved on its own line. One function, so the page offering them and the gate checking them cannot come to differ: a.map(f) and a.filter(f) come with their own wrong arrays; an operator between two values is offered what the other operators would give; anything else is offered what a name could be mistaken for. state is the page's: held, each name's value now, and held_before, the values each name held earlier");
  let name = property_get(action, "name");
  let value = property_get(action, "value");
  let values_wrong_does = property_get_or(action, "values_wrong", []);
  if (list_empty_not_is(values_wrong_does)) {
    let does_closest = app_learn_js_decoys_closest(values_wrong_does, value);
    return does_closest;
  }
  let expression = property_get_or(action, "expression", null);
  let b = null_is(expression);
  if (not(b)) {
    let operator_decoys = app_learn_js_program_step_operator_decoys(action);
    let near = app_learn_js_decoys_near_add(operator_decoys, value);
    ("2026-12-24: filled up as a name's choices are, since a call written as an operator, as map(people, get), was otherwise offered only its own inputs - the people array and get - and so one wrong array");
    let filled = app_learn_js_decoys_same_kind_fill(near, value);
    let filled_closest = app_learn_js_decoys_closest(filled, value);
    return filled_closest;
  }
  let named = app_learn_js_program_step_name_decoys(name, value, state);
  let named_closest = app_learn_js_decoys_closest(named, value);
  return named_closest;
}
