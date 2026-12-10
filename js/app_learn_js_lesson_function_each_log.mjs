import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_each } from "./app_learn_js_lesson_function_each.mjs";
import { app_learn_js_lesson_function_call_input } from "./app_learn_js_lesson_function_call_input.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_each_log() {
  arguments_assert(arguments, 0);
  ("a function handed to each as it is: each(a, console.log); calls console.log for every item, with no log of its own in between");
  ("2026-12-09, at the human's asking: right after each(a, log), since log only called console.log; the plan is to hand functions over as they are once each is taught. It joins call(console.log, word) and each(a, log). The function before was named show until 2026-12-10, renamed log at the human's asking. Not picked: a.forEach(console.log), which hands over the item, its place and the whole array, so it writes out three things on every line.");
  ("A set is four arrays of 2, 3, 4 and 3 words, shuffled. Reading backwards, the wrong program loops while i <= list.length, one place past the end, so it writes out undefined last. The wrong output is every item on one line, for a learner who thinks console.log is handed the whole array at once.");
  ("The writing is a first draft by Claude 2026-12-09.");
  ("2026-12-10: the title is Hand JavaScript's own function to each, not Hand console.log to each, since a title's words are plain text and code there loses its code look; it pairs with the next lesson, Hand your own function to each.");
  let inputs = [
    ["love", "joy"],
    ["peace", "kindness", "goodness"],
    ["joy", "peace", "love", "hope"],
    ["faith", "hope", "love"],
  ];
  function program_with(items, line_for) {
    "each declared with its loop, then each(a, console.log)";
    let codes = list_map(items, json_to);
    let joined = list_join_comma_space(codes);
    let lines = [
      "function each(list, f) {",
      line_for,
      "    f(list[i]);",
      "  }",
      "}",
      "let a = [" + joined + "];",
      "each(a, console.log);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(
      items2,
      "  for (let i = 0; i < list.length; i++) {",
    );
    return code2;
  }
  function wrong_programs_of(items3) {
    "one place past the end";
    let v = program_with(items3, "  for (let i = 0; i <= list.length; i++) {");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "every item on one line";
    let line = items4.join(" ");
    let outputs = [line];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "each(a, log) remembered, and call(console.log, word), then log left out";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_each,
      ["", "each(a, log)", " calls ", "log", " once for each item, in order"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_call_input,
      [
        "",
        "call(console.log, word)",
        " hands ",
        "console.log",
        " over as it is",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "log",
      " only called ",
      "console.log",
      ", so ",
      "console.log",
      " can be handed to ",
      "each",
      " as it is",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "each(a, console.log);",
      " runs ",
      "f(list[i]);",
      " for every item, and ",
      "f",
      " is ",
      "console.log",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["hope", "joy", "peace"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Hand JavaScript's own function to each",
    "each(a, console.log);",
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
