import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { not } from "./not.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_filter } from "./app_learn_js_lesson_function_filter.mjs";
import { app_learn_js_lesson_function_map_method } from "./app_learn_js_lesson_function_map_method.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_filter_method() {
  arguments_assert(arguments, 0);
  ("JavaScript's own filter: words.filter(has_e) hands back a new array of only the items has_e hands back true for, as filter(words, has_e) did, so the program no longer declares filter: let with_e = words.filter(has_e); console.log(with_e);");
  ("2026-12-10, at the human's asking that each built-in come right after the version the learner wrote: right after Keep only some items, which wrote filter, so the one new thing is the dot form, the same change JavaScript's own map made to map. Not picked: after One property from every object, which would put a lesson between the learner's filter and JavaScript's.");
  ("A set is four arrays of 3 or 4 words, shuffled, each with words with e and without, so with_e is never empty and never everything. Reading backwards, the wrong program writes out words and not with_e, for a learner who thinks .filter changes the array it is called on; it leaves words as they were. The wrong output is the words without e, for a learner who thinks the test throws out what it finds.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let inputs = [
    ["love", "joy", "peace"],
    ["kind", "grace", "good"],
    ["mercy", "faith", "obey", "joy"],
    ["good", "love", "kind"],
  ];
  function program_with(words, line_log) {
    "has_e declared, then words.filter(has_e), then an array written out";
    let quoted = list_map(words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function has_e(word) {",
      '  return word.includes("e");',
      "}",
      "let words = [" + joined + "];",
      "let with_e = words.filter(has_e);",
      line_log,
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(words2) {
    let code2 = program_with(words2, "console.log(with_e);");
    return code2;
  }
  function wrong_programs_of(words3) {
    "words written out, which .filter left as it was";
    let v = program_with(words3, "console.log(words);");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(words4) {
    "the words without e";
    let without = [];
    for (let word of words4) {
      let b = word.includes("e");
      if (not(b)) {
        without.push(word);
      }
    }
    let text = js_value_console_text(without);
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
    "the program's own filter remembered, and JavaScript's own map, then words.filter(has_e)";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_filter,
      [
        "",
        "filter(words, has_e)",
        " hands back a new array of only the words with ",
        '"e"',
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_map_method,
      ["", "items.map(double)", " does what ", "map(items, double)", " did"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "JavaScript already has ",
      "filter",
      " too, called on the array: ",
      "words.filter(has_e)",
      " does what ",
      "filter(words, has_e)",
      " did",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "words",
      " stays as it was; the words kept are in the new array, ",
      "with_e",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["peace", "kind", "obey"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "JavaScript's own filter",
    "words.filter(has_e)",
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
