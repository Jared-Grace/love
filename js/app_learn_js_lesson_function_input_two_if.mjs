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
export function app_learn_js_lesson_function_input_two_if() {
  arguments_assert(arguments, 0);
  ("the eleventh inputs lesson: show_bigger(a, b) has an if that compares its two parameters, and writes out the bigger");
  ("2026-12-02, at the human's asking for enough function practice before a new function idea: Two inputs and An if checks the input put together");
  ("A set is four questions, each pair once, shuffled; in two the first input is the bigger. Reading backwards, the wrong program compares with less than. The wrong output is both numbers, as if both branches ran.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let pairs = [
    [7, 2],
    [3, 8],
    [6, 5],
    [1, 4],
  ];
  function program_with(pair, operator) {
    "show_bigger declared with two parameters, then called with the pair";
    let first = list_get(pair, 0);
    let second = list_get(pair, 1);
    let lines = [
      "function show_bigger(a, b) {",
      "  if (a " + operator + " b) {",
      "    console.log(a);",
      "  } else {",
      "    console.log(b);",
      "  }",
      "}",
      "show_bigger(" + first + ", " + second + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, ">");
    return code2;
  }
  function wrong_programs_of(pair3) {
    "the smaller written out";
    let v = program_with(pair3, "<");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair4) {
    "both numbers, as if both branches ran";
    let joined = list_join_newline(pair4);
    let outputs = [joined];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "an if in the body can compare the two parameters";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The body of function ",
      "show_bigger",
      " has an ",
      "if",
      " that compares the parameters ",
      "a",
      " and ",
      "b",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "show_bigger(9, 4);",
      " the condition ",
      "a > b",
      " is ",
      "true",
    ]);
    app_learn_js_div_cycle_code(box, ["So ", "a", " is written out"]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([9, 4]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Compare two inputs",
    "show_bigger(a, b)",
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
