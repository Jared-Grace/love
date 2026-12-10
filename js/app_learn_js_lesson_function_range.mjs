import { fn_name } from "./fn_name.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_each_range } from "./app_learn_js_lesson_function_each_range.mjs";
import { app_learn_js_lesson_function_map } from "./app_learn_js_lesson_function_map.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_range() {
  arguments_assert(arguments, 0);
  ("a function handing back an array of every number from 0 up to one less than a count: function range(count) { let result = []; for (let i = 0; i < count; i++) { result.push(i); } return result; } let numbers = range(3); each(numbers, console.log); writes out 0, 1 and 2");
  ("2026-12-10, at the human's asking: after JavaScript's own map, so the next lesson can build ",
    fn_name("range_1"),
    " as range(count).map(",
    fn_name("add_1"),
    "). It is named range, not r as the human first wrote it, so the name says what it hands back. range has its own loop and does not call ",
    fn_name("each_range"),
    ": pushing into result from a function handed to ",
    fn_name("each_range"),
    " would need that function to reach result, a closure, which the track leaves out. Not picked: console.log(numbers), which no lesson teaches yet.");
  ("A set is the counts 2, 4, 5 and 6, shuffled; the example is 3. Reading backwards, the wrong program pushes count and not i, so every item is the count. The wrong output is 1 up to the count, for a learner who counts from 1 and not from 0.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let inputs = [2, 4, 5, 6];
  function program_with(count, line_push) {
    "each declared, range declared, then range(count) and each";
    let lines = [
      "function each(list, f) {",
      "  for (let i = 0; i < list.length; i++) {",
      "    f(list[i]);",
      "  }",
      "}",
      "function range(count) {",
      "  let result = [];",
      "  for (let i = 0; i < count; i++) {",
      line_push,
      "  }",
      "  return result;",
      "}",
      "let numbers = range(" + count + ");",
      "each(numbers, console.log);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(count2) {
    let code2 = program_with(count2, "    result.push(i);");
    return code2;
  }
  function wrong_programs_of(count3) {
    "count pushed and not i";
    let v = program_with(count3, "    result.push(count);");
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
    (fn_name("each_range"), " and map remembered, then range");
    let parent = app_learn_js_container_light_blue(root);
    let combined = text_combine_multiple([fn_name("each_range"), "(count, f)"]);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_each_range,
      [
        "",
        combined,
        " calls ",
        "f",
        " with every number from ",
        "0",
        " up to one less than ",
        "count",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_map,
      [
        "",
        "map",
        " starts with ",
        "let result = [];",
        ", pushes into it, and hands back ",
        "result",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "range(count)",
      " pushes every number from ",
      "0",
      " up to one less than ",
      "count",
      " into ",
      "result",
      ", and hands back ",
      "result",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      "range(3)",
      " hands back the array ",
      "[0, 1, 2]",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(3);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "An array of numbers up to a count",
    "range(3)",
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
