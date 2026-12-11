import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_move_left } from "./app_learn_js_lesson_function_move_left.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_move_left_from() {
  arguments_assert(arguments, 0);
  ('a function moving the items of the array handed to it one place to the left, from a start index on: function move_left_from(list, start) { for (let i = start; i < list.length - 1; i++) { list[i] = list[i + 1]; } } let words = ["joy", "peace", "love"]; move_left_from(words, 1); console.log(words); writes out ["joy", "love", "love"].');
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: the step taking one out at any index stands on, as Move every item left was for the front. The one change from move_left is let i = start where it had let i = 0, so the items before start stay where they are and the item at start is written over.");
  ("A set is four arrays of 3 or 4 words, each with a start of 1 or 2, shuffled. Reading backwards, the wrong program keeps let i = 0 from move_left, so every item moves. The wrong output is the array as it was handed in, as if nothing moved.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    {
      words: ["peace", "hope", "joy"],
      start: 1,
    },
    {
      words: ["kind", "good", "true", "fair"],
      start: 2,
    },
    {
      words: ["grace", "mercy", "faith"],
      start: 1,
    },
    {
      words: ["joy", "rest", "light", "peace"],
      start: 2,
    },
  ];
  function program_with(input, line_for) {
    "move_left_from declared, the words, move_left_from called, then words written out";
    let quoted = list_map(input.words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function move_left_from(list, start) {",
      line_for,
      "    list[i] = list[i + 1];",
      "  }",
      "}",
      "let words = [" + joined + "];",
      "move_left_from(words, " + input.start + ");",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(
      input2,
      "  for (let i = start; i < list.length - 1; i++) {",
    );
    return code2;
  }
  function wrong_programs_of(input3) {
    "keeps let i = 0, so every item moves";
    let v = program_with(
      input3,
      "  for (let i = 0; i < list.length - 1; i++) {",
    );
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the array as it was handed in";
    let text = js_value_console_text(input4.words);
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
    "Move every item left remembered, then what start changes";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_move_left,
      [
        "",
        "move_left(list)",
        " moves every item one place left, so the last item shows twice",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "Starting at ",
      "let i = start",
      " in place of ",
      "let i = 0",
      " leaves the items before ",
      "start",
      " where they are",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The item at ",
      "start",
      " is written over, and the last item shows twice",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of({
      words: ["joy", "peace", "love"],
      start: 1,
    });
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Move items left from a start",
    "let i = start",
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
