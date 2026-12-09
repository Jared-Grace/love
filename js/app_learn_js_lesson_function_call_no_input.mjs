import { arguments_assert } from "./arguments_assert.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_name_value } from "./app_learn_js_lesson_function_name_value.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_call_no_input() {
  arguments_assert(arguments, 0);
  ("a function handed to a function: function call(f) { f(); } call(hello); runs hello, since hello without brackets is the function, and inside call it is named f");
  ("2026-12-09, at the human's asking: the second of four lessons leading to each(list, f). The function handed over is one the learner wrote, and nothing else is handed with it, so the one new fact is that a parameter can hold a function. Not picked: let say = greet, which this lesson covers.");
  ("A set is four questions, each word once, shuffled. Reading backwards, the wrong program's call runs f twice. The wrong output is hello, for a learner who thinks handing hello over writes out its name.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let words = ["Hi", "Peace", "Welcome", "Good morning"];
  function program_with(word, lines_call) {
    "hello declared writing out word, call declared with its body, then call(hello)";
    let lines = [
      "function hello() {",
      "  console.log(" + json_to(word) + ");",
      "}",
      "function call(f) {",
      ...lines_call,
      "}",
      "call(hello);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(word2) {
    let code2 = program_with(word2, ["  f();"]);
    return code2;
  }
  function wrong_programs_of(word3) {
    "f run twice";
    let v = program_with(word3, ["  f();", "  f();"]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(word4) {
    "the function's name, which no program here writes out";
    let outputs = ["hello"];
    return outputs;
  }
  function inputs_get() {
    "each word once, shuffled";
    let order = words.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "a function kept in a variable remembered, then a function handed to a function";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_name_value,
      [
        "",
        "let log = console.log;",
        " keeps ",
        "console.log",
        " in ",
        "log",
        ", because there is no ",
        "(",
        " and ",
        ")",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "call(hello)",
      " hands the function ",
      "hello",
      " to ",
      "call",
      ", where it is called ",
      "f",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "f();",
      " runs it, the same as ",
      "hello();",
      " would",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of("Greetings");
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Hand a function over",
    "call(hello)",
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
