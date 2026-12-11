import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_splice_in } from "./app_learn_js_lesson_array_splice_in.mjs";
import { app_learn_js_lesson_array_unshift } from "./app_learn_js_lesson_array_unshift.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_unshift() {
  arguments_assert(arguments, 0);
  ('a function putting an item at the front of the array handed to it: function unshift(list, item) { list.splice(0, 0, item); } let words = ["joy", "peace"]; unshift(words, "love"); console.log(words); writes out ["love", "joy", "peace"]');
  ("2026-12-11, at the human's asking: the next step after JavaScript's own filter and One property from every object, on the way to sort, which needs swap. The one new thing is a function that changes the array handed to it and gives nothing back: list and words are one array, so what splice does to list shows in words. splice(0, 0, item) is Putting one in with splice at index 0, and a.unshift(x) was Adding to the front, so the function is named unshift, as JavaScript's own is, the way filter was.");
  ("Not picked: handing back a new array, as map and filter do, which would not be what a.unshift does; and writing out words[0], as Adding to the front did, since the whole array shows the rest moved along too.");
  ("A set is four arrays of 2 or 3 words, each with a word to put in, shuffled. Reading backwards, the wrong program splices at 1, for a learner who counts places from 1, so the item lands second. The wrong output is the item at the end, for a learner who mixes up unshift and push.");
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
  function program_with(input, line_splice) {
    "unshift declared, the words, unshift called, then words written out";
    let quoted = list_map(input.words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function unshift(list, item) {",
      line_splice,
      "}",
      "let words = [" + joined + "];",
      "unshift(words, " + json_to(input.item) + ");",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(input2) {
    let code2 = program_with(input2, "  list.splice(0, 0, item);");
    return code2;
  }
  function wrong_programs_of(input3) {
    "spliced at 1, so the item lands second";
    let v = program_with(input3, "  list.splice(1, 0, item);");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(input4) {
    "the item at the end";
    let pushed = input4.words.slice();
    pushed.push(input4.item);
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
    "Putting one in with splice and Adding to the front remembered, then unshift as splice at 0";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_splice_in,
      [
        "",
        "a.splice(2, 0, 7);",
        " puts ",
        "7",
        " into ",
        "a",
        " at index ",
        "2",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_array_unshift,
      ["", 'a.unshift("love");', " puts ", '"love"', " at the front of ", "a"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "list.splice(0, 0, item);",
      " puts ",
      "item",
      " in at index ",
      "0",
      ", the front",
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
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Put one at the front",
    "list.splice(0, 0, item);",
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
