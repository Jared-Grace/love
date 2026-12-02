import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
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
export function app_learn_js_lesson_function_input_outside() {
  arguments_assert(arguments, 0);
  ("the thirteenth inputs lesson: total_add(n) adds its input to total, a variable declared outside it, so two calls add two inputs");
  ("2026-12-02, agreed by the human as practice before return: Changing a variable outside and the inputs lessons put together");
  ("A set is four questions, each pair once, shuffled. Reading backwards, the wrong program leaves out the second call. The wrong outputs are the second input alone, as if total started again, and 0, as if the calls did not change total.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let pairs = [
    [5, 3],
    [2, 4],
    [6, 1],
    [10, 7],
  ];
  function lines_before(first) {
    "total and total_add declared, then the first call";
    let lines = [
      "let total = 0;",
      "function total_add(n) {",
      "  total += n;",
      "}",
      "total_add(" + first + ");",
    ];
    return lines;
  }
  function program_of(pair) {
    "both inputs added, then total written out";
    let first = list_get(pair, 0);
    let second = list_get(pair, 1);
    let before = lines_before(first);
    let lines2 = [
      ...before,
      "total_add(" + second + ");",
      "console.log(total);",
    ];
    let code = list_join_newline(lines2);
    return code;
  }
  function wrong_programs_of(pair2) {
    "the second call left out";
    let first2 = list_get(pair2, 0);
    let before2 = lines_before(first2);
    let code2 = list_join_newline([...before2, "console.log(total);"]);
    let programs = [code2];
    return programs;
  }
  function wrong_outputs_of(pair3) {
    "the second input alone, and no change at all";
    let second2 = list_get(pair3, 1);
    let t = text_to(second2);
    let outputs = [t, "0"];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the body can add the parameter to a variable declared outside";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The body of function ",
      "total_add",
      " adds the parameter ",
      "n",
      " to the variable ",
      "total",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The call ",
      "total_add(4);",
      " adds ",
      "4",
      " to ",
      "total",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then the call ",
      "total_add(2);",
      " adds ",
      "2",
      " more",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([4, 2]);
    let lines3 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines3, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Add the input to a variable outside",
    "total_add(n)",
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
