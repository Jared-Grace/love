import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { add } from "./add.mjs";
import { text_to } from "./text_to.mjs";
import { divide } from "./divide.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_statement_name_average_two } from "./app_learn_js_lesson_statement_name_average_two.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_average() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: average(a, b) returns (a + b) / 2, the average of two written again as a function with two inputs");
  ("2026-12-04, at the human's asking: simple functions that write past lessons again as functions");
  ("A set is four questions, each pair once, shuffled. Each pair adds to an even number, so every average is whole. Reading backwards, the wrong program drops the brackets, so only b is halved. The wrong outputs are the total not halved, and a + b / 2.");
  ("The writing is a first draft by Claude 2026-12-04.");
  let pairs = [
    [4, 8],
    [6, 2],
    [3, 9],
    [10, 4],
  ];
  function program_with(returned, pair) {
    "average declared returning what is written, then called inside console.log";
    let lines = [
      "function average(a, b) {",
      "  return " + returned + ";",
      "}",
      "console.log(average(" +
        list_get(pair, 0) +
        ", " +
        list_get(pair, 1) +
        "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with("(a + b) / 2", pair2);
    return code2;
  }
  function wrong_programs_of(pair3) {
    "the brackets dropped, so only b is halved";
    let v = program_with("a + b / 2", pair3);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair4) {
    "the total not halved; and only b halved";
    let a = list_get(pair4, 0);
    let b = list_get(pair4, 1);
    let total = add(a, b);
    let t = text_to(total);
    let right = divide(b, 2);
    let input = add(a, right);
    let t2 = text_to(input);
    let outputs = [t, t2];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the average of two, returned by a function with two inputs";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_statement_name_average_two,
      [
        "the average of ",
        "a",
        " and ",
        "b",
        " is ",
        "a + b",
        " divided by ",
        "2",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A function can return the average of its two inputs: ",
      "(a + b) / 2",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "average(2, 6)",
      " the input ",
      "a",
      " is ",
      "2",
      " and ",
      "b",
      " is ",
      "6",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "(2 + 6) / 2",
      " is ",
      "8 / 2",
      ", which is ",
      "4",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([2, 6]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Return an average",
    "(a + b) / 2",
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
