import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { text_to } from "./text_to.mjs";
import { list_shuffle_take } from "./list_shuffle_take.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_add_1 } from "./app_learn_js_lesson_function_add_1.mjs";
import { app_learn_js_lesson_string_includes_e } from "./app_learn_js_lesson_string_includes_e.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_has_e() {
  arguments_assert(arguments, 0);
  ('a function that gives back true or false: function has_e(word) { return word.includes("e"); } then console.log(has_e("love")); writes out true');
  ("2026-12-10, at the human's asking: the one new thing before our own filter, which hands has_e to filter. One small change from Give back one more: return gives back true or false in place of a number. .includes was taught on its own long before, so the line after return is not new.");
  ("Every set holds two words with e and two without, shuffled, as the .includes lesson does, so the answers are never all one kind. The wrong program gives back the word itself. The wrong outputs are the other of true and false, and the word.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let words_with = ["love", "peace", "mercy", "obey", "grace"];
  let words_without = ["joy", "kind", "good", "faith"];
  function program_with(word, returned) {
    "has_e declared with the parameter word, returning what is written, then called inside console.log";
    let lines = [
      "function has_e(word) {",
      "  return " + returned + ";",
      "}",
      "console.log(has_e(" + json_to(word) + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(word2) {
    let code2 = program_with(word2, 'word.includes("e")');
    return code2;
  }
  function wrong_programs_of(word3) {
    "the word given back as it came in";
    let v = program_with(word3, "word");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(word4) {
    "the other of true and false; and the word";
    let found = word4.includes("e");
    let input = not(found);
    let other = text_to(input);
    let outputs = [other, word4];
    return outputs;
  }
  function inputs_get() {
    "two words with e and two without, shuffled";
    let with_two = list_shuffle_take(words_with, 2);
    let without_two = list_shuffle_take(words_without, 2);
    let order = [...with_two, ...without_two];
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    ("the one small change from ",
      fn_name("add_1"),
      ": true or false given back in place of a number");
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_add_1,
      ["", "return n + 1;", " gives back one more than the number"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_string_includes_e,
      ["", 's.includes("e")', " is ", "true", " when ", "s", " has an ", "e"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "A function can give back ",
      "true",
      " or ",
      "false",
      " the same way:",
    ]);
    app_learn_js_div_cycle_code(box, [
      "In ",
      'console.log(has_e("peace"));',
      " the parameter ",
      "word",
      " is given the value ",
      '"peace"',
    ]);
    app_learn_js_div_cycle_code(box, [
      "Then ",
      'return word.includes("e");',
      " gives back ",
      "true",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of("peace");
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Give back true or false",
    'return word.includes("e");',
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
