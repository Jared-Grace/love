import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_get } from "./list_get.mjs";
import { list_last } from "./list_last.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_input_array() {
  arguments_assert(arguments, 0);
  ('the eighth inputs lesson: an array as the input, so show_all(["Ruth", "Mary"]); writes out each item, since the parameter list is given the whole array');
  ("2026-12-02, at the human's asking: the loop over an array and the inputs lessons put together, as practice with inputs before return");
  ("A set is four questions, each array once, shuffled. Reading backwards, the wrong program calls show_all with the items the other way round. The wrong outputs are the first item alone and the last item alone, for a learner who thinks only one item goes in.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let arrays = [
    ["Mary", "John"],
    ["Ruth", "Peter"],
    ["John", "Ruth", "Mary"],
    ["Peter", "Paul"],
  ];
  function program_of(items) {
    "show_all declared with the parameter list, then called with the array of items written out";
    let codes = list_map(items, json_to);
    let joined = list_join_comma_space(codes);
    let lines = [
      "function show_all(list) {",
      "  for (let i = 0; i < list.length; i++) {",
      "    console.log(list[i]);",
      "  }",
      "}",
      "show_all([" + joined + "]);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function wrong_programs_of(items2) {
    "the items the other way round";
    let turned = items2.slice();
    turned.reverse();
    let v = program_of(turned);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items3) {
    "the first item alone, and the last alone, as if only one item went in";
    let first = list_get(items3, 0);
    let last = list_last(items3);
    let outputs = [first, last];
    return outputs;
  }
  function inputs_get() {
    "each array once, shuffled";
    let order = arrays.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the input in a call can be an array, and the parameter is given the whole array";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "In ",
      'show_all(["Ruth", "Mary"]);',
      " the input is an array",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The parameter ",
      "list",
      " is given the whole array",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then the loop in the body writes out each item of ",
      "list",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code2 = program_of(["Ruth", "Mary"]);
    let lines2 = text_split_newline(code2);
    let value = eval_console_log_lines(code2);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "An array as the input",
    'show_all(["Ruth", "Mary"]);',
  );
  let lesson = app_learn_js_lesson_code_logged_wrong_programs_stepping(
    {
      name_id,
      above,
      inputs_get,
      program_of,
      wrong_programs_of,
      wrong_outputs_of,
    },
    true,
  );
  return lesson;
}
