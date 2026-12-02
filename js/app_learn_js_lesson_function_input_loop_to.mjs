import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { text_to } from "./text_to.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_input_loop_to() {
  arguments_assert(arguments, 0);
  ("the twelfth inputs lesson: count_to(n) has a loop in its body that counts from 1 up to the input");
  ("2026-12-02, at the human's asking for enough function practice before a new function idea: a loop in the body, whose condition uses the parameter");
  ("A set is four questions, each number once, shuffled. Reading backwards, the wrong program stops one before the input. The wrong output is the input alone, as if the loop did not count.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let numbers = [2, 4, 5, 6];
  function program_with(n, operator) {
    "count_to declared with a loop up to its parameter, then called with n";
    let lines = [
      "function count_to(n) {",
      "  for (let i = 1; i " + operator + " n; i++) {",
      "    console.log(i);",
      "  }",
      "}",
      "count_to(" + n + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(n2) {
    let code2 = program_with(n2, "<=");
    return code2;
  }
  function wrong_programs_of(n3) {
    "the count stops one before the input";
    let v = program_with(n3, "<");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(n4) {
    "the input alone, as if the loop did not count";
    let t = text_to(n4);
    let outputs = [t];
    return outputs;
  }
  function inputs_get() {
    "each number once, shuffled";
    let order = numbers.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "a loop in the body can count up to the parameter";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The body of function ",
      "count_to",
      " has a loop that counts up to the parameter ",
      "n",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "count_to(3);",
      " the parameter ",
      "n",
      " is given ",
      "3",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So the loop counts ",
      "1",
      ", then ",
      "2",
      ", then ",
      "3",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(3);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Count up to the input",
    "count_to(n)",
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
