import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { multiply } from "./multiply.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_lesson_if_halve_even } from "./app_learn_js_lesson_if_halve_even.mjs";
import { app_learn_js_lesson_function_is_even } from "./app_learn_js_lesson_function_is_even.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_halve_even() {
  arguments_assert(arguments, 0);
  ("a function with an if in its body that calls a function: halve_even(n) halves n when is_even(n) is true and returns n, the Halve it if even lesson written again as a function");
  ("2026-12-09, at the human's asking: the first of three if lessons written as functions, in course order, after the human chose to walk the lessons before functions and write a function version of each. The body is the if lesson's own if, with n % 2 === 0 asked through is_even, the function lesson that already names it.");
  ("A set is four inputs, two even and two odd, shuffled. The wrong program turns the test round, if (!is_even(n)), so it halves the odd numbers and keeps the even ones, wrong for every input. The other wrong output is n doubled, halving read the wrong way, which differs from both for every input.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let inputs = [8, 7, 14, 9];
  function program_with(n, test) {
    "is_even declared, then halve_even with its if asking test, then called inside console.log";
    let lines = [
      "function is_even(n) {",
      "  return n % 2 === 0;",
      "}",
      "function halve_even(n) {",
      "  if (" + test + ") {",
      "    n /= 2;",
      "  }",
      "  return n;",
      "}",
      "console.log(halve_even(" + n + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(n2) {
    let code2 = program_with(n2, "is_even(n)");
    return code2;
  }
  function wrong_programs_of(n3) {
    "the test turned round, so the odd numbers are halved and the even ones kept";
    let v = program_with(n3, "!is_even(n)");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(n4) {
    "n doubled";
    let outputs = ["" + multiply(n4, 2)];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the halving if remembered, and is_even, then the if moved into a function that calls is_even";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_if_halve_even,
      ["", "if (n % 2 === 0) { n /= 2; }", " halves ", "n", " when it is even"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_is_even,
      ["", "is_even(n)", " is ", "true", " when ", "n", " is even"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The if can go in the body of a function, and ask ",
      "is_even(n)",
    ]);
    app_learn_js_div_cycle_code(box, [
      "After the if, ",
      "return n;",
      " gives back ",
      "n",
      ", halved or not",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(6);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Halve it if even",
    "halve_even(n)",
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
