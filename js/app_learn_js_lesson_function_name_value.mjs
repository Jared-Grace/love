import { arguments_assert } from "./arguments_assert.mjs";
import { less_than } from "./less_than.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_body } from "./app_learn_js_lesson_function_body.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_name_value() {
  arguments_assert(arguments, 0);
  ('a function kept in a variable: let log = console.log; log("Peace"); writes out Peace, since console.log without brackets is the function itself, not a call of it');
  ("2026-12-09, at the human's asking: before each(list, f) a learner must know that a function's name without brackets is the function itself, so a function can be kept and handed over like any value. This is the first of four lessons leading to each: a function in a variable, then call(hello), then call(console.log, x), then each. No currying and no closures.");
  ("A set is four questions, each word once, shuffled. Reading backwards, the wrong program calls log twice, as the first function lesson's does. The wrong output is console.log, for a learner who thinks log holds the words console.log rather than the function.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let words = ["Peace", "Hello", "Welcome", "Good morning"];
  function program_with(word, calls) {
    "console.log kept in log, then log called calls times with word";
    let lines = ["let log = console.log;"];
    for (let k = 0; less_than(k, calls); k++) {
      lines.push("log(" + json_to(word) + ");");
    }
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(word2) {
    let code2 = program_with(word2, 1);
    return code2;
  }
  function wrong_programs_of(word3) {
    "log called twice";
    let v = program_with(word3, 2);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(word4) {
    "the words console.log, which no program here writes out";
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
    "a call remembered, then ( and ) as what calls, and a name without them kept in a variable";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_body,
      ["", "greet();", " runs the body of ", "greet"],
    );
    let box = app_learn_js_container_light_blue(root);
    ("2026-12-09: the box's words are the human's own, pasted in whole");
    app_learn_js_div_cycle_code(box, [
      "",
      "(",
      " and ",
      ")",
      " are used to call a function",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Without ",
      "(",
      " and ",
      ")",
      ", ",
      "console.log",
      " is the function itself, and nothing runs",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "let log = console.log;",
      " keeps ",
      "console.log",
      " in ",
      "log",
      ", so now ",
      'log("Peace");',
      " does what ",
      'console.log("Peace");',
      " does",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of("Greetings");
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "A function in a variable",
    "let log = console.log;",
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
