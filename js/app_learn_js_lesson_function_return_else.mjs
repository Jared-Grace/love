import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_return_else() {
  arguments_assert(arguments, 0);
  ("the fifth return lesson: a function with a return in its if and another in its else, so which value comes back depends on the input");
  ("2026-12-02, at the human's asking: which return runs depends on the input");
  ("A set is four questions, each pair once, shuffled. Reading backwards, the wrong program has its two returns the other way round. The wrong outputs are true and false the other way round, and the first value alone.");
  ("The writing is a first draft by Claude 2026-12-02.");
  let pairs = [
    [9, 2],
    [1, 8],
    [7, 6],
    [3, 4],
  ];
  function program_with(pair, when_true, when_false) {
    "big declared, returning one value in its if and the other in its else, then called twice";
    let lines = [
      "function big(n) {",
      "  if (n > 5) {",
      "    return " + when_true + ";",
      "  } else {",
      "    return " + when_false + ";",
      "  }",
      "}",
      "console.log(big(" + list_get(pair, 0) + "));",
      "console.log(big(" + list_get(pair, 1) + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "true", "false");
    return code2;
  }
  function wrong_program_of(pair3) {
    let code4 = program_with(pair3, "false", "true");
    return code4;
  }
  function wrong_programs_of(pair4) {
    "the two returns the other way round";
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
    "which return runs depends on the input";
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A function can have more than one ",
      "return",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "big(10)",
      " the condition ",
      "10 > 5",
      " is ",
      "true",
      ", so ",
      "return true;",
      " runs",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "big(0)",
      " the condition ",
      "0 > 5",
      " is ",
      "false",
      ", so ",
      "return false;",
      " runs",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([10, 0]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Return inside if and else",
    "return true;",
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
