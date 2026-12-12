import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_sort_method_numbers } from "./app_learn_js_lesson_function_sort_method_numbers.mjs";
import { app_learn_js_lesson_function_sign } from "./app_learn_js_lesson_function_sign.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_sort_compare() {
  arguments_assert(arguments, 0);
  ("JavaScript's own sort with a compare function: numbers.sort(compare); asks compare(a, b) about two items at a time, and compare hands back -1 when a goes first, 1 when b goes first and 0 when they are the same, so the numbers go in order by size: function compare(a, b) { if (a > b) { return 1; } else if (a < b) { return -1; } else { return 0; } }");
  ("2026-12-12, at the human's asking: the third of four lessons on JavaScript's own sort. compare is written with if and else if handing back 1, -1 or 0 first, the shape sign(n) taught, because it says the rule outright; return a - b; comes next as the same answer in one line. The human picked this order over a - b alone.");
  ("The one new thing is handing sort a function that answers which of two items goes first. Not picked: saying sort may keep two equal items in either order, a second idea; the inputs never hold two the same.");
  ("A set is four arrays of 3 numbers of one and two digits, the same as sort reads numbers as text, shuffled. Reading backwards, the wrong program hands back 1 and -1 the other way about, for a learner who mixes up which way round the answer goes, so the largest comes first. The wrong output is the numbers ordered as text, as numbers.sort(); alone leaves them.");
  ("Not stepped through yet: the tracer runs only some of the functions JavaScript already has, and sort is not one of them; true once it is.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    [12, 5, 30],
    [9, 21, 4],
    [40, 7, 15],
    [3, 11, 8],
  ];
  function program_with(items, after, before) {
    "compare declared with three branches, after handed back when a > b and before when a < b, then numbers sorted with it and written out";
    let joined = list_join_comma_space(items);
    let lines = [
      "function compare(a, b) {",
      "  if (a > b) {",
      "    return " + after + ";",
      "  } else if (a < b) {",
      "    return " + before + ";",
      "  } else {",
      "    return 0;",
      "  }",
      "}",
      "let numbers = [" + joined + "];",
      "numbers.sort(compare);",
      "console.log(numbers);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, "1", "-1");
    return code2;
  }
  function wrong_programs_of(items3) {
    "1 and -1 the other way about, so the largest comes first";
    let v = program_with(items3, "-1", "1");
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
    "numbers.sort() ordering as text remembered, and sign(n), then compare handed to sort";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_sort_method_numbers,
      [
        "",
        "numbers.sort();",
        " puts numbers in order as text, so ",
        "12",
        " comes before ",
        "5",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_sign,
      ["", "sign(n)", " hands back ", "1", ", ", "-1", " or ", "0"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "numbers.sort(compare)",
      " asks ",
      "compare(a, b)",
      " about two numbers at a time",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "-1",
      " means ",
      "a",
      " goes first, ",
      "1",
      " means ",
      "b",
      " goes first, and ",
      "0",
      " means they are the same",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So the numbers go in order by size, smallest first",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([10, 9, 2]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Sort with a compare function",
    "numbers.sort(compare);",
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
