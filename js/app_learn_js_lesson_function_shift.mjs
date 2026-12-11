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
import { app_learn_js_lesson_function_pop } from "./app_learn_js_lesson_function_pop.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_array_shift } from "./app_learn_js_lesson_array_shift.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_shift() {
  arguments_assert(arguments, 0);
  ('a function taking the first item off the array handed to it: function shift(list) { move_left(list); list.length = list.length - 1; } let words = ["joy", "peace", "hope"]; shift(words); console.log(words); writes out ["peace", "hope"]');
  ("2026-12-11, at the human's asking: right after Put one at the front, the same shape with one change, splice(0, 1) takes one out at index 0 where splice(0, 0, item) put one in, so the function takes one input. splice(index, 1) was Taking one out with splice and a.shift() was Taking off the front, so the function is named shift, as JavaScript's own is. It gives nothing back yet, as a.shift() was first used; What shift gives back comes next.");
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: rebuilt on move_left and Take one off the end's length line, where it first stood on splice. move_left leaves the last item showing twice, and setting the length one lower drops that copy.");
  ("A set is four arrays of 3 words, shuffled, so two are left and the front word has visibly gone. Reading backwards, the wrong program sets the length before move_left, for a learner who thinks the order does not matter, so the last word goes and the second shows twice. The wrong output is the array without its last word, for a learner who mixes up shift and pop.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    ["joy", "peace", "hope"],
    ["kind", "good", "true"],
    ["grace", "mercy", "faith"],
    ["rest", "light", "love"],
  ];
  function program_with(words, lines_body) {
    "move_left declared, shift declared, the words, shift called, then words written out";
    let quoted = list_map(words, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function move_left(list) {",
      "  for (let i = 0; i < list.length - 1; i++) {",
      "    list[i] = list[i + 1];",
      "  }",
      "}",
      "function shift(list) {",
      ...lines_body,
      "}",
      "let words = [" + joined + "];",
      "shift(words);",
      "console.log(words);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(words2) {
    let code2 = program_with(words2, [
      "  move_left(list);",
      "  list.length = list.length - 1;",
    ]);
    return code2;
  }
  function wrong_programs_of(words3) {
    "the length set first, so the last word goes and the second shows twice";
    let v = program_with(words3, [
      "  list.length = list.length - 1;",
      "  move_left(list);",
    ]);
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
    "Move every item left and Take one off the end remembered, then the two together, then the program, then JavaScript's own shift";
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
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_pop,
      ["", "list.length = list.length - 1;", " takes the last item off"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "After ",
      "move_left(list);",
      ", setting the length one lower drops the copy left at the end",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["love", "joy", "peace"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
    let parent3 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent3,
      context,
      app_learn_js_lesson_array_shift,
      [
        "JavaScript's own ",
        "a.shift();",
        " does the same: it takes the front item off ",
        "a",
      ],
    );
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Take one off the front",
    "move_left(list);",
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
