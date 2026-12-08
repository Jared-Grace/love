import { arguments_assert } from "./arguments_assert.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { modulo } from "./modulo.mjs";
import { equal } from "./equal.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_sign_named } from "./app_learn_js_lesson_function_sign_named.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_program_complete_hidden_write } from "./app_learn_js_program_complete_hidden_write.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_even_or_odd() {
  arguments_assert(arguments, 0);
  ("even_or_odd(n) returns the word even or the word odd, with is_even(n) as its if's condition: a function call inside an if, practised with a function from an earlier lesson");
  ("2026-12-08, at the human's asking: after sign written again with is_positive and is_negative, the same idea once more with is_even, returning words rather than numbers.");
  ("A set is four inputs, shuffled, two even and two odd. The wrong program has its two returns the other way round, so it is wrong for every input. The wrong outputs are the other word, and true or false - what is_even itself returns, which is what logging the condition rather than the word would write out.");
  ("The writing is a first draft by Claude 2026-12-08.");
  let inputs = [4, 7, 10, 3];
  function program_with(n, when_true, when_false) {
    "is_even declared, then even_or_odd calling it in its condition, then even_or_odd called inside console.log";
    let lines = [
      "function is_even(n) {",
      "  return n % 2 === 0;",
      "}",
      "function even_or_odd(n) {",
      "  if (is_even(n)) {",
      "    return " + json_to(when_true) + ";",
      "  } else {",
      "    return " + json_to(when_false) + ";",
      "  }",
      "}",
      "console.log(even_or_odd(" + n + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(n2) {
    let code2 = program_with(n2, "even", "odd");
    return code2;
  }
  function wrong_programs_of(n3) {
    "the two returns the other way round";
    let v = program_with(n3, "odd", "even");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(n4) {
    "the other word; and what is_even returns";
    let code4 = program_with(n4, "odd", "even");
    let wrong = eval_console_log_lines(code4);
    let left = modulo(n4, 2);
    let even = equal(left, 0);
    let v2 = String(even);
    let outputs = [wrong, v2];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "a call as a condition remembered, then is_even read as one";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_function_sign_named,
      ["a condition can be a function call, like ", "if (is_positive(n))"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "if (is_even(n))",
      " reads like English: if n is even",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "even_or_odd(6)",
      " the call ",
      "is_even(6)",
      " is ",
      "true",
      ", so ",
      'return "even";',
      " runs and ",
      '"even"',
      " is returned",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(6);
    app_learn_js_program_complete_hidden_write(box_program, code3);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Even or odd, in words",
    "even_or_odd(n)",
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
