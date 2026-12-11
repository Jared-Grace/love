import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_set } from "./app_learn_js_lesson_array_set.mjs";
import { app_learn_js_lesson_array_length } from "./app_learn_js_lesson_array_length.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_array_push } from "./app_learn_js_lesson_array_push.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_push() {
  arguments_assert(arguments, 0);
  ('a function adding an item at the end of the array handed to it, from index writes alone: function push(list, item) { list[list.length] = item; } let words = ["joy", "peace"]; push(words, "love"); console.log(words); writes out ["joy", "peace", "love"].');
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: the first of the array changers built from the base alone, so that unshift and putting one in can stand on it rather than on splice. The one new thing is that list.length is one past the last index, so setting the item there makes the array one longer.");
  ("Not picked: list.push(item) inside the function, which would wrap the built-in rather than show how it is made.");
  ("A set is four arrays of 2 or 3 words, each with a word to put in, shuffled. Reading backwards, the wrong program sets list[list.length - 1], for a learner who takes the length for the last index, so the item takes the place of the last word. The wrong output is the item at the front.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    {
      words: ["peace", "hope"],
      item: "joy",
    },
    {
      words: ["kind", "good", "true"],
      item: "love",
    },
    {
      words: ["grace", "mercy"],
      item: "faith",
    },
    {
      words: ["joy", "rest", "light"],
      item: "peace",
    },
  ];
  function program_with(input, line_set) {
    "push declared, the words, push called, then words written out";
    let quoted = list_map(input.words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function push(list, item) {",
      line_set,
      "}",
      "let words = [" + joined + "];",
      "push(words, " + json_to(input.item) + ");",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "  list[list.length] = item;");
    return code2;
  }
  function wrong_programs_of(input3) {
    "set at the last index, so the item takes the last word's place";
    let v = program_with(input3, "  list[list.length - 1] = item;");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the item at the front";
    let fronted = [input4.item, ...input4.words];
    let text = js_value_console_text(fronted);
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
    "Setting an item and How many items an array holds remembered, then why list.length is past the end, then JavaScript's own push";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_set,
      ["", 'a[1] = "kindness";', " puts ", '"kindness"', " at index ", "1"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_array_length,
      ["", "a.length", " is how many items ", "a", " holds"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "Indexes start at ",
      "0",
      ", so the last index is one less than ",
      "list.length",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "list[list.length] = item;",
      " puts ",
      "item",
      " just past the end, and the array grows by one",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "list",
      " is the same array as ",
      "words",
      ", so the change shows in ",
      "words",
      " too",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of({
      words: ["joy", "peace"],
      item: "love",
    });
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
    let parent3 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent3,
      context,
      app_learn_js_lesson_array_push,
      [
        "JavaScript's own ",
        'a.push("love");',
        " does the same: it puts ",
        '"love"',
        " at the end of ",
        "a",
      ],
    );
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Add one at the end",
    "list[list.length] = item;",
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
