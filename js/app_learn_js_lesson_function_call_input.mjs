import { arguments_assert } from "./arguments_assert.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_input } from "./app_learn_js_lesson_function_input.mjs";
import { app_learn_js_lesson_function_call_no_input } from "./app_learn_js_lesson_function_call_no_input.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_call_input() {
  arguments_assert(arguments, 0);
  ('a function and a value handed to a function: function call(f, x) { f(x); } call(console.log, "love"); writes out love, since f holds console.log and x holds "love"');
  ("2026-12-09, at the human's asking: the third of four lessons leading to each(list, f). A value now goes along with the function, and call hands it on, which is what each does for every item.");
  ('A set is four questions, each word once, shuffled. Reading backwards, the wrong program writes f("x"), so it writes out the letter x for every word: the mistake of reading a parameter as its own spelling, as in the lesson on inputs. The wrong output is console.log, for a learner who thinks f(x) writes out the function handed over.');
  ("The writing is a first draft by Claude 2026-12-09.");
  let words = ["love", "joy", "peace", "kindness"];
  function program_with(word, line_call) {
    "call declared with its body, then call(console.log, word)";
    let lines = [
      "function call(f, x) {",
      line_call,
      "}",
      "call(console.log, " + json_to(word) + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(word2) {
    let code2 = program_with(word2, "  f(x);");
    return code2;
  }
  function wrong_programs_of(word3) {
    "the parameter x written as the text x";
    let v = program_with(word3, '  f("x");');
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(word4) {
    "the function's name, which no program here writes out";
    let outputs = ["console.log"];
    return outputs;
  }
  function inputs_get() {
    "each word once, shuffled";
    let order = words.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "an input remembered, and a function handed over, then both handed over together";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_input,
      ["", 'greet("Ann");', " gives ", "name", " the value ", '"Ann"'],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_call_no_input,
      [
        "",
        "call(hello)",
        " hands the function ",
        "hello",
        " over, to be run as ",
        "f();",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      'call(console.log, "love")',
      " hands over a function and a value: ",
      "f",
      " holds ",
      "console.log",
      " and ",
      "x",
      " holds ",
      '"love"',
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "f(x);",
      " then does what ",
      'console.log("love");',
      " does",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of("goodness");
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Hand over a function and a value",
    "call(f, x)",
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
