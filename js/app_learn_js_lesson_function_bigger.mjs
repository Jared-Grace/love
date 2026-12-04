import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_input_two_if } from "./app_learn_js_lesson_function_input_two_if.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_bigger() {
  arguments_assert(arguments, 0);
  ("a function with an if: bigger(a, b) returns a in its if and b in its else, the show_bigger lesson written again so the bigger number comes back rather than being written out");
  ("2026-12-04, at the human's asking: after the one-line functions, functions with an if, easiest first");
  ("A set is four questions, each pair once, shuffled; in two the first input is the bigger. Reading backwards, the wrong program has its two returns the other way round, so the smaller comes back. The wrong outputs are the smaller number, and true, which is what returning the comparison itself would write out.");
  ("The writing is a first draft by Claude 2026-12-04.");
  let pairs = [
    [9, 4],
    [3, 8],
    [7, 2],
    [5, 6],
  ];
  function program_with(pair, when_true, when_false) {
    "bigger declared, returning one input in its if and the other in its else, then called inside console.log";
    let lines = [
      "function bigger(a, b) {",
      "  if (a > b) {",
      "    return " + when_true + ";",
      "  } else {",
      "    return " + when_false + ";",
      "  }",
      "}",
      "console.log(bigger(" +
        list_get(pair, 0) +
        ", " +
        list_get(pair, 1) +
        "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "a", "b");
    return code2;
  }
  function wrong_programs_of(pair3) {
    "the two returns the other way round";
    let v = program_with(pair3, "b", "a");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair4) {
    "the smaller number; and true";
    let v2 = program_with(pair4, "b", "a");
    let smaller = eval_console_log_lines(v2);
    let outputs = [smaller, "true"];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "show_bigger remembered, then the bigger returned rather than written out";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_function_input_two_if,
      [
        "",
        "show_bigger(a, b)",
        " writes out the bigger of ",
        "a",
        " and ",
        "b",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A function can return the bigger input instead of writing it out",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "bigger(10, 3)",
      " the condition ",
      "10 > 3",
      " is ",
      "true",
      ", so ",
      "return a;",
      " runs and ",
      "10",
      " is returned",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "bigger(1, 7)",
      " the condition ",
      "1 > 7",
      " is ",
      "false",
      ", so ",
      "return b;",
      " runs and ",
      "7",
      " is returned",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([10, 3]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Return the bigger",
    "bigger(a, b)",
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
