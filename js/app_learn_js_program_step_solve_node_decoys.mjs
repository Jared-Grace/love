import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_expression_name_is } from "./app_learn_js_expression_name_is.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_program_step_name_decoys } from "./app_learn_js_program_step_name_decoys.mjs";
import { app_learn_js_program_step_solve_decoys } from "./app_learn_js_program_step_solve_decoys.mjs";
import { app_learn_js_expression_value } from "./app_learn_js_expression_value.mjs";
import { app_learn_js_decoys_near_add } from "./app_learn_js_decoys_near_add.mjs";
export function app_learn_js_program_step_solve_node_decoys(
  current,
  node,
  state,
) {
  arguments_assert(arguments, 3);
  ("The wrong values a step-by-step quiz offers for one part of an expression solved on a line of its own: current is the line as it stands, node the part pressed. One function, so the page offering them and the gate checking them cannot come to differ");
  ("2026-10-17: a name pressed on the line is offered the same wrong values a name asked for alone is, so reading it in the line and reading it on its own cannot catch different mistakes");
  if (app_learn_js_expression_name_is(node)) {
    let name = property_get(node, "name");
    let value = property_get(node, "value");
    let decoys_named = app_learn_js_program_step_name_decoys(
      name,
      value,
      state,
    );
    return decoys_named;
  }
  let decoys_solved = app_learn_js_program_step_solve_decoys(current, node);
  let value_solved = app_learn_js_expression_value(node);
  let solved_near = app_learn_js_decoys_near_add(decoys_solved, value_solved);
  return solved_near;
}
