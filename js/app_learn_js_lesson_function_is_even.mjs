import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_statement_name_even } from "./app_learn_js_lesson_statement_name_even.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_is_even() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: is_even(n) returns n % 2 === 0, the even test from the remainder lessons written again as a function");
  ("2026-12-04, at the human's asking: simple functions that write past lessons again as functions; after returning a comparison, since this returns one too");
  ("A set is four questions, each pair once, shuffled, each pair one even number and one odd. Reading backwards, the wrong program asks === 1, which is the odd test. The wrong outputs are true and false the other way round, and the first value alone.");
  ("The writing is a first draft by Claude 2026-12-04.");
  let pairs = [
    [6, 3],
    [5, 8],
    [4, 7],
    [9, 10],
  ];
  function program_with(pair, returned) {
    "is_even declared returning the remainder test, then called twice";
    let lines = [
      "function is_even(n) {",
      "  return " + returned + ";",
      "}",
      "console.log(is_even(" + list_get(pair, 0) + "));",
      "console.log(is_even(" + list_get(pair, 1) + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "n % 2 === 0");
    return code2;
  }
  function wrong_program_of(pair3) {
    let code4 = program_with(pair3, "n % 2 === 1");
    return code4;
  }
  function wrong_programs_of(pair4) {
    "the odd test in place of the even one";
    let v = wrong_program_of(pair4);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair5) {
    "true and false the other way round; and only the first call's value";
    let v2 = wrong_program_of(pair5);
    let swapped = eval_console_log_lines(v2);
    let v3 = program_of(pair5);
    let logged = eval_console_log_lines(v3);
    let list = text_split_newline(logged);
    let first = list_get(list, 0);
    let outputs = [swapped, first];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "an even number leaves remainder 0 by 2, so the test is returned";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_statement_name_even,
      [
        "",
        "let even = n % 2 === 0;",
        " is ",
        "true",
        " when ",
        "n",
        " is even",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "An even number has a remainder of ",
      "0",
      " when divided by ",
      "2",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "is_even(12)",
      " the comparison ",
      "12 % 2 === 0",
      " is ",
      "0 === 0",
      ", so ",
      "true",
      " is returned",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "is_even(11)",
      " the comparison ",
      "11 % 2 === 0",
      " is ",
      "1 === 0",
      ", so ",
      "false",
      " is returned",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([12, 11]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Is it even?",
    "n % 2 === 0",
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
