import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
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
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_bubble_sort() {
  arguments_assert(arguments, 0);
  ("bubble sort: calling largest_to_end once for each place but the last, so the items end up in order: function bubble_sort(list) { for (let i = 0; i < list.length - 1; i++) { list = largest_to_end(list); } } on [8, 3, 6, 1] leaves [1, 3, 6, 8]");
  ("2026-12-11, at the human's asking: a second way to sort, whose inner loop is a function taught before, so stepping through runs only the outer loop. largest_to_end ends with return list; and is called as list = largest_to_end(list);, because a call handing back a value is one step, answered with what it hands back, while a call standing alone on its line is stepped into. The human picked this in the tracer's session, option 1 of three: a small tracer fix so a call stepped over keeps the changes it made to an array, and this way of writing the call.");
  ("Not picked: largest_to_end(list); standing alone, which would step through the inner loop; walking only up to the items not yet in place, which is a second idea; and stopping once a walk swaps nothing.");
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
    "  return list;",
    "}",
  ];
  function program_with(items, body) {
    "swap and largest_to_end declared, then bubble_sort with the body given, then numbers sorted, the body writing the array out after each walk";
    let joined = list_join_comma_space(items);
    let lines = helpers.slice();
    lines.push("function bubble_sort(list) {");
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
      "    list = largest_to_end(list);",
      "    console.log(list);",
      "  }",
    ]);
    return code2;
  }
  function wrong_programs_of(items3) {
    "largest_to_end called once, with no loop around it";
    let v = program_with(items3, [
      "  list = largest_to_end(list);",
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
      "Here ",
      "largest_to_end",
      " ends with ",
      "return list;",
      ", handing back the array it changed",
    ]);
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
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([3, 8, 1, 5]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Bubble sort",
    "list = largest_to_end(list);",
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
