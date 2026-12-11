import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_length } from "./app_learn_js_lesson_array_length.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_array_pop } from "./app_learn_js_lesson_array_pop.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_pop() {
  arguments_assert(arguments, 0);
  ('a function taking the last item off the array handed to it, by setting its length: function pop(list) { list.length = list.length - 1; } let words = ["joy", "peace", "love"]; pop(words); console.log(words); writes out ["joy", "peace"].');
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: the human agreed that setting .length counts as a base piece, since nothing else short of splice makes an array shorter. The one new thing is that list.length can be set as well as read, and setting it one lower drops the last item. Taking one off the front and taking one out at any index stand on it.");
  ("Not picked: list.pop() inside the function, which would wrap the built-in rather than show how it is made; and a program setting a.length outside any function, since push, its pair, was a function too.");
  ("A set is four arrays of 3 or 4 words, shuffled, so the array is never emptied. Reading backwards, the wrong program sets list.length to list.length, for a learner who forgets the - 1, so nothing changes. The wrong output is the array without its front word, for a learner who mixes up pop and shift.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    ["peace", "hope", "joy"],
    ["kind", "good", "true", "fair"],
    ["grace", "mercy", "faith"],
    ["joy", "rest", "light", "peace"],
  ];
  function program_with(words, line_set) {
    "pop declared, the words, pop called, then words written out";
    let quoted = list_map(words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function pop(list) {",
      line_set,
      "}",
      "let words = [" + joined + "];",
      "pop(words);",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(words2) {
    let code2 = program_with(words2, "  list.length = list.length - 1;");
    return code2;
  }
  function wrong_programs_of(words3) {
    "the length set to itself, so nothing changes";
    let v = program_with(words3, "  list.length = list.length;");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(words4) {
    "the array without its front word";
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
    "How many items an array holds remembered, then setting the length, then the program, then JavaScript's own pop";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_length,
      ["", "a.length", " is how many items ", "a", " holds"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "list.length",
      " can be set too, not only read",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "list.length = list.length - 1;",
      " makes the array one shorter, so the last item is gone",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["joy", "peace", "love"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_array_pop,
      [
        "JavaScript's own ",
        "a.pop();",
        " does the same: it takes the last item off ",
        "a",
      ],
    );
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Take one off the end",
    "list.length = list.length - 1;",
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
