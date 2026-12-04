import { arguments_assert } from "./arguments_assert.mjs";
import { list_join } from "./list_join.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { text_to } from "./text_to.mjs";
import { list_last } from "./list_last.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_for_biggest } from "./app_learn_js_lesson_array_for_biggest.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_biggest() {
  arguments_assert(arguments, 0);
  ("a function with a loop: biggest(a) keeps the biggest item seen in a for loop and returns it, the biggest lesson written again as a function");
  ("2026-12-04, at the human's asking: functions with a loop, easiest first; after add_up, since the loop here holds an if");
  ("A set is four questions, each array once, shuffled. The biggest number is never first and never last, so neither wrong output is ever the right one. Reading backwards, the wrong program compares with <, so big stays 0. The wrong outputs are 0, and the last item, which is what big = a[i]; with no if around it would return.");
  ("The writing is a first draft by Claude 2026-12-04.");
  let arrays = [
    [6, 9, 2],
    [1, 7, 4],
    [5, 8, 3],
    [2, 6, 1],
  ];
  function program_with(items, comparison) {
    "biggest declared, keeping the biggest item in a for loop, then called inside console.log";
    let joined = list_join(items, ", ");
    let lines = [
      "function biggest(a) {",
      "  let big = 0;",
      "  for (let i = 0; i < a.length; i++) {",
      "    if (a[i] " + comparison + " big) {",
      "      big = a[i];",
      "    }",
      "  }",
      "  return big;",
      "}",
      "console.log(biggest([" + joined + "]));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, ">");
    return code2;
  }
  function wrong_programs_of(items3) {
    "< in place of >, so big stays 0";
    let v = program_with(items3, "<");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "0; and the last item";
    let input = list_last(items4);
    let last = text_to(input);
    let outputs = ["0", last];
    return outputs;
  }
  function inputs_get() {
    "each array once, shuffled";
    let order = arrays.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the biggest lesson remembered, then big returned rather than written out";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_array_for_biggest,
      [
        "",
        "if (a[i] > big) { big = a[i]; }",
        " in a loop keeps the biggest item in ",
        "big",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A function can return ",
      "big",
      " after the loop ends",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "biggest([3, 8, 5])",
      " the value of ",
      "big",
      " goes ",
      "0",
      ", then ",
      "3",
      ", then ",
      "8",
      ", and stays ",
      "8",
      " because ",
      "5 > 8",
      " is ",
      "false",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      "return big;",
      " returns ",
      "8",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([3, 8, 5]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Return the biggest",
    "biggest(a)",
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
