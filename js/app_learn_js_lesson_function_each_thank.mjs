import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_each_log } from "./app_learn_js_lesson_function_each_log.mjs";
import { app_learn_js_lesson_expression_string_concat } from "./app_learn_js_lesson_expression_string_concat.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_each_thank() {
  arguments_assert(arguments, 0);
  ('a function of the program\'s own handed to each, one doing more than console.log: function thank(item) { console.log("Thank God for " + item); } each(a, thank); writes a line for every item');
  ("2026-12-10, at the human's asking: right after each(a, console.log), to show why a program writes its own function to hand over, when console.log alone would not write what is wanted. The function is named thank, not shout, at the human's asking: avoid the word shout in lessons. Not picked: adding \"!\" to each item, which was the shout idea; nor cheer, a word close to shout.");
  ('A set is four arrays of 2, 3, 4 and 3 words, shuffled. Reading backwards, the wrong program writes "Thank God for item", the parameter\'s name inside the quotes, so every line ends in the word item. The wrong output is the items alone, for a learner who thinks each still hands them straight to console.log.');
  ("The writing is a first draft by Claude 2026-12-10.");
  let inputs = [
    ["love", "joy"],
    ["peace", "kindness", "goodness"],
    ["joy", "peace", "love", "hope"],
    ["faith", "hope", "love"],
  ];
  function program_with(items, line_log) {
    "each declared with its loop, thank declared, then each(a, thank)";
    let codes = list_map(items, json_to);
    let joined = list_join_comma_space(codes);
    let lines = [
      "function each(list, f) {",
      "  for (let i = 0; i < list.length; i++) {",
      "    f(list[i]);",
      "  }",
      "}",
      "function thank(item) {",
      line_log,
      "}",
      "let a = [" + joined + "];",
      "each(a, thank);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, '  console.log("Thank God for " + item);');
    return code2;
  }
  function wrong_programs_of(items3) {
    "the parameter's name written inside the quotes";
    let v = program_with(items3, '  console.log("Thank God for item");');
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the items alone";
    let lines3 = list_join_newline(items4);
    let outputs = [lines3];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "each(a, console.log) remembered, and text joined with +, then a function of the program's own handed over";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_each_log,
      [
        "",
        "each(a, console.log);",
        " calls ",
        "console.log",
        " once for each item",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_expression_string_concat,
      ["", "+", " joins two pieces of text into one"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "console.log",
      " alone writes only the item, so to write more, the program declares its own function, ",
      "thank",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "each(a, thank);",
      " calls ",
      "thank",
      " once for each item, in order",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["hope", "joy", "peace"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Hand your own function to each",
    "each(a, thank);",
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
