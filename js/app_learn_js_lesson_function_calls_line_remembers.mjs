import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_call_args_named } from "./app_learn_js_call_args_named.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { list_join } from "./list_join.mjs";
import { list_concat_multiple } from "./list_concat_multiple.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_first } from "./list_first.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_map } from "./list_map.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { each } from "./each.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { app_learn_js_call_inputs_parts } from "./app_learn_js_call_inputs_parts.mjs";
import { app_learn_js_program_complete_hidden_write } from "./app_learn_js_program_complete_hidden_write.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_calls_line_remembers(spec) {
  arguments_assert(arguments, 1);
  ("a one-line function lesson made from its parts, whose function may call functions taught before: those are declared above it, and the program may log calls of them before it logs the new one");
  ("2026-12-05, at the human's asking, for functions calling functions: only the new function is stepped through. A function taught before is declared above it, so a call of one inside the new function is stepped over, pressed once for its value; a call of one in logged_before is from the program itself, so it is stepped into, which the first of these lessons uses to step into double once");
  ("The spec holds: title; declared_before, the lines of the functions taught before; logged_before, lines run before the new function's call; called, the function's name; params, its inputs as written; returned, the expression it returns; wrong_returns, wrong expressions whose first is the wrong program and each of which gives one wrong output; inputs, a list of argument lists written as code; example_args, the arguments of the program shown above; remembers, a list of the earlier lessons remembered, each {lesson, parts}, each in its own box; explain_before and explain, lists of text and code parts, one line each, with the line saying what each input of example_args is written between them.");
  ("2026-12-08, at the human's asking: a list of earlier lessons, so a function rewriting an earlier lesson while calling a helper links back to both - the lesson it rewrites and the helper it calls.");
  ("Each wrong expression must write out something different from the right one, and from each other, for every input; that is the author's to choose, since only the author knows which mistakes are worth showing.");
  let declared_before = property_get(spec, "declared_before");
  let logged_before = property_get(spec, "logged_before");
  let called = property_get(spec, "called");
  let params = property_get(spec, "params");
  let returned = property_get(spec, "returned");
  let wrong_returns = property_get(spec, "wrong_returns");
  let inputs_all = property_get(spec, "inputs");
  function program_with(returned_code, args) {
    "the functions taught before, the function declared returning what is written, the lines logged before, then the call inside console.log";
    "2026-12-09: an input written as an object is first kept in a let named as its input, so the call line fits a phone. Found when grid_steps({ row: 1, col: 2 }, { row: 4, col: 7 }) ran past the right edge. Not picked: other names, start and end, which would be a new field typed into every lesson; nor shorter property names, r and c, which the object lessons chose against because from.row reads closer to English";
    let args_call = app_learn_js_call_args_named(params, args);
    let lines_lets = [];
    for (let index = 0; less_than(index, args.length); index++) {
      let arg = args[index];
      let arg_call = args_call[index];
      let b = equal(arg, arg_call);
      if (not(b)) {
        lines_lets.push("let " + arg_call + " = " + arg + ";");
      }
    }
    let call = called + "(" + list_join(args_call, ", ") + ")";
    let lines_new = [
      "function " + called + "(" + params + ") {",
      "  return " + returned_code + ";",
      "}",
    ];
    let lines_call = ["console.log(" + call + ");"];
    let lines = list_concat_multiple([
      declared_before,
      lines_new,
      logged_before,
      lines_lets,
      lines_call,
    ]);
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
    "the earlier lessons remembered, each in its own box, the lines explaining it, then the complete program";
    let remembers = property_get(spec, "remembers");
    function remember_write(remember) {
      let box_remember = app_learn_js_container_light_blue(root);
      let remember_lesson = property_get(remember, "lesson");
      let remember_parts = property_get(remember, "parts");
      app_learn_js_remember_from_lesson(
        box_remember,
        context,
        remember_lesson,
        remember_parts,
      );
    }
    each(remembers, remember_write);
    let box = app_learn_js_container_light_blue(root);
    let explain_before = property_get(spec, "explain_before");
    let explain = property_get(spec, "explain");
    let example_args = property_get(spec, "example_args");
    function line_write(parts) {
      app_learn_js_div_cycle_code(box, parts);
    }
    each(explain_before, line_write);
    let inputs_parts = app_learn_js_call_inputs_parts(
      called,
      params,
      example_args,
    );
    line_write(inputs_parts);
    each(explain, line_write);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(example_args);
    app_learn_js_program_complete_hidden_write(box_program, code3);
  }
  let title = property_get(spec, "title");
  ("title_code is the code shown beside the title, mostly what the function returns; a title holds thirty characters of code at most, so a longer return is shown as the call instead");
  let title_code = property_get(spec, "title_code");
  let name_id = app_learn_js_lesson_statement_title_name_id(title, title_code);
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
