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
import { app_learn_js_lesson_function_largest_to_end } from "./app_learn_js_lesson_function_largest_to_end.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_known_run } from "./app_learn_js_code_known_run.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_bubble_sort() {
  arguments_assert(arguments, 0);
  ("bubble sort: calling largest_to_end once for each place but the last, so the items end up in order: function bubble_sort(list) { for (let i = 0; i < list.length - 1; i++) { largest_to_end(list); console.log(list); } } on [8, 3, 6, 1] writes out [3, 6, 1, 8], [3, 1, 6, 8], [1, 3, 6, 8]");
  ("2026-12-11, at the human's asking: a second way to sort, whose inner loop is a function taught before, so stepping through runs only the outer loop. swap and largest_to_end are known: run before the program but not shown, and each call of one is a single step, so largest_to_end(list); needs no return. The human asked for this after a first version had largest_to_end end with return list; only to suit the step-through.");
  ("Not picked: list = largest_to_end(list); with return list;, the first version, which showed the learner a return they had no use for; walking only up to the items not yet in place, which is a second idea; and stopping once a walk swaps nothing.");
  ("A set is four arrays of 4 different numbers, shuffled, each one that a single walk does not put in order. Reading backwards, the wrong program calls largest_to_end once with no loop around it, for a learner who thinks one walk sorts it all. The wrong output is the array already sorted on every line, for the same learner reading the right program.");
  ("2026-12-11, at the human's asking: bubble_sort writes the array out after each walk, console.log(list) inside its loop, so the output shows one more item placed at the end each time; the console.log(numbers) after the call is dropped, since it would only repeat the last line.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let arrays = [
    [5, 2, 7, 4],
    [8, 3, 6, 1],
    [4, 9, 2, 6],
    [7, 1, 8, 3],
  ];
  let helpers = [
    "function swap(list, i, j) {",
    "  let temp = list[i];",
    "  list[i] = list[j];",
    "  list[j] = temp;",
    "}",
    "function largest_to_end(list) {",
    "  for (let i = 0; i < list.length - 1; i++) {",
    "    if (list[i] > list[i + 1]) {",
    "      swap(list, i, i + 1);",
    "    }",
    "  }",
    "}",
  ];
  let known = list_join_newline(helpers);
  function program_with(items, body) {
    "bubble_sort with the body given, then numbers sorted, the body writing the array out after each walk; swap and largest_to_end are known, run but not shown";
    let joined = list_join_comma_space(items);
    let lines = ["function bubble_sort(list) {"];
    for (let line of body) {
      lines.push(line);
    }
    lines.push("}");
    lines.push("let numbers = [" + joined + "];");
    lines.push("bubble_sort(numbers);");
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, [
      "  for (let i = 0; i < list.length - 1; i++) {",
      "    largest_to_end(list);",
      "    console.log(list);",
      "  }",
    ]);
    return code2;
  }
  function wrong_programs_of(items3) {
    "largest_to_end called once, with no loop around it";
    let v = program_with(items3, [
      "  largest_to_end(list);",
      "  console.log(list);",
    ]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the array sorted after every walk, for a learner who thinks one walk sorts it all";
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
    "largest_to_end remembered, then handing the array back, then calling it once for each place";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_largest_to_end,
      [
        "",
        "largest_to_end(list)",
        " swaps each pair of neighbours that are out of order, so the largest item ends up last",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "Each walk puts one more item in its place at the end, so ",
      "bubble_sort(list)",
      " walks once for each place but the last",
    ]);
    app_learn_js_div_cycle_code(box, [
      "After each walk, ",
      "console.log(list)",
      " writes the array out, so you can watch the order grow from the end",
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
    "Bubble sort",
    "largest_to_end(list);",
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
