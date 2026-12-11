import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_sort_number } from "./list_sort_number.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { less_than } from "./less_than.mjs";
import { subtract } from "./subtract.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_largest_to_end_stop } from "./app_learn_js_lesson_function_largest_to_end_stop.mjs";
import { app_learn_js_lesson_function_bubble_sort } from "./app_learn_js_lesson_function_bubble_sort.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_known_run } from "./app_learn_js_code_known_run.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_bubble_sort_stop() {
  arguments_assert(arguments, 0);
  ("bubble sort with a stop place: stop counts down from the length, so each walk ends before the items already in place: function bubble_sort(list) { for (let stop = list.length; stop > 1; stop--) { largest_to_end(list, stop); console.log(list); } } on [8, 3, 6, 1] writes out [3, 6, 1, 8], [3, 1, 6, 8], [1, 3, 6, 8]");
  ("2026-12-11, at the human's asking: bubble sort without the full n times n work. After each walk one more item is in place at the end, so the next walk can stop before it; stop starts at list.length and goes down by one each time. The one new thing is handing the loop's counter to largest_to_end as its stop; counting down is taught in moving items right. The output is the same as in Bubble sort, as the items skipped were already in place.");
  ("swap and largest_to_end are known, as in Bubble sort: run before the program but not shown, and each call of one is a single step, so its loop is not stepped through inside this one.");
  ("Not picked: keeping the counter i counting up and handing list.length - i, which asks the learner to work out a sum where a name can say it.");
  ("A set is four arrays of 4 different numbers, shuffled, each one that needs every walk. Reading backwards, the wrong program asks stop > 2, so the last walk, over the first two items, never runs and they can stay out of order. The wrong output is the array sorted on every line, for a learner who thinks one walk sorts it all.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let arrays = [
    [8, 3, 6, 1],
    [5, 2, 7, 1],
    [9, 4, 6, 2],
    [6, 3, 8, 2],
  ];
  let helpers = [
    "function swap(list, i, j) {",
    "  let temp = list[i];",
    "  list[i] = list[j];",
    "  list[j] = temp;",
    "}",
    "function largest_to_end(list, stop) {",
    "  for (let i = 0; i < stop - 1; i++) {",
    "    if (list[i] > list[i + 1]) {",
    "      swap(list, i, i + 1);",
    "    }",
    "  }",
    "}",
  ];
  let known = list_join_newline(helpers);
  function program_with(items, line_for) {
    "bubble_sort with the loop given, writing the array out after each walk, then numbers sorted; swap and largest_to_end are known, run but not shown";
    let joined = list_join_comma_space(items);
    let lines = ["function bubble_sort(list) {"];
    lines.push(line_for);
    lines.push("    largest_to_end(list, stop);");
    lines.push("    console.log(list);");
    lines.push("  }");
    lines.push("}");
    lines.push("let numbers = [" + joined + "];");
    lines.push("bubble_sort(numbers);");
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(
      items2,
      "  for (let stop = list.length; stop > 1; stop--) {",
    );
    return code2;
  }
  function wrong_programs_of(items3) {
    "stop > 2, so the last walk never runs";
    let v = program_with(
      items3,
      "  for (let stop = list.length; stop > 2; stop--) {",
    );
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the array sorted on every line, for a learner who thinks one walk sorts it all";
    let sorted = items4.slice();
    list_sort_number(sorted);
    let line = js_value_console_text(sorted);
    let lines3 = [];
    for (let i = 0; less_than(i, subtract(items4.length, 1)); i++) {
      lines3.push(line);
    }
    let text = list_join_newline(lines3);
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
    "the stop place and bubble sort remembered, then stop counting down";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_largest_to_end_stop,
      [
        "",
        "largest_to_end(list, stop)",
        " walks only the items before ",
        "stop",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_bubble_sort,
      ["Each walk puts one more item in its place at the end"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "So the next walk can stop before it: ",
      "stop",
      " starts at ",
      "list.length",
      " and goes down by one after each walk",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Each walk is one shorter than the one before, and the output is the same",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, [
      "Here is the program, with ",
      "swap",
      " and ",
      "largest_to_end",
      " from earlier lessons not shown:",
    ]);
    let code3 = program_of([3, 8, 1, 5]);
    let lines2 = text_split_newline(code3);
    let value = app_learn_js_code_known_run(code3, known);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Bubble sort, each walk shorter",
    "largest_to_end(list, stop)",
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
