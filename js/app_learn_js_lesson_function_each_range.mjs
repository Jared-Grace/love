import { fn_name } from "./fn_name.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_for_increment } from "./app_learn_js_lesson_for_increment.mjs";
import { app_learn_js_lesson_function_each_log } from "./app_learn_js_lesson_function_each_log.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_each_range() {
  arguments_assert(arguments, 0);
  ("a function calling the function it is handed with every number from 0 up to one less than a count: function ",
    fn_name("each_range"),
    "(count, f) { for (let i = 0; i < count; i++) { f(i); } } ",
    fn_name("each_range"),
    "(3, console.log); writes out 0, 1 and 2");
  ("2026-12-10, at the human's asking: right after Hand your own function to each and before map, since it is each with no list, the counting for loop of the early lessons made a function. It is named ",
    fn_name("each_range"),
    ", not er as the human first wrote it, since a learner reads a name far more often than types it, and ",
    fn_name("each_range"),
    " says it is a relative of each. Not picked: declaring each in the program too, which this lesson does not call.");
  ("A set is the counts 2, 4, 5 and 6, shuffled; the example is 3. Reading backwards, the wrong program asks i <= count, so it writes one number too many. The wrong output is 1 up to the count, for a learner who counts from 1 and not from 0.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let inputs = [2, 4, 5, 6];
  function program_with(count, line_for) {
    (fn_name("each_range"),
      " declared with its loop, then ",
      fn_name("each_range"),
      "(count, console.log)");
    let combined = text_combine_multiple([
      "function ",
      fn_name("each_range"),
      "(count, f) {",
    ]);
    let lines = [
      combined,
      line_for,
      "    f(i);",
      "  }",
      "}",
      text_combine_multiple([fn_name("each_range"), "("]) +
        count +
        ", console.log);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(count2) {
    let code2 = program_with(count2, "  for (let i = 0; i < count; i++) {");
    return code2;
  }
  function wrong_programs_of(count3) {
    "the loop asks i <= count, one time round too many";
    let v = program_with(count3, "  for (let i = 0; i <= count; i++) {");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(count4) {
    "1 up to the count";
    let numbers = [];
    for (let n = 1; less_than_equal(n, count4); n++) {
      numbers.push(n);
    }
    let lines3 = list_join_newline(numbers);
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
    ("n++ in a for remembered, and each(a, console.log), then ",
      fn_name("each_range"));
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_for_increment,
      ["", "n++", " in a ", "for", " adds one to ", "n", " each time round"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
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
    let box = app_learn_js_container_light_blue(root);
    let combined2 = text_combine_multiple([
      fn_name("each_range"),
      "(count, f)",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      combined2,
      " has no list: it calls ",
      "f",
      " with every number from ",
      "0",
      " up to one less than ",
      "count",
    ]);
    let combined3 = text_combine_multiple([
      fn_name("each_range"),
      "(3, console.log);",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      combined3,
      " writes out ",
      "0",
      ", ",
      "1",
      " and ",
      "2",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(3);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let code4 = text_combine_multiple([
    fn_name("each_range"),
    "(3, console.log);",
  ]);
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Each number up to a count",
    code4,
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
