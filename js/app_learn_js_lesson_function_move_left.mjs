import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_move_right } from "./app_learn_js_lesson_function_move_right.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_move_left() {
  arguments_assert(arguments, 0);
  ('a function moving every item of the array handed to it one place to the left, from index writes alone: function move_left(list) { for (let i = 0; i < list.length - 1; i++) { list[i] = list[i + 1]; } } let words = ["joy", "peace", "love"]; move_left(words); console.log(words); writes out ["peace", "love", "love"].');
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: the step taking one off the front stands on, as Move every item right was for putting one at the front. It runs up, where Move every item right ran down, so each item is copied before it is written over; it stops before the last index, since nothing sits to the right of the last item, so the last item shows twice.");
  ("A set is four arrays of 3 or 4 words, shuffled. Reading backwards, the wrong program starts at i = 1, for a learner who counts places from 1, so the front word stays. The wrong output is every word moved and the front one lost, with the last place gone, which is shift's answer and not this function's.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    ["peace", "hope", "joy"],
    ["kind", "good", "true", "fair"],
    ["grace", "mercy", "faith"],
    ["joy", "rest", "light", "peace"],
  ];
  function program_with(words, line_for) {
    "move_left declared, the words, move_left called, then words written out";
    let quoted = list_map(words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function move_left(list) {",
      line_for,
      "    list[i] = list[i + 1];",
      "  }",
      "}",
      "let words = [" + joined + "];",
      "move_left(words);",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(words2) {
    let code2 = program_with(
      words2,
      "  for (let i = 0; i < list.length - 1; i++) {",
    );
    return code2;
  }
  function wrong_programs_of(words3) {
    "starts at 1, so the front word stays";
    let v = program_with(
      words3,
      "  for (let i = 1; i < list.length - 1; i++) {",
    );
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(words4) {
    "the front word lost and the last place gone, as shift gives";
    let rest = words4.slice(1);
    let text = js_value_console_text(rest);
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
    "Move every item right remembered, then copying from the right while running up";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_move_right,
      [
        "",
        "list[i] = list[i - 1];",
        " copies the item on the left, running down",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "list[i] = list[i + 1];",
      " copies the item on the right of ",
      "i",
      " into ",
      "i",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Running up from ",
      "0",
      ", each item is copied before it is written over",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "i < list.length - 1",
      " stops before the last index, since nothing is on its right, so the last item shows twice",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["joy", "peace", "love"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Move every item left",
    "list[i] = list[i + 1];",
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
