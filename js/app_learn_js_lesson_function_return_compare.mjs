import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_statement_name_greater } from "./app_learn_js_lesson_statement_name_greater.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_return_compare() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: return n > 5; returns true or false straight away, the same values the if and else lesson returned with two returns");
  ("2026-12-04, at the human's asking: simple functions, easiest first");
  ("A set is four questions, each pair once, shuffled, each pair one number above 5 and one below. Reading backwards, the wrong program compares the other way, n < 5. The wrong outputs are true and false the other way round, and the first value alone.");
  ("The writing is a first draft by Claude 2026-12-04.");
  let pairs = [
    [9, 2],
    [1, 8],
    [7, 4],
    [3, 6],
  ];
  function program_with(pair, returned) {
    "big declared returning a comparison, then called twice";
    let lines = [
      "function big(n) {",
      "  return " + returned + ";",
      "}",
      "console.log(big(" + list_get(pair, 0) + "));",
      "console.log(big(" + list_get(pair, 1) + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "n > 5");
    return code2;
  }
  function wrong_program_of(pair3) {
    let code4 = program_with(pair3, "n < 5");
    return code4;
  }
  function wrong_programs_of(pair4) {
    "the comparison the other way";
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
    "a comparison is solved to true or false, and that value is returned";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_statement_name_greater,
      ["", "a > b", " is solved to ", "true", " or ", "false"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A function can return a comparison, as in ",
      "return n > 5;",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "big(10)",
      " the comparison ",
      "10 > 5",
      " is solved to ",
      "true",
      ", so ",
      "true",
      " is returned",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "big(0)",
      " the comparison ",
      "0 > 5",
      " is solved to ",
      "false",
      ", so ",
      "false",
      " is returned",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([10, 0]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Return a comparison",
    "return n > 5;",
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
