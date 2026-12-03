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
export function app_learn_js_lesson_function_return_ends() {
  arguments_assert(arguments, 0);
  ("the sixth return lesson: a line after return in a function never runs, since return ends the function");
  ("2026-12-02, at the human's asking: the last of the first return lessons");
  ("A set is four questions, each number once, shuffled. No number is 1, since 1 is what the line that never runs would log. Reading backwards, the wrong program logs 1 before the return. The wrong outputs are the value with 1 logged before it, and 1 alone.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let inputs = [3, 4, 7, 9];
  function program_with(input, body) {
    "show declared with these two lines as its body, then called inside console.log";
    let lines = [
      "function show(n) {",
      ...body,
      "}",
      "console.log(show(" + input + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, ["  return n;", "  console.log(1);"]);
    return code2;
  }
  function wrong_programs_of(input3) {
    "1 logged before the return, so it does run";
    let v = program_with(input3, ["  console.log(1);", "  return n;"]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "1 logged and then the value, as if the line after return ran; and 1 alone";
    let t = text_to(input4);
    let both = list_join_newline(["1", t]);
    let outputs = [both, "1"];
    return outputs;
  }
  function inputs_get() {
    "each number once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "return ends the function, so a line after it does not run";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, ["", "return", " ends the function"]);
    app_learn_js_div_cycle_code(box, [
      "In this program ",
      "return n;",
      " runs, so ",
      "console.log(1);",
      " after it never runs",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(5);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Return ends the function",
    "return n;",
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
