import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_input_else() {
  arguments_assert(arguments, 0);
  ("the fourteenth inputs lesson: show_sign(n) has an if and an else, and its input decides which one runs");
  ("2026-12-02, agreed by the human as practice before return: if and else with one input");
  ("A set is four questions, each number once, shuffled; two are negative. Reading backwards, the wrong program compares with greater than. The wrong output is both lines, as if the if and the else both ran. No number is 0, so greater than always gives the other answer.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let numbers = [-4, 6, -1, 3];
  function program_with(n, operator) {
    "show_sign declared, then called with n";
    let lines = [
      "function show_sign(n) {",
      "  if (n " + operator + " 0) {",
      '    console.log("negative");',
      "  } else {",
      '    console.log("not negative");',
      "  }",
      "}",
      "show_sign(" + n + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(n2) {
    let code2 = program_with(n2, "<");
    return code2;
  }
  function wrong_programs_of(n3) {
    "the comparison turned round";
    let v = program_with(n3, ">");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(n4) {
    "both lines, as if the if and the else both ran";
    let joined = list_join_newline(["negative", "not negative"]);
    let outputs = [joined];
    return outputs;
  }
  function inputs_get() {
    "each number once, shuffled";
    let order = numbers.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the input decides whether the if or the else runs";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The body of function ",
      "show_sign",
      " has an ",
      "if",
      " and an ",
      "else",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "show_sign(-2);",
      " the condition ",
      "n < 0",
      " is ",
      "true",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So the body of the ",
      "if",
      " runs, and the body of the ",
      "else",
      " does not",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(-2);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "The input picks if or else",
    "show_sign(n)",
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
