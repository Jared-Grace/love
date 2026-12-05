import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { list_join } from "./list_join.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_first } from "./list_first.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_map } from "./list_map.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { each } from "./each.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_return_line(spec) {
  arguments_assert(arguments, 1);
  ("a one-line function lesson made from its parts: a function that returns one expression, called once inside console.log with one set of inputs, quizzed on what it writes out");
  ("2026-12-05, at the human's asking: the small functions that write past lessons again in course order share everything but their words, so the words are handed in and the lesson is built here once");
  ("The spec holds: title; called, the function's name; params, its inputs as written; returned, the expression it returns; wrong_returns, wrong expressions whose first is the wrong program and each of which gives one wrong output; inputs, a list of argument lists written as code; example_args, the arguments of the program shown above; remember_lesson and remember_parts, the earlier lesson taught without a function; explain, a list of text and code parts, one line each.");
  ("Each wrong expression must write out something different from the right one, and from each other, for every input; that is the author's to choose, since only the author knows which mistakes are worth showing.");
  let called = property_get(spec, "called");
  let params = property_get(spec, "params");
  let returned = property_get(spec, "returned");
  let wrong_returns = property_get(spec, "wrong_returns");
  let inputs_all = property_get(spec, "inputs");
  function program_with(returned_code, args) {
    "the function declared returning what is written, then called inside console.log";
    let call = called + "(" + list_join(args, ", ") + ")";
    let lines = [
      "function " + called + "(" + params + ") {",
      "  return " + returned_code + ";",
      "}",
      "console.log(" + call + ");",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(args2) {
    let code2 = program_with(returned, args2);
    return code2;
  }
  function wrong_programs_of(args3) {
    "the first wrong expression";
    let first = list_first(wrong_returns);
    let v = program_with(first, args3);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(args4) {
    "what each wrong expression writes out";
    function output_of(wrong) {
      let v2 = program_with(wrong, args4);
      let logged = eval_console_log_lines(v2);
      return logged;
    }
    let outputs = list_map(wrong_returns, output_of);
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs_all.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "the earlier lesson remembered, the lines explaining it, then the complete program";
    let box_remember = app_learn_js_container_light_blue(root);
    let remember_lesson = property_get(spec, "remember_lesson");
    let remember_parts = property_get(spec, "remember_parts");
    app_learn_js_remember_from_lesson(
      box_remember,
      context,
      remember_lesson,
      remember_parts,
    );
    let box = app_learn_js_container_light_blue(root);
    let explain = property_get(spec, "explain");
    function line_write(parts) {
      app_learn_js_div_cycle_code(box, parts);
    }
    each(explain, line_write);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let example_args = property_get(spec, "example_args");
    let code3 = program_of(example_args);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let title = property_get(spec, "title");
  let name_id = app_learn_js_lesson_statement_title_name_id(title, returned);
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
