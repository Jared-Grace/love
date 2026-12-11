import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_swap } from "./app_learn_js_lesson_function_swap.mjs";
import { app_learn_js_lesson_function_smallest_at_from } from "./app_learn_js_lesson_function_smallest_at_from.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_known_run } from "./app_learn_js_code_known_run.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_sort() {
  arguments_assert(arguments, 0);
  ("sort(list) puts the items of the array handed to it in order, smallest first, with one loop: for each place i it asks smallest_at_from(list, i) where the smallest item from i on is, and swap(list, i, at) puts that item at i. Both functions are the learner's own, declared above it, so every line of the sort is code the learner has written");
  ("2026-12-11, at the human's asking that the course derive what it uses from the smallest pieces, so the learner understands the code from top to bottom: sort is built from swap and Smallest from a starting place, which are built from indexes, a loop and an if. The loop calls a function that has a loop of its own, so no loop is written inside another. at is the name smallest_at_from gives back; swapping a place with itself when the smallest is already there changes nothing.");
  ("A set is four arrays of 4 different numbers, shuffled, none in order. Reading backwards, the wrong program asks smallest_at_from(list, 0) instead of smallest_at_from(list, i), so it always finds the smallest of the whole array and swaps it about. The wrong output is the array as it was, for a learner who thinks list is a copy. For every array the right answer, the wrong program's answer and the array as it was all differ, checked by running them.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let arrays = [
    [5, 2, 7, 4],
    [8, 3, 6, 1],
    [4, 9, 2, 6],
    [7, 1, 8, 3],
  ];
  let known = list_join_newline([
    "function swap(list, i, j) {",
    "  let temp = list[i];",
    "  list[i] = list[j];",
    "  list[j] = temp;",
    "}",
    "function smallest_at_from(list, start) {",
    "  let small = 10;",
    "  let at = 0;",
    "  for (let i = start; i < list.length; i++) {",
    "    if (list[i] < small) {",
    "      small = list[i];",
    "      at = i;",
    "    }",
    "  }",
    "  return at;",
    "}",
  ]);
  function program_with(items, start_asked) {
    "sort calling swap and smallest_at_from, then numbers sorted and written out; swap and smallest_at_from are known, run but not shown";
    let joined = list_join_comma_space(items);
    let lines = [
      "function sort(list) {",
      "  for (let i = 0; i < list.length; i++) {",
      "    let at = smallest_at_from(list, " + start_asked + ");",
      "    swap(list, i, at);",
      "  }",
      "}",
      "let numbers = [" + joined + "];",
      "sort(numbers);",
      "console.log(numbers);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, "i");
    return code2;
  }
  function wrong_programs_of(items3) {
    "smallest_at_from asked from 0 every time, so it finds the smallest of the whole array";
    let v = program_with(items3, "0");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the array as it was";
    let text = js_value_console_text(items4);
    let outputs = [text];
    return outputs;
  }
  function inputs_get() {
    "each array once, shuffled";
    let order = arrays.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "swap and smallest_at_from remembered, then sort calling both in one loop";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_swap,
      ["", "swap(list, i, j)", " swaps the items at ", "i", " and ", "j"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_smallest_at_from,
      [
        "",
        "smallest_at_from(list, start)",
        " gives back where the smallest item from ",
        "start",
        " on is",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "For each place ",
      "i",
      ", ",
      "sort(list)",
      " finds the smallest item from ",
      "i",
      " on and swaps it into place ",
      "i",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So the items end up in order, smallest first",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, [
      "Here is the program, with ",
      "swap",
      " and ",
      "smallest_at_from",
      " from earlier lessons not shown:",
    ]);
    let code3 = program_of([3, 8, 1, 5]);
    let lines2 = text_split_newline(code3);
    let value = app_learn_js_code_known_run(code3, known);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Sort the list",
    "sort(list)",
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
