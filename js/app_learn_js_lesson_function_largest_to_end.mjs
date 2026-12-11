import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_sort_number } from "./list_sort_number.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_swap } from "./app_learn_js_lesson_function_swap.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_known_run } from "./app_learn_js_code_known_run.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_largest_to_end() {
  arguments_assert(arguments, 0);
  ("largest_to_end(list) walks the array handed to it once, swapping each pair of neighbours that are out of order, so the largest item ends up last: function largest_to_end(list) { for (let i = 0; i < list.length - 1; i++) { if (list[i] > list[i + 1]) { swap(list, i, i + 1); } } } on [5, 2, 7, 4] leaves [2, 5, 4, 7]");
  ("2026-12-11, at the human's asking: a second way to sort, bubble sort, whose inner loop is this function, so that once it is taught it can be hidden and stepping through the sort runs only the outer loop. The one new thing is comparing an item with its neighbour, list[i] and list[i + 1], and swapping them when they are out of order; swap, if and the loop are known. swap is passed as known, run before the program but not shown, so each call of it is one step; the human asked for this 2026-12-11.");
  ("Not picked: the name bubble, which says how it looks rather than what it does; and stopping the loop early once nothing swaps, which is a second idea.");
  ("A set is four arrays of 4 different numbers, shuffled, each one that a single walk does not put in order, so the output is visibly not sorted, only its last item placed. Reading backwards, the wrong program asks list[i] < list[i + 1], so the smallest item ends up last. The wrong output is the array sorted, for a learner who thinks one walk sorts it all.");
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
  ]);
  function program_with(items, line_if) {
    "largest_to_end calling swap, then numbers walked once and written out; swap is known, run but not shown";
    let joined = list_join_comma_space(items);
    let lines = [
      "function largest_to_end(list) {",
      "  for (let i = 0; i < list.length - 1; i++) {",
      line_if,
      "      swap(list, i, i + 1);",
      "    }",
      "  }",
      "}",
      "let numbers = [" + joined + "];",
      "largest_to_end(numbers);",
      "console.log(numbers);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, "    if (list[i] > list[i + 1]) {");
    return code2;
  }
  function wrong_programs_of(items3) {
    "asks < where it should ask >, so the smallest ends up last";
    let v = program_with(items3, "    if (list[i] < list[i + 1]) {");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the array sorted";
    let sorted = items4.slice();
    list_sort_number(sorted);
    let text = js_value_console_text(sorted);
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
    "swap remembered, then comparing neighbours and swapping them";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_swap,
      ["", "swap(list, i, j)", " swaps the items at ", "i", " and ", "j"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "list[i + 1]",
      " is the item just right of ",
      "list[i]",
    ]);
    app_learn_js_div_cycle_code(box, [
      "When ",
      "list[i]",
      " is bigger, the two swap, so the bigger one moves right",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The largest item keeps moving right until it is last",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, [
      "Here is the program, with ",
      "swap",
      " from an earlier lesson not shown:",
    ]);
    let code3 = program_of([3, 8, 1, 5]);
    let lines2 = text_split_newline(code3);
    let value = app_learn_js_code_known_run(code3, known);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Move the largest to the end",
    "if (list[i] > list[i + 1]) {",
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
