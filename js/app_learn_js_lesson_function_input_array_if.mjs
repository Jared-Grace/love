import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_input_array_if() {
  arguments_assert(arguments, 0);
  ("the sixteenth inputs lesson: positive_show(list) goes over the array it is given, and an if writes out only the positive items");
  ("2026-12-02, agreed by the human as practice before return: An array as the input, with an if in the loop");
  ("A set is four questions, each array once, shuffled; every array has a positive and a negative item. Reading backwards, the wrong program compares with less than. The wrong output is every item, as if the if were not there.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let arrays = [
    [3, -1, 5],
    [-2, 4, 6],
    [7, 2, -3],
    [-5, 8, -4],
  ];
  function program_with(items, operator) {
    "positive_show declared, then called with the array of items written out";
    let joined = list_join_comma_space(items);
    let lines = [
      "function positive_show(list) {",
      "  for (let i = 0; i < list.length; i++) {",
      "    if (list[i] " + operator + " 0) {",
      "      console.log(list[i]);",
      "    }",
      "  }",
      "}",
      "positive_show([" + joined + "]);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, ">");
    return code2;
  }
  function wrong_programs_of(items3) {
    "the negative items written out";
    let v = program_with(items3, "<");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "every item, as if the if were not there";
    let joined2 = list_join_newline(items4);
    let outputs = [joined2];
    return outputs;
  }
  function inputs_get() {
    "each array once, shuffled";
    let order = arrays.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "an if in the loop can check each item of the array that was given";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The loop in the body goes over each item of the parameter ",
      "list",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The ",
      "if",
      " checks each item: ",
      "list[i] > 0",
    ]);
    app_learn_js_div_cycle_code(box, [
      "When the condition is ",
      "true",
      " the item is written out",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([2, -6, 9]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Check each item of the input",
    "positive_show(list)",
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
