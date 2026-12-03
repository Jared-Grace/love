import { multiply } from "./multiply.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_get } from "./list_get.mjs";
import { text_to } from "./text_to.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_return_two() {
  arguments_assert(arguments, 0);
  ("the fourth return lesson: console.log(double(2) + double(3)); writes out 10, since the left call is run first, then the right one, and the two values returned are added");
  ("2026-12-02, at the human's asking: two calls in one line, after solving around one call");
  ("A set is four questions, each pair once, shuffled. Reading backwards, the wrong program doubles only the first number. The wrong outputs are the first value returned alone, and the two numbers added without doubling.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let pairs = [
    [2, 3],
    [4, 1],
    [3, 5],
    [6, 2],
  ];
  function program_with(logged) {
    "double declared, then what is written logged";
    let lines = [
      "function double(n) {",
      "  return n * 2;",
      "}",
      "console.log(" + logged + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair) {
    let first = list_get(pair, 0);
    let second = list_get(pair, 1);
    let code2 = program_with("double(" + first + ") + double(" + second + ")");
    return code2;
  }
  function wrong_programs_of(pair2) {
    "only the first number doubled";
    let first2 = list_get(pair2, 0);
    let second2 = list_get(pair2, 1);
    let v = program_with("double(" + first2 + ") + " + second2);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair3) {
    "the first value returned alone; and the two numbers added without doubling";
    let first3 = list_get(pair3, 0);
    let second3 = list_get(pair3, 1);
    let input = multiply(first3, 2);
    let t = text_to(input);
    let t2 = text_to(first3 + second3);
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
    "the left call runs first, then the right one";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "One line can call a function more than once, as in ",
      "double(1) + double(7)",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The call on the left runs first: ",
      "double(1)",
      " returns ",
      "2",
    ]);
    app_learn_js_div_cycle_code(box, ["Then ", "double(7)", " returns ", "14"]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      "2 + 14",
      " is solved to ",
      "16",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([1, 7]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Add two returned values",
    "double(1) + double(7)",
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
