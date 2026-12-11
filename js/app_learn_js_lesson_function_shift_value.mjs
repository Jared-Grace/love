import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { subtract } from "./subtract.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_shift_value } from "./app_learn_js_lesson_array_shift_value.mjs";
import { app_learn_js_lesson_function_shift } from "./app_learn_js_lesson_function_shift.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_shift_value() {
  arguments_assert(arguments, 0);
  ('shift giving back the item it takes off, as a.shift() does: function shift(list) { let item = list[0]; move_left(list); list.length = list.length - 1; return item; } let words = ["joy", "peace", "hope"]; let first = shift(words); console.log(first); writes out joy');
  ("2026-12-11, at the human's asking: right after Take one off the front, the same function with one change, it keeps list[0] in item before the splice and hands it back, as What shift gives back did with a.shift(). item is read before the splice because afterwards list[0] is the next word.");
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: rebuilt on Take one off the front's move_left and length line, where it first stood on splice; item is still read first, because after move_left list[0] is the next word.");
  ("Inside the item is item; outside it is first, a different name, so neither hides the other. Not picked: let first inside too, which would hide the first outside.");
  ("A set is four arrays of 3 words, shuffled. Reading backwards, the wrong program hands back list[0] after the splice, for a learner who thinks the splice can come first, and so writes out the second word. The wrong output is the last word, for a learner who mixes up shift and pop.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    ["joy", "peace", "hope"],
    ["kind", "good", "true"],
    ["grace", "mercy", "faith"],
    ["rest", "light", "love"],
  ];
  function program_with(words, body) {
    "move_left declared, shift declared, the words, shift called and kept in first, then first written out";
    let quoted = list_map(words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function move_left(list) {",
      "  for (let i = 0; i < list.length - 1; i++) {",
      "    list[i] = list[i + 1];",
      "  }",
      "}",
      "function shift(list) {",
    ]
      .concat(body)
      .concat([
        "}",
        "let words = [" + joined + "];",
        "let first = shift(words);",
        "console.log(first);",
      ]);
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(words2) {
    let code2 = program_with(words2, [
      "  let item = list[0];",
      "  move_left(list);",
      "  list.length = list.length - 1;",
      "  return item;",
    ]);
    return code2;
  }
  function wrong_programs_of(words3) {
    "list[0] handed back after move_left, so the second word";
    let v = program_with(words3, [
      "  move_left(list);",
      "  list.length = list.length - 1;",
      "  return list[0];",
    ]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(words4) {
    "the last word";
    let last = words4[subtract(words4.length, 1)];
    let text = js_value_console_text(last);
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
    "What shift gives back and Take one off the front remembered, then shift keeping list[0] and handing it back";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_shift_value,
      ["", "a.shift()", " gives back the item it takes off the front"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_shift,
      ["", "shift(list)", " takes off the front of ", "list"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "let item = list[0];",
      " keeps the front item before ",
      "move_left(list);",
      " writes over it; then ",
      "return item;",
      " hands it back",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["love", "joy", "peace"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Give back the one taken off",
    "return item;",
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
