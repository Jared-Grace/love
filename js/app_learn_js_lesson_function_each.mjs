import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_last } from "./list_last.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_for_length } from "./app_learn_js_lesson_array_for_length.mjs";
import { app_learn_js_lesson_function_call_input } from "./app_learn_js_lesson_function_call_input.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_each() {
  arguments_assert(arguments, 0);
  ("a function run for every item: function each(list, f) { for (let i = 0; i < list.length; i++) { f(list[i]); } } each(a, log); hands every item of a to log in turn");
  ("2026-12-10, at the human's asking: the function handed over is named log, not show, since all it does is call console.log, and lesson 732 already uses log for console.log with let log = console.log;");
  ("2026-12-09, at the human's asking: the first loop written inside a function is each, and it comes after three lessons that hand a function over, since each cannot run without a function handed to it. each is call(f, x) done for every item. The function handed over is a named one the program declares, log; no currying and no closures, so each only does something with every item, and adding them up stays a plain loop.");
  ("A set is four arrays of 2, 3, 4 and 3 words, shuffled. Reading backwards, the wrong program writes f(i), handing over the place and not the item, so it writes out 0, 1, 2 and so on. The wrong output is the last item alone, for a learner who thinks the loop keeps only what it handed over last.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let inputs = [
    ["love", "joy"],
    ["peace", "kindness", "goodness"],
    ["joy", "peace", "love", "hope"],
    ["faith", "hope", "love"],
  ];
  function program_with(items, line_call) {
    "each declared with its loop, log declared, then each(a, log)";
    let codes = list_map(items, json_to);
    let joined = list_join_comma_space(codes);
    let lines = [
      "function each(list, f) {",
      "  for (let i = 0; i < list.length; i++) {",
      line_call,
      "  }",
      "}",
      "function log(item) {",
      "  console.log(item);",
      "}",
      "let a = [" + joined + "];",
      "each(a, log);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, "    f(list[i]);");
    return code2;
  }
  function wrong_programs_of(items3) {
    "the place handed over and not the item";
    let v = program_with(items3, "    f(i);");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "the last item alone";
    let last = list_last(items4);
    let outputs = [last];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the loop over every item remembered, and call(f, x), then the two put together";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_for_length,
      ["with ", "i < a.length", ", the loop reaches every item of ", "a"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_call_input,
      ["", "call(f, x)", " runs ", "f(x);", ", handing ", "x", " on to ", "f"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "each(a, log)",
      " hands the array ",
      "a",
      " and the function ",
      "log",
      " over",
    ]);
    app_learn_js_div_cycle_code(box, [
      "The loop then runs ",
      "f(list[i]);",
      " for every item, so ",
      "log",
      " is called once for each item, in order",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(["hope", "joy", "peace"]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Each item",
    "each(list, f)",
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
