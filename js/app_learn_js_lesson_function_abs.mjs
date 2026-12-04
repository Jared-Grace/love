import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_map } from "./list_map.mjs";
import { text_to } from "./text_to.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_expression_absolute_value } from "./app_learn_js_lesson_expression_absolute_value.mjs";
import { app_learn_js_lesson_statement_name_negative } from "./app_learn_js_lesson_statement_name_negative.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_abs() {
  arguments_assert(arguments, 0);
  ("a function with an if: abs(n) returns -n when n is below 0 and n otherwise, Math.abs written again by hand");
  ("2026-12-04, at the human's asking: functions with an if, easiest first, after bigger");
  ("-n, taught by Minus before a name, which the human asked for 2026-12-04 so that this lesson need not show 0 - -5; a first draft here used 0 - n. A set is four questions, each pair once, shuffled, each pair one negative number and one positive. Reading backwards, the wrong program checks n > 0, so it is the positive number that has its sign turned. The wrong outputs are what that wrong program writes out, and both numbers as they were.");
  ("The writing is a first draft by Claude 2026-12-04.");
  let pairs = [
    [-6, 3],
    [4, -7],
    [-2, 9],
    [8, -5],
  ];
  function program_with(pair, condition) {
    "abs declared, returning -n in its if and n in its else, then called twice";
    let lines = [
      "function abs(n) {",
      "  if (" + condition + ") {",
      "    return -n;",
      "  } else {",
      "    return n;",
      "  }",
      "}",
      "console.log(abs(" + list_get(pair, 0) + "));",
      "console.log(abs(" + list_get(pair, 1) + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "n < 0");
    return code2;
  }
  function wrong_program_of(pair3) {
    let code4 = program_with(pair3, "n > 0");
    return code4;
  }
  function wrong_programs_of(pair4) {
    "the check the other way round";
    let v = wrong_program_of(pair4);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair5) {
    "what the wrong check writes out; and both numbers as they were";
    let v2 = wrong_program_of(pair5);
    let turned = eval_console_log_lines(v2);
    let texts = list_map(pair5, text_to);
    let unchanged = list_join_newline(texts);
    let outputs = [turned, unchanged];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "Math.abs remembered, then written as a function with an if";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_expression_absolute_value,
      ["", "Math.abs(-5)", " is ", "5", " and ", "Math.abs(5)", " is ", "5"],
    );
    let box_negative = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_negative,
      context,
      app_learn_js_lesson_statement_name_negative,
      [
        "when ",
        "n",
        " holds a negative number, ",
        "-n",
        " is a positive number",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "So a function with an if can do the same as ",
      "Math.abs",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "abs(-5)",
      " the condition ",
      "-5 < 0",
      " is ",
      "true",
      ", so ",
      "-n",
      " is returned, which is ",
      "5",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "abs(5)",
      " the condition ",
      "5 < 0",
      " is ",
      "false",
      ", so ",
      "5",
      " is returned",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([-5, 5]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Remove a minus sign",
    "return -n;",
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
