import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_sort_compare } from "./app_learn_js_lesson_function_sort_compare.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_sort_compare_minus() {
  arguments_assert(arguments, 0);
  ("compare in one line: return a - b; is below 0 when a is smaller, above 0 when a is bigger and 0 when they are the same, the same side of 0 as compare's -1, 1 and 0, so sort needs no more: function compare(a, b) { return a - b; } numbers.sort(compare);");
  ("2026-12-12, at the human's asking: the last of four lessons on JavaScript's own sort, right after compare written with if and else if, as the shorter way to write the same answer. The one new thing is that sort reads only which side of 0 the answer is on, so any number below 0 means a goes first, not only -1.");
  ("A set is four arrays of 3 numbers of one and two digits, the same as the two lessons before, shuffled. Reading backwards, the wrong program hands back b - a, for a learner who mixes up the order, so the largest comes first. The wrong output is the numbers ordered as text, as numbers.sort(); alone leaves them.");
  ("Not stepped through yet: the tracer runs only some of the functions JavaScript already has, and sort is not one of them; true once it is.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    [12, 5, 30],
    [9, 21, 4],
    [40, 7, 15],
    [3, 11, 8],
  ];
  function program_with(items, line_return) {
    "compare declared with the return given, then numbers sorted with it and written out";
    let joined = list_join_comma_space(items);
    let lines = [
      "function compare(a, b) {",
      line_return,
      "}",
      "let numbers = [" + joined + "];",
      "numbers.sort(compare);",
      "console.log(numbers);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, "  return a - b;");
    return code2;
  }
  function wrong_programs_of(items3) {
    "b - a, so the largest comes first";
    let v = program_with(items3, "  return b - a;");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the numbers ordered as text";
    let as_text = items4.slice();
    as_text.sort();
    let text = js_value_console_text(as_text);
    let outputs = [text];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "compare with if and else if remembered, then a - b on the same side of 0";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_sort_compare,
      [
        "",
        "compare(a, b)",
        " hands back ",
        "-1",
        " when ",
        "a",
        " goes first and ",
        "1",
        " when ",
        "b",
        " goes first",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "sort",
      " only looks at which side of ",
      "0",
      " the answer is on",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "a - b",
      " is below ",
      "0",
      " when ",
      "a",
      " is smaller, above ",
      "0",
      " when ",
      "a",
      " is bigger, and ",
      "0",
      " when they are the same",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      "return a - b;",
      " does what the three branches did, in one line",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([10, 9, 2]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "compare in one line",
    "return a - b;",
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
    false,
  );
  return lesson;
}
