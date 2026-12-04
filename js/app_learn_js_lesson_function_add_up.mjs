import { arguments_assert } from "./arguments_assert.mjs";
import { list_join } from "./list_join.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { text_to } from "./text_to.mjs";
import { list_first } from "./list_first.mjs";
import { list_last } from "./list_last.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_for_total } from "./app_learn_js_lesson_array_for_total.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_add_up() {
  arguments_assert(arguments, 0);
  ("a function with a loop: add_up(a) adds the items of an array in a for loop and returns the total, the Add them up lesson written again as a function");
  ("2026-12-04, at the human's asking: after the functions with an if, functions with a loop, easiest first");
  ("A set is four questions, each array once, shuffled. Reading backwards, the wrong program returns inside the loop, so only the first item comes back. The wrong outputs are the first item, and the last item, which is what total = a[i]; would return. Not picked: naming the function total, which is the name the loop's own total already has, so the inner one would hide it.");
  ("The writing is a first draft by Claude 2026-12-04.");
  let arrays = [
    [2, 5, 3],
    [4, 1, 6],
    [7, 3, 2],
    [1, 8, 4],
  ];
  function array_code(items) {
    let joined = list_join(items, ", ");
    let code = "[" + joined + "]";
    return code;
  }
  function program_with(items2, return_inside) {
    "add_up declared, adding every item in a for loop, then called inside console.log";
    let loop_end = return_inside
      ? ["    return total;", "  }"]
      : ["  }", "  return total;"];
    let b = list_concat(loop_end, [
      "}",
      "console.log(add_up(" + array_code(items2) + "));",
    ]);
    let lines = list_concat(
      [
        "function add_up(a) {",
        "  let total = 0;",
        "  for (let i = 0; i < a.length; i++) {",
        "    total += a[i];",
      ],
      b,
    );
    let code2 = list_join_newline(lines);
    return code2;
  }
  function program_of(items3) {
    let code3 = program_with(items3, false);
    return code3;
  }
  function wrong_programs_of(items4) {
    "return inside the loop, so the function stops after the first item";
    let v = program_with(items4, true);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items5) {
    "the first item; and the last item";
    let input = list_first(items5);
    let first = text_to(input);
    let input2 = list_last(items5);
    let last = text_to(input2);
    let outputs = [first, last];
    return outputs;
  }
  function inputs_get() {
    "each array once, shuffled";
    let order = arrays.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "Add them up remembered, then the total returned rather than written out";
    let box_remember = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      app_learn_js_lesson_array_for_total,
      [
        "",
        "total += a[i];",
        " in a loop adds every item, so after the loop ",
        "total",
        " is all the numbers added up",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A function can hold a loop, and return ",
      "total",
      " after the loop ends",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      "add_up([2, 5, 3])",
      " the input ",
      "a",
      " is ",
      "[2, 5, 3]",
      ", so ",
      "total",
      " is ",
      "2 + 5 + 3",
      " when the loop ends, which is ",
      "10",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "return total;",
      " is after the loop's ",
      "}",
      ", so it runs once, when every item has been added",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code4 = program_of([2, 5, 3]);
    let lines2 = text_split_newline(code4);
    let value = eval_console_log_lines(code4);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Return a total",
    "add_up(a)",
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
