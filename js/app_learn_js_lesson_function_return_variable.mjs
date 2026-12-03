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
export function app_learn_js_lesson_function_return_variable() {
  arguments_assert(arguments, 0);
  ("the second return lesson: let a = double(5); gives a the value 10, since the value returned takes the place of the call and is then assigned");
  ("2026-12-02, at the human's asking: the order of the return lessons is log it, keep it in a variable, add a number to it, add two answers, if and else, and return ends the function");
  ("A set is four questions, each number once, shuffled. No number is 2, since 2 + 2 and 2 * 2 are the same. Reading backwards, the wrong program returns n without doubling it. The wrong outputs are the number not doubled, and the call itself.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let inputs = [3, 4, 5, 6];
  function program_with(input, returned) {
    "double returning what is written, its answer kept in a, and a logged";
    let lines = [
      "function double(n) {",
      "  return " + returned + ";",
      "}",
      "let a = double(" + input + ");",
      "console.log(a);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "n * 2");
    return code2;
  }
  function wrong_programs_of(input3) {
    "the number given back as it came in";
    let v = program_with(input3, "n");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the number not doubled; and the call itself, as if a held the call";
    let t = text_to(input4);
    let outputs = [t, "double(" + t + ")"];
    return outputs;
  }
  function inputs_get() {
    "each number once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the value returned can be assigned to a variable";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The value a function returns can be assigned to a variable",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "let a = double(7);",
      " the call returns ",
      "14",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "14",
      " takes the place of the call, so the line becomes ",
      "let a = 14;",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      "a",
      " is given the value ",
      "14",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(7);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Keep a returned value",
    "let a = double(7);",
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
