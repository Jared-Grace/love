import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_input_two_sum() {
  arguments_assert(arguments, 0);
  ("the ninth inputs lesson: show_sum(a, b) called as show_sum(5, 2); writes out 7, since the body adds its two parameters");
  ("2026-12-02, at the human's asking for enough function practice before a new function idea: Two inputs and a sum put together");
  ("A set is four questions, each pair once, shuffled. Reading backwards, the wrong program multiplies. The wrong output is the two numbers side by side, as if they were strings.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let pairs = [
    [5, 2],
    [3, 4],
    [8, 1],
    [6, 3],
  ];
  function program_with(pair, operator) {
    "show_sum declared with two parameters, then called with the pair";
    let first = list_get(pair, 0);
    let second = list_get(pair, 1);
    let lines = [
      "function show_sum(a, b) {",
      "  console.log(a " + operator + " b);",
      "}",
      "show_sum(" + first + ", " + second + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "+");
    return code2;
  }
  function wrong_programs_of(pair3) {
    "the two inputs multiplied";
    let v = program_with(pair3, "*");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair4) {
    "the two numbers side by side, as if they were strings";
    let first2 = list_get(pair4, 0);
    let second2 = list_get(pair4, 1);
    let outputs = ["" + first2 + second2];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the body can use both parameters in one sum";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "show_sum(1, 6);",
      " the parameter ",
      "a",
      " is given ",
      "1",
      " and the parameter ",
      "b",
      " is given ",
      "6",
    ]);
    app_learn_js_div_cycle_code(box, ["So ", "a + b", " is ", "7"]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([1, 6]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Add two inputs",
    "show_sum(a, b)",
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
