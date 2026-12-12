import { subtract } from "./subtract.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_expression_string_order } from "./app_learn_js_lesson_expression_string_order.mjs";
import { app_learn_js_lesson_function_bubble_sort_stop } from "./app_learn_js_lesson_function_bubble_sort_stop.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_known_run } from "./app_learn_js_code_known_run.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_bubble_sort_words() {
  arguments_assert(arguments, 0);
  ("bubble sort on words: the same bubble_sort, unchanged, puts words in alphabetical order, because largest_to_end compares with >, and > on words means comes after in alphabetical order: let words = [...]; bubble_sort(words); console.log(words);");
  ("2026-12-12, at the human's asking: the learner's own sort on words comes before JavaScript's own sort on words, so the learner sees that nothing in their code needs to change, only what > means on words, which the alphabetical order lesson taught. The one new thing is the same code working on a second kind of item.");
  ("swap, largest_to_end and bubble_sort are taught, so they are known: run, but not shown. bubble_sort is the each walk shorter one, without writing the array out after each walk, since the lesson is about the order at the end. Every word is lowercase, since > puts every capital letter before every small one, which is a second idea.");
  ("A set is four arrays of 4 lowercase words, each starting with a different letter, none in order, shuffled. Reading backwards, the wrong program writes words out before sorting them, for a learner who reads the lines in any order, so the words come out as they were. The wrong output is the words in reverse order, for a learner who thinks > on words puts the later word first.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    ["peace", "love", "joy", "hope"],
    ["love", "joy", "peace", "faith"],
    ["kindness", "hope", "grace", "faith"],
    ["joy", "love", "hope", "faith"],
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
    "function bubble_sort(list) {",
    "  for (let stop = list.length; stop > 1; stop--) {",
    "    largest_to_end(list, stop);",
    "  }",
    "}",
  ];
  let known = list_join_newline(helpers);
  function program_with(items, lines_end) {
    "words, then the lines given; swap, largest_to_end and bubble_sort are known, run but not shown";
    let codes = list_map(items, json_to);
    let joined = list_join_comma_space(codes);
    let lines = ["let words = [" + joined + "];"];
    for (let line of lines_end) {
      lines.push(line);
    }
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, [
      "bubble_sort(words);",
      "console.log(words);",
    ]);
    return code2;
  }
  function wrong_programs_of(items3) {
    "words written out before they are sorted";
    let v = program_with(items3, [
      "console.log(words);",
      "bubble_sort(words);",
    ]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the words in reverse order";
    let sorted = items4.slice();
    sorted.sort();
    let reversed = [];
    for (let i = subtract(sorted.length, 1); greater_than_equal(i, 0); i--) {
      reversed.push(sorted[i]);
    }
    let text = js_value_console_text(reversed);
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
    "alphabetical order and bubble sort remembered, then the same code on words";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_expression_string_order,
      [
        "",
        '"joy" < "love"',
        " is true, since ",
        '"joy"',
        " comes before ",
        '"love"',
        " in alphabetical order",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_bubble_sort_stop,
      ["", "bubble_sort(list)", " puts the items of ", "list", " in order"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "largest_to_end",
      " compares with ",
      "list[i] > list[i + 1]",
      ", and ",
      ">",
      " works on words too",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So the same ",
      "bubble_sort",
      ", unchanged, puts words in alphabetical order",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, [
      "Here is the program, with ",
      "swap",
      ", ",
      "largest_to_end",
      " and ",
      "bubble_sort",
      " from earlier lessons not shown:",
    ]);
    let code3 = program_of(["joy", "peace", "hope"]);
    let lines2 = text_split_newline(code3);
    let value = app_learn_js_code_known_run(code3, known);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Bubble sort on words",
    "bubble_sort(words);",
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
