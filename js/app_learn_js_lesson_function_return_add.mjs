import { multiply } from "./multiply.mjs";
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
export function app_learn_js_lesson_function_return_add() {
  arguments_assert(arguments, 0);
  ("the third return lesson: console.log(double(5) + 1); writes out 11, since the value returned takes the place of the call and the rest of the line is then solved");
  ("2026-12-02, at the human's asking: between keeping the value in a variable and adding two answers, so solving around one call comes before two calls in one line");
  ("A set is four questions, each number once, shuffled. Reading backwards, the wrong program adds 1 inside the call rather than after it. The wrong outputs are the value returned without the 1 added, and the 1 added to the input before it is doubled.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let inputs = [3, 4, 5, 6];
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
  function program_of(input) {
    let code2 = program_with("double(" + input + ") + 1");
    return code2;
  }
  function wrong_programs_of(input2) {
    "1 added inside the call, before doubling";
    let v = program_with("double(" + input2 + " + 1)");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input3) {
    "the value returned with no 1 added; and 1 added before doubling";
    let input4 = multiply(input3, 2);
    let t = text_to(input4);
    let input5 = multiply(input3 + 1, 2);
    let t2 = text_to(input5);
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
    "the value returned stands in the line, and the rest of the line is solved with it";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A call can be part of an expression, as in ",
      "double(7) + 1",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "double(7)",
      " returns ",
      "14",
      ", and ",
      "14",
      " takes the place of the call",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      "14 + 1",
      " is solved to ",
      "15",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(7);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Add to a returned value",
    "double(7) + 1",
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
