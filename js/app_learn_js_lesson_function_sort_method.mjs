import { subtract } from "./subtract.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_sort } from "./app_learn_js_lesson_function_sort.mjs";
import { app_learn_js_lesson_function_map_method } from "./app_learn_js_lesson_function_map_method.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_sort_method() {
  arguments_assert(arguments, 0);
  ("JavaScript's own sort, on words: words.sort(); puts the words of the array in order, as in a dictionary, changing the array itself, as sort(list) did: let words = [...]; words.sort(); console.log(words);");
  ("2026-12-12, at the human's asking: JavaScript's own sort comes after the sort lessons the learner wrote, in four lessons: on words, where it is right; on numbers, where it orders them as text; with a compare function written with if and else if, handing back -1, 0 or 1; and with return a - b;, the same answer in one line. Words come first, at the human's asking, so the learner meets sort working before meeting the trap.");
  ("Every word is lowercase, since sort puts every capital letter before every small one, which is a second idea. Not picked: let sorted = words.sort();, which hides that sort changes words itself.");
  ("A set is four arrays of 3 or 4 lowercase words, each starting with a different letter, none in order, shuffled. Reading backwards, the wrong program writes words out before sorting them, for a learner who reads the lines in any order, so the words come out as they were. The wrong output is the words in reverse order, for a learner who thinks sort puts the last word first.");
  ("Not stepped through yet: the tracer runs only some of the functions JavaScript already has, and sort is not one of them; true once it is.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    ["peace", "joy", "love"],
    ["kindness", "hope", "faith", "grace"],
    ["love", "goodness", "joy"],
    ["peace", "faith", "kindness", "hope"],
  ];
  function program_with(items, lines_end) {
    "words, then the lines given";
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
    let code2 = program_with(items2, ["words.sort();", "console.log(words);"]);
    return code2;
  }
  function wrong_programs_of(items3) {
    "words written out before they are sorted";
    let v = program_with(items3, ["console.log(words);", "words.sort();"]);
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
    "the program's own sort remembered, and items.map(double), then words.sort()";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_sort,
      [
        "",
        "sort(list)",
        " puts the items of ",
        "list",
        " in order, smallest first",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_map_method,
      [
        "JavaScript already has ",
        "map",
        ", called on the array: ",
        "items.map(double)",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "JavaScript already has ",
      "sort",
      " too, called on the array: ",
      "words.sort();",
      " puts the words in order, as in a dictionary",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Like ",
      "sort(list)",
      ", it changes the array itself, so ",
      "words",
      " is in order afterwards",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["joy", "peace", "hope"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "JavaScript's own sort",
    "words.sort();",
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
