import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_move_left_from } from "./app_learn_js_lesson_function_move_left_from.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_array_splice_out } from "./app_learn_js_lesson_array_splice_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_remove_at() {
  arguments_assert(arguments, 0);
  ('a function taking the item at any index out of the array handed to it: function remove_at(list, at) { move_left_from(list, at); list.length = list.length - 1; } let words = ["joy", "peace", "love"]; remove_at(words, 1); console.log(words); writes out ["joy", "love"].');
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: taking one out, built from move_left_from and Take one off the end's length line, as Take one off the front was from move_left, so splice is no longer needed to take an item out. move_left_from leaves the last item showing twice, and setting the length one lower drops that copy.");
  ("A set is four arrays of 3 or 4 words, each with an index of 1 or 2, shuffled, so a word is taken from the middle. Reading backwards, the wrong program calls move_left_from(list, 0), left over from Take one off the front, so the front word goes rather than the one at at. The wrong output is the array without its last word, for a learner who mixes up taking one out and pop.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    {
      words: ["peace", "hope", "joy"],
      at: 1,
    },
    {
      words: ["kind", "good", "true", "fair"],
      at: 2,
    },
    {
      words: ["grace", "mercy", "faith", "hope"],
      at: 1,
    },
    {
      words: ["joy", "rest", "light", "peace"],
      at: 2,
    },
  ];
  function program_with(input, line_move) {
    "move_left_from declared, remove_at declared, the words, remove_at called, then words written out";
    let quoted = list_map(input.words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function move_left_from(list, start) {",
      "  for (let i = start; i < list.length - 1; i++) {",
      "    list[i] = list[i + 1];",
      "  }",
      "}",
      "function remove_at(list, at) {",
      line_move,
      "  list.length = list.length - 1;",
      "}",
      "let words = [" + joined + "];",
      "remove_at(words, " + input.at + ");",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "  move_left_from(list, at);");
    return code2;
  }
  function wrong_programs_of(input3) {
    "moves from 0, so the front word goes";
    let v = program_with(input3, "  move_left_from(list, 0);");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the array without its last word";
    let popped = input4.words.slice(0, -1);
    let text = js_value_console_text(popped);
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
    "Move items left from a start remembered, then the length set one lower, then the program, then JavaScript's own splice";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_move_left_from,
      [
        "",
        "move_left_from(list, start)",
        " writes over the item at ",
        "start",
        ", so the last item shows twice",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "list.length = list.length - 1;",
      " then drops the copy left at the end",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of({
      words: ["joy", "peace", "love"],
      at: 1,
    });
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_array_splice_out,
      [
        "JavaScript's own ",
        "a.splice(2, 1);",
        " does the same: it takes out the item at index ",
        "2",
      ],
    );
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Take one out at any index",
    "move_left_from(list, at);",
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
