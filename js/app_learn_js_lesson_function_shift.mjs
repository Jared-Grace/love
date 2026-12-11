import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_splice_out } from "./app_learn_js_lesson_array_splice_out.mjs";
import { app_learn_js_lesson_function_unshift } from "./app_learn_js_lesson_function_unshift.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_shift() {
  arguments_assert(arguments, 0);
  ('a function taking the first item off the array handed to it: function shift(list) { list.splice(0, 1); } let words = ["joy", "peace", "hope"]; shift(words); console.log(words); writes out ["peace", "hope"]');
  ("2026-12-11, at the human's asking: right after Put one at the front, the same shape with one change, splice(0, 1) takes one out at index 0 where splice(0, 0, item) put one in, so the function takes one input. splice(index, 1) was Taking one out with splice and a.shift() was Taking off the front, so the function is named shift, as JavaScript's own is. It gives nothing back yet, as a.shift() was first used; What shift gives back comes next.");
  ("A set is four arrays of 3 words, shuffled, so two are left and the front word has visibly gone. Reading backwards, the wrong program splices at 1, for a learner who counts places from 1, so the second word goes. The wrong output is the array without its last word, for a learner who mixes up shift and pop.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    ["joy", "peace", "hope"],
    ["kind", "good", "true"],
    ["grace", "mercy", "faith"],
    ["rest", "light", "love"],
  ];
  function program_with(words, line_splice) {
    "shift declared, the words, shift called, then words written out";
    let quoted = list_map(words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function shift(list) {",
      line_splice,
      "}",
      "let words = [" + joined + "];",
      "shift(words);",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(words2) {
    let code2 = program_with(words2, "  list.splice(0, 1);");
    return code2;
  }
  function wrong_programs_of(words3) {
    "spliced at 1, so the second word goes";
    let v = program_with(words3, "  list.splice(1, 1);");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(words4) {
    "the array without its last word";
    let popped = words4.slice(0, -1);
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
    "Taking one out with splice and Taking off the front remembered, then shift as splice of one at 0";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_splice_out,
      ["", "a.splice(2, 1);", " takes out the item at index ", "2"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_unshift,
      [
        "",
        'unshift(words, "love");',
        " changes ",
        "words",
        ", since ",
        "list",
        " is the same array",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "list.splice(0, 1);",
      " takes out the item at index ",
      "0",
      ", the front, as ",
      "a.shift();",
      " does",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["love", "joy", "peace"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Take one off the front",
    "list.splice(0, 1);",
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
