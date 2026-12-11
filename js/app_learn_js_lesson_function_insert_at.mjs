import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_move_right_from } from "./app_learn_js_lesson_function_move_right_from.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_array_splice_in } from "./app_learn_js_lesson_array_splice_in.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_insert_at() {
  arguments_assert(arguments, 0);
  ('a function putting an item into the array handed to it at any index: function insert_at(list, at, item) { move_right_from(list, at); list[at] = item; } let words = ["joy", "love"]; insert_at(words, 1, "peace"); console.log(words); writes out ["joy", "peace", "love"].');
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: putting one in, built from move_right_from and one index write, as Put one at the front was from move_right, so splice is no longer needed to put an item in. move_right_from leaves the item at at showing twice, and list[at] = item writes the new item over that copy.");
  ("A set is four arrays of 2 or 3 words, each with an index of 1 or 2 and a word to put in, shuffled. Reading backwards, the wrong program sets list[0], left over from Put one at the front, so the front word is written over and the word at at stays twice. The wrong output is the item at the end, for a learner who mixes up putting one in and push.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    {
      words: ["peace", "hope"],
      at: 1,
      item: "joy",
    },
    {
      words: ["kind", "good", "true"],
      at: 2,
      item: "love",
    },
    {
      words: ["grace", "faith", "mercy"],
      at: 1,
      item: "hope",
    },
    {
      words: ["joy", "rest", "light"],
      at: 2,
      item: "peace",
    },
  ];
  function program_with(input, line_set) {
    "move_right_from declared, insert_at declared, the words, insert_at called, then words written out";
    let quoted = list_map(input.words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function move_right_from(list, start) {",
      "  for (let i = list.length; i > start; i--) {",
      "    list[i] = list[i - 1];",
      "  }",
      "}",
      "function insert_at(list, at, item) {",
      "  move_right_from(list, at);",
      line_set,
      "}",
      "let words = [" + joined + "];",
      "insert_at(words, " + input.at + ", " + json_to(input.item) + ");",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "  list[at] = item;");
    return code2;
  }
  function wrong_programs_of(input3) {
    "sets list[0], so the front word is written over";
    let v = program_with(input3, "  list[0] = item;");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the item at the end";
    let pushed = [...input4.words, input4.item];
    let text = js_value_console_text(pushed);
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
    "Move items right from a start remembered, then the item set at at, then the program, then JavaScript's own splice";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_move_right_from,
      [
        "",
        "move_right_from(list, start)",
        " moves the items from ",
        "start",
        " on one place right, so the item at ",
        "start",
        " shows twice",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "list[at] = item;",
      " then puts ",
      "item",
      " at ",
      "at",
      ", over the copy left there",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of({
      words: ["joy", "love"],
      at: 1,
      item: "peace",
    });
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_array_splice_in,
      [
        "JavaScript's own ",
        "a.splice(2, 0, 7);",
        " does the same: it puts ",
        "7",
        " into ",
        "a",
        " at index ",
        "2",
      ],
    );
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Put one in at any index",
    "list[at] = item;",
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
