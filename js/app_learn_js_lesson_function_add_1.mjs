import { fn_name } from "./fn_name.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { text_to } from "./text_to.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_return } from "./app_learn_js_lesson_function_return.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_add_1() {
  arguments_assert(arguments, 0);
  (fn_name("add_1"),
    " on its own: function ",
    fn_name("add_1"),
    "(n) { return n + 1; } then console.log(",
    fn_name("add_1"),
    "(4)); writes out 5. The same shape as double, with + 1 in place of * 2");
  ("2026-12-10, at the human's asking: ",
    fn_name("range_1"),
    " brought in ",
    fn_name("add_1"),
    " and .map over range at once, two new things. The human's rule: make one small change to something already learned, introducing each function one by one. So ",
    fn_name("add_1"),
    " comes alone first, one small change from double. Not picked: placing it next to the return lesson, where double is taught - ",
    fn_name("range_1"),
    " comes about 50 lessons later and ",
    fn_name("add_1"),
    " would be less fresh there.");
  ("A set is four questions, each number once, shuffled. The wrong program returns n without adding one. The wrong outputs are the number unchanged, and what is after return unsolved.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let inputs = [3, 4, 5, 6];
  function program_with(input, returned) {
    (fn_name("add_1"),
      " declared with the parameter n, returning what is written, then called inside console.log");
    let combined = text_combine_multiple([
      "function ",
      fn_name("add_1"),
      "(n) {",
    ]);
    let lines = [
      combined,
      "  return " + returned + ";",
      "}",
      text_combine_multiple(["console.log(", fn_name("add_1"), "("]) +
        input +
        "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "n + 1");
    return code2;
  }
  function wrong_programs_of(input3) {
    "the number given back as it came in";
    let v = program_with(input3, "n");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the number unchanged; and what is after return, unsolved";
    let t = text_to(input4);
    let outputs = [t, t + " + 1"];
    return outputs;
  }
  function inputs_get() {
    "each number once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the one small change from double: + 1 in place of * 2";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_return,
      ["", "return n * 2;", " gives back double the number"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A function can give back one more than its number the same way:",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "return n + 1;",
      " in place of ",
      "return n * 2;",
    ]);
    let combined2 = text_combine_multiple([
      "console.log(",
      fn_name("add_1"),
      "(7));",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      combined2,
      " the parameter ",
      "n",
      " is given the value ",
      "7",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      "return n + 1;",
      " solves ",
      "7 + 1",
      " and gives back ",
      "8",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(7);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Give back one more",
    "return n + 1;",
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
