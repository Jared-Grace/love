import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { multiply } from "./multiply.mjs";
import { text_to } from "./text_to.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_while_total_squares } from "./app_learn_js_lesson_while_total_squares.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_square() {
  arguments_assert(arguments, 0);
  ("the first one-line function lesson: square(n) returns n * n, so the input is used twice in what is returned");
  ("2026-12-04, at the human's asking: after the return lessons, simple functions that write past lessons again as functions, easiest first");
  ("A set is four questions, each number once, shuffled. No number is 2, since 2 * 2 and 2 doubled are the same. Reading backwards, the wrong program doubles n rather than multiplying it by itself. The wrong outputs are n doubled, and n itself.");
  ("The writing is a first draft by Claude 2026-12-04.");
  let inputs = [3, 4, 5, 6];
  function program_with(returned, input) {
    "square declared returning what is written, then called inside console.log";
    let lines = [
      "function square(n) {",
      "  return " + returned + ";",
      "}",
      "console.log(square(" + input + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with("n * n", input2);
    return code2;
  }
  function wrong_programs_of(input3) {
    "n doubled rather than multiplied by itself";
    let v = program_with("n * 2", input3);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "n doubled; and n itself";
    let doubled = multiply(input4, 2);
    let t = text_to(doubled);
    let t2 = text_to(input4);
    let outputs = [t, t2];
    return outputs;
  }
  function inputs_get() {
    "each number once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the input can be used more than once in what is returned";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_while_total_squares,
      ["", "n * n", " multiplies ", "n", " by itself"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "An input can be used more than once, as in ",
      "n * n",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "square(7)",
      " the input ",
      "n",
      " is ",
      "7",
      ", so ",
      "n * n",
      " is ",
      "7 * 7",
    ]);
    app_learn_js_div_cycle_code(box, ["", "7 * 7", " is solved to ", "49"]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(7);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Use an input twice",
    "n * n",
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
