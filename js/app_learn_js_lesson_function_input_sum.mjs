import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_get } from "./list_get.mjs";
import { text_to } from "./text_to.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_input_sum() {
  arguments_assert(arguments, 0);
  ("the fifth inputs lesson: show(2 + 3); writes out 5, since the sum in the call is solved first and the parameter is given its value");
  ("2026-12-02, at the human's asking: after A variable as the input and Two inputs, a sum as the input, as practice with inputs before return");
  ("A set is four questions, each pair once, shuffled. Reading backwards, the wrong program calls show with only the first number. The wrong outputs are the sum unsolved, for a learner who thinks the sum itself goes in, and the second number alone.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let pairs = [
    [2, 3],
    [4, 5],
    [6, 2],
    [3, 7],
  ];
  function program_with(input) {
    "show declared with the parameter n, then called with input written in the call";
    let lines = [
      "function show(n) {",
      "  console.log(n);",
      "}",
      "show(" + input + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function sum_code(pair) {
    let first = list_get(pair, 0);
    let second = list_get(pair, 1);
    let sum = first + " + " + second;
    return sum;
  }
  function program_of(pair2) {
    let sum2 = sum_code(pair2);
    let code2 = program_with(sum2);
    return code2;
  }
  function wrong_programs_of(pair3) {
    "only the first number given as the input";
    let first2 = list_get(pair3, 0);
    let v = program_with(first2);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair4) {
    "the sum unsolved, as if the sum itself went in; and the second number alone";
    let sum3 = sum_code(pair4);
    let second2 = list_get(pair4, 1);
    let t = text_to(second2);
    let outputs = [sum3, t];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the input in a call can be a sum, solved first, and the parameter is given its value";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "show(1 + 4);",
      " the input is ",
      "1 + 4",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "1 + 4",
      " is solved first, to ",
      "5",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then the parameter ",
      "n",
      " is given the value ",
      "5",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([1, 4]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "A sum as the input",
    "show(1 + 4);",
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
