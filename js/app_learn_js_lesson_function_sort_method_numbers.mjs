import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_sort_number } from "./list_sort_number.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_sort_method } from "./app_learn_js_lesson_function_sort_method.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_sort_method_numbers() {
  arguments_assert(arguments, 0);
  ("JavaScript's own sort, on numbers: numbers.sort(); turns every item into text and puts the texts in order, so 12 comes before 5, since 1 comes before 5: let numbers = [12, 5, 30]; numbers.sort(); console.log(numbers); writes out [12, 30, 5]");
  ("2026-12-12, at the human's asking: the second of four lessons on JavaScript's own sort, right after it sorts words; the one new thing is that sort reads numbers as text. The next lesson hands it a compare function so numbers go in order by size.");
  ("A set is four arrays of 3 numbers, each with numbers of one and two digits, so their order as text is not their order by size, shuffled. Reading backwards, the wrong program writes numbers out before sorting them, as in JavaScript's own sort. The wrong output is the numbers in order by size, for a learner who expects sort to order numbers as numbers.");
  ("Not stepped through yet: the tracer runs only some of the functions JavaScript already has, and sort is not one of them; true once it is.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    [12, 5, 30],
    [9, 21, 4],
    [40, 7, 15],
    [3, 11, 8],
  ];
  function program_with(items, lines_end) {
    "numbers, then the lines given";
    let joined = list_join_comma_space(items);
    let lines = ["let numbers = [" + joined + "];"];
    for (let line of lines_end) {
      lines.push(line);
    }
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, [
      "numbers.sort();",
      "console.log(numbers);",
    ]);
    return code2;
  }
  function wrong_programs_of(items3) {
    "numbers written out before they are sorted";
    let v = program_with(items3, ["console.log(numbers);", "numbers.sort();"]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the numbers in order by size";
    let by_size = list_sort_number(items4);
    let text = js_value_console_text(by_size);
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
    "words.sort() remembered, then numbers.sort() ordering them as text";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_sort_method,
      ["", "words.sort();", " puts the words in order, as in a dictionary"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "sort",
      " turns every item into text first, even a number",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      "12",
      " comes before ",
      "5",
      ", since the text ",
      '"12"',
      " starts with ",
      '"1"',
      ", which comes before ",
      '"5"',
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([10, 9, 2]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "sort reads numbers as text",
    "numbers.sort();",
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
