import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_input_loop() {
  arguments_assert(arguments, 0);
  ("the seventh inputs lesson: a call inside a loop given i as its input, so show_double(i); writes out the double of each number the loop counts");
  ("2026-12-02, at the human's asking: the function called in a loop and the variable as the input put together, as practice with inputs before return");
  ("A set is four questions, each pair once, shuffled; a pair is the first and last number the loop counts. Reading backwards, the wrong program writes the doubled number as n + 2. The wrong outputs are the numbers not doubled, and the first number's double written each time round, for a learner who thinks n keeps the value of the first call.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let pairs = [
    [1, 3],
    [3, 4],
    [4, 6],
    [5, 6],
  ];
  function program_with(pair, expression) {
    "show_double declared writing out expression, then called with i each time round a loop over the pair's numbers";
    let first = list_get(pair, 0);
    let last = list_get(pair, 1);
    let lines = [
      "function show_double(n) {",
      "  console.log(" + expression + ");",
      "}",
      "for (let i = " + first + "; i <= " + last + "; i++) {",
      "  show_double(i);",
      "}",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "n * 2");
    return code2;
  }
  function wrong_programs_of(pair3) {
    "2 added to the number rather than the number doubled";
    let v = program_with(pair3, "n + 2");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair4) {
    "the numbers not doubled; and the first number's double each time round";
    let code4 = program_with(pair4, "n");
    let plain = eval_console_log_lines(code4);
    let first2 = list_get(pair4, 0);
    let code5 = program_with(pair4, first2 + " * 2");
    let same = eval_console_log_lines(code5);
    let outputs = [plain, same];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "i can be the input of a call inside a loop, so each time round the parameter is given the next number";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "show_double(i);",
      " the input is the variable ",
      "i",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Each time round the loop, the parameter ",
      "n",
      " is given the value of ",
      "i",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      "n",
      " is ",
      "2",
      ", then ",
      "3",
      ", then ",
      "4",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([2, 4]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "The loop gives the input",
    "show_double(i);",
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
