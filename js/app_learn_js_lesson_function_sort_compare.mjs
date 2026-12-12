import { subtract } from "./subtract.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_sort_number } from "./list_sort_number.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_sort_method_numbers } from "./app_learn_js_lesson_function_sort_method_numbers.mjs";
import { app_learn_js_lesson_function_compare } from "./app_learn_js_lesson_function_compare.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_program_complete_known_write } from "./app_learn_js_program_complete_known_write.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_sort_compare() {
  arguments_assert(arguments, 0);
  ("JavaScript's own sort with a compare function: numbers.sort(compare); asks compare(a, b) about two items at a time, and compare returns -1 when a goes first, 1 when b goes first and 0 when they are the same, so the numbers go in order by size: let numbers = [...]; numbers.sort(compare); console.log(numbers);");
  ("2026-12-12, at the human's asking: the third of four lessons on JavaScript's own sort. compare is written with if and else if returning 1, -1 or 0 first, the shape sign(n) taught, because it says the rule outright; return a - b; comes next as the same answer in one line. The human picked this order over a - b alone.");
  ("2026-12-12, at the human's asking: compare is taught in its own lesson right before, so here it is known: run, but not shown, with a glass that opens it. The one new thing is handing sort a function that answers which of two items goes first. Not picked: saying sort may keep two equal items in either order, a second idea; the inputs never hold two the same.");
  ("A set is four arrays of 3 numbers of one and two digits, the same as sort reads numbers as text, shuffled. Reading backwards, the wrong program calls numbers.sort(); without compare, for a learner who thinks sort finds compare by itself, so the numbers are ordered as text. The wrong output is the numbers largest first, for a learner who mixes up which way round compare's answer goes.");
  ("Stepped through: numbers.sort(compare); is one step, and compare is not stepped into.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    [12, 5, 30],
    [9, 21, 4],
    [40, 7, 15],
    [3, 11, 8],
  ];
  let helpers = [
    "function compare(a, b) {",
    "  if (a > b) {",
    "    return 1;",
    "  } else if (a < b) {",
    "    return -1;",
    "  } else {",
    "    return 0;",
    "  }",
    "}",
  ];
  let known = list_join_newline(helpers);
  function program_with(items, line_sort) {
    "numbers, sorted by the line given, then written out; compare is known, run but not shown";
    let joined = list_join_comma_space(items);
    let lines = [
      "let numbers = [" + joined + "];",
      line_sort,
      "console.log(numbers);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, "numbers.sort(compare);");
    return code2;
  }
  function wrong_programs_of(items3) {
    "sort called without compare, so the numbers are ordered as text";
    let v = program_with(items3, "numbers.sort();");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the numbers largest first";
    let list = items4.slice();
    let by_size = list_sort_number(list);
    let largest_first = [];
    for (let i = subtract(by_size.length, 1); greater_than_equal(i, 0); i--) {
      largest_first.push(by_size[i]);
    }
    let text = js_value_console_text(largest_first);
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
    "numbers.sort() ordering as text remembered, and compare(a, b), then compare handed to sort";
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
      app_learn_js_lesson_function_compare,
      ["", "compare(a, b)", " returns ", "1", ", ", "-1", " or ", "0"],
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
    app_learn_js_div_cycle_code(box_program, [
      "Here is the program, with ",
      "compare",
      " from the previous lesson not shown:",
    ]);
    let code3 = program_of([10, 9, 2]);
    app_learn_js_program_complete_known_write(box_program, code3, known);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Sort with a compare function",
    "numbers.sort(compare);",
  );
  let lesson = app_learn_js_lesson_code_logged_wrong_programs_stepping(
    {
      name_id,
      known,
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
