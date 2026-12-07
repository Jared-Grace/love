import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { list_join } from "./list_join.mjs";
import { list_concat_multiple } from "./list_concat_multiple.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_first } from "./list_first.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { list_map } from "./list_map.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { each } from "./each.mjs";
import { app_learn_js_call_inputs_parts } from "./app_learn_js_call_inputs_parts.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_program_functions_hidden } from "./app_learn_js_program_functions_hidden.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { list_flat } from "./list_flat.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { list_indexes } from "./list_indexes.mjs";
import { list_filter } from "./list_filter.mjs";
import { app_learn_js_code_dark_lines_comments } from "./app_learn_js_code_dark_lines_comments.mjs";
import { app_learn_js_program_text_calls_hidden } from "./app_learn_js_program_text_calls_hidden.mjs";
import { app_learn_js_note_runs } from "./app_learn_js_note_runs.mjs";
import { text_size } from "./text_size.mjs";
import { less_than } from "./less_than.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { text_slice } from "./text_slice.mjs";
import { app_learn_js_code_dark_run_add } from "./app_learn_js_code_dark_run_add.mjs";
import { app_learn_js_program_function_hidden_glass_call } from "./app_learn_js_program_function_hidden_glass_call.mjs";
import { list_get } from "./list_get.mjs";
import { app_learn_js_code_lines_writes_out_on } from "./app_learn_js_code_lines_writes_out_on.mjs";
import { app_learn_js_style_normal_text } from "./app_learn_js_style_normal_text.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_calls_line(spec) {
  arguments_assert(arguments, 1);
  ("a one-line function lesson made from its parts, whose function may call functions taught before: those are declared above it, and the program may log calls of them before it logs the new one");
  ("2026-12-05, at the human's asking, for functions calling functions: only the new function is stepped through. A function taught before is declared above it, so a call of one inside the new function is stepped over, pressed once for its value; a call of one in logged_before is from the program itself, so it is stepped into, which the first of these lessons uses to step into double once");
  ("The spec holds: title; declared_before, the lines of the functions taught before; logged_before, lines run before the new function's call; called, the function's name; params, its inputs as written; returned, the expression it returns; wrong_returns, wrong expressions whose first is the wrong program and each of which gives one wrong output; inputs, a list of argument lists written as code; example_args, the arguments of the program shown above; remember_lesson and remember_parts, the earlier lesson remembered; explain_before and explain, lists of text and code parts, one line each, with the line saying what each input of example_args is written between them.");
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
    let call = called + "(" + list_join(args, ", ") + ")";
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
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    ("2026-12-07, at the human's asking: the functions taught before are left out of the complete program, as they are out of the step-through, and a line calling one has a magnifying glass at its start that opens its code");
    let functions_hidden = app_learn_js_program_functions_hidden(code3);
    let nested = list_map_property(functions_hidden, "lines");
    let lines_hidden = list_flat(nested);
    function line_shown_is(line_index) {
      let b = list_includes(lines_hidden, line_index);
      let n = not(b);
      return n;
    }
    let list = list_indexes(lines2);
    let indexes_shown = list_filter(list, line_shown_is);
    function on_code(component, code_shown) {
      "the shown program is painted whole, since how a note is coloured is read from the whole program; the calls of functions from before are found in the whole program too, and each run is cut where one starts, so its glass goes in right before it, as the step-through draws it";
      app_learn_js_code_dark_lines_comments(component, "");
      let calls = app_learn_js_program_text_calls_hidden(
        code_shown,
        functions_hidden,
      );
      let run_from = 0;
      for (let run of app_learn_js_note_runs(code_shown)) {
        let run_text = run[0];
        let run_to = run_from + text_size(run_text);
        let written = run_from;
        for (let call of calls) {
          let from = property_get(call, "from");
          if (less_than(from, run_from) || greater_than_equal(from, run_to)) {
            continue;
          }
          let text = text_slice(code_shown, written, from);
          app_learn_js_code_dark_run_add(component, text, run[1], run[2]);
          let hidden_function = property_get(call, "hidden_function");
          function name_write(pair, name) {
            app_learn_js_code_dark_run_add(pair, name, run[1], run[2]);
          }
          let size = app_learn_js_program_function_hidden_glass_call(
            component,
            lines2,
            hidden_function,
            name_write,
          );
          written = from + size;
        }
        let text2 = text_slice(code_shown, written, run_to);
        app_learn_js_code_dark_run_add(component, text2, run[1], run[2]);
        run_from = run_to;
      }
    }
    function line_get(line_index) {
      let item = list_get(lines2, line_index);
      return item;
    }
    let lines_shown = list_map(indexes_shown, line_get);
    app_learn_js_code_lines_writes_out_on(
      box_program,
      lines_shown,
      value,
      on_code,
      app_learn_js_style_normal_text,
    );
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
