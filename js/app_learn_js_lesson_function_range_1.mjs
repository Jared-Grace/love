import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_range } from "./app_learn_js_lesson_function_range.mjs";
import { app_learn_js_lesson_function_add_1 } from "./app_learn_js_lesson_function_add_1.mjs";
import { app_learn_js_lesson_function_map_method } from "./app_learn_js_lesson_function_map_method.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_range_1() {
  arguments_assert(arguments, 0);
  ("a function built from range and .map: function ",
    fn_name("add_1"),
    "(n) { return n + 1; } function ",
    fn_name("range_1"),
    "(count) { let from_0 = range(count); return from_0.map(",
    fn_name("add_1"),
    "); } let numbers = ",
    fn_name("range_1"),
    "(3); console.log(numbers); writes out [1, 2, 3]. Until 2026-12-10 the array was written out by each(numbers, console.log); console.log(numbers) is taught in Writing out a whole array.");
  ("2026-12-10, at the human's asking: right after range, while it is fresh, and the first lesson to call .map inside a function of the program's own. ",
    fn_name("range_1"),
    " hands back the same count of numbers as range, from 1 up to count and not from 0 up to one less. ",
    fn_name("add_1"),
    " wraps one operator only because .map must be handed a function, as double does for map. It has a lesson of its own just before, added 2026-12-10 at the human's asking, so this lesson brings in one new thing, .map over range, and not two. The array inside ",
    fn_name("range_1"),
    " is from_0, named for where it starts, a different name from numbers outside. Not picked: return range(count).map(",
    fn_name("add_1"),
    "), two calls on one line, less gentle than keeping from_0 first.");
  ("A set is the counts 2, 4, 5 and 6, shuffled; the example is 3. Reading backwards, the wrong program calls from_0.map(",
    fn_name("add_1"),
    ") on a line of its own and hands back from_0, for a learner who thinks .map changes the array it is called on; it leaves from_0 as it was, so the numbers start from 0. The wrong output is 0 up to the count, for a learner who thinks ",
    fn_name("range_1"),
    " adds one more number at the end and not 1 to every number.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let inputs = [2, 4, 5, 6];
  function program_with(count, lines_return) {
    ("range and ",
      fn_name("add_1"),
      " declared, ",
      fn_name("range_1"),
      " declared, then ",
      fn_name("range_1"),
      "(count) written out");
    let combined = text_combine_multiple([
      "function ",
      fn_name("add_1"),
      "(n) {",
    ]);
    let combined2 = text_combine_multiple([
      "function ",
      fn_name("range_1"),
      "(count) {",
    ]);
    let lines_before = [
      "function range(count) {",
      "  let result = [];",
      "  for (let i = 0; i < count; i++) {",
      "    result.push(i);",
      "  }",
      "  return result;",
      "}",
      combined,
      "  return n + 1;",
      "}",
      combined2,
      "  let from_0 = range(count);",
    ];
    let lines_after = [
      "}",
      text_combine_multiple(["let numbers = ", fn_name("range_1"), "("]) +
        count +
        ");",
      "console.log(numbers);",
    ];
    let lines = [...lines_before, ...lines_return, ...lines_after];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(count2) {
    let combined3 = text_combine_multiple([
      "  return from_0.map(",
      fn_name("add_1"),
      ");",
    ]);
    let code2 = program_with(count2, [combined3]);
    return code2;
  }
  function wrong_programs_of(count3) {
    ".map on a line of its own, from_0 handed back as it was";
    let combined4 = text_combine_multiple([
      "  from_0.map(",
      fn_name("add_1"),
      ");",
    ]);
    let v = program_with(count3, [combined4, "  return from_0;"]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(count4) {
    "0 up to the count";
    let numbers = [];
    for (let n = 0; less_than_equal(n, count4); n++) {
      numbers.push(n);
    }
    let text = js_value_console_text(numbers);
    let outputs = [text];
    return outputs;
  }
  function inputs_get() {
    "each input once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    ("range and items.map(double) remembered, then ", fn_name("range_1"));
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_range,
      ["", "range(3)", " hands back the array ", "[0, 1, 2]"],
    );
    let parent3 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent3,
      context,
      app_learn_js_lesson_function_add_1,
      ["", "return n + 1;", " gives back one more than the number"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_map_method,
      [
        "",
        "items.map(double)",
        " hands back a new array, and ",
        "items",
        " stays as it was",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    let combined5 = text_combine_multiple([fn_name("range_1"), "(count)"]);
    let combined6 = text_combine_multiple([".map(", fn_name("add_1"), ")"]);
    app_learn_js_div_cycle_code(box, [
      "",
      combined5,
      " takes ",
      "range(count)",
      " and adds ",
      "1",
      " to every number with ",
      combined6,
    ]);
    let combined7 = text_combine_multiple([fn_name("range_1"), "(3)"]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      combined7,
      " hands back the array ",
      "[1, 2, 3]",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(3);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let code4 = text_combine_multiple([fn_name("range_1"), "(3)"]);
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Numbers from 1 up to a count",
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
