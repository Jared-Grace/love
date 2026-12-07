import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_bigger } from "./app_learn_js_lesson_function_bigger.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_smaller() {
  arguments_assert(arguments, 0);
  ("a function with an if: smaller(a, b) returns a in its if and b in its else, with a < b as the condition, Math.min written again by hand as bigger was written with a > b");
  ("2026-12-07, at the human's asking: the first of the function versions still missing, numbers first, chosen from a list of lessons with no function version yet. It goes straight after bigger, which it mirrors.");
  ("A set is four questions, each pair once, shuffled; in two the first input is the smaller. Reading backwards, the wrong program has its two returns the other way round, so the bigger comes back. The wrong outputs are the bigger number, and true, which is what returning the comparison itself would write out.");
  ("The writing is a first draft by Claude 2026-12-07.");
  let pairs = [
    [9, 4],
    [3, 8],
    [7, 2],
    [5, 6],
  ];
  function program_with(pair, when_true, when_false) {
    "smaller declared, returning one input in its if and the other in its else, then called inside console.log";
    let lines = [
      "function smaller(a, b) {",
      "  if (a < b) {",
      "    return " + when_true + ";",
      "  } else {",
      "    return " + when_false + ";",
      "  }",
      "}",
      "console.log(smaller(" +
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
    "the bigger number; and true";
    let v2 = program_with(pair4, "b", "a");
    let bigger = eval_console_log_lines(v2);
    let outputs = [bigger, "true"];
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = pairs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "bigger remembered, then the same function with < in place of >";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_function_bigger,
      ["", "bigger(a, b)", " returns the bigger of ", "a", " and ", "b"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "The smaller is returned the same way, with ",
      "<",
      " in place of ",
      ">",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "smaller(10, 3)",
      " the condition ",
      "10 < 3",
      " is ",
      "false",
      ", so ",
      "return b;",
      " runs and ",
      "3",
      " is returned",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "smaller(1, 7)",
      " the condition ",
      "1 < 7",
      " is ",
      "true",
      ", so ",
      "return a;",
      " runs and ",
      "1",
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
    "Return the smaller",
    "smaller(a, b)",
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
