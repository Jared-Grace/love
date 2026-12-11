import { fn_name } from "./fn_name.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_range } from "./app_learn_js_lesson_function_range.mjs";
import { app_learn_js_lesson_function_each_range } from "./app_learn_js_lesson_function_each_range.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_range_each() {
  arguments_assert(arguments, 0);
  ("range built on ",
    fn_name("each_range"),
    ", with a function declared inside it: function range(count) { let result = []; function add(number) { result.push(number); } ",
    fn_name("each_range"),
    "(count, add); return result; } let numbers = range(3); console.log(numbers); writes out [0, 1, 2]");
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: closures were held back until after sort, and this is the first. The one new thing is a function declared inside another, which can use the names of the function it sits in: add uses result, which belongs to range. range and ",
    fn_name("each_range"),
    " are both known, so only the inside function is new.");
  ("Not picked: the inside function named push, which would read as the built-in; and map built on each first, since add there would use two names from outside, result and f, where here it uses one.");
  ("A set is the counts 2, 4, 5 and 6, shuffled; the example is 3. Reading backwards, the wrong program hands result back before ",
    fn_name("each_range"),
    " fills it, so it writes out []. The wrong output is 1 up to the count, for a learner who counts from 1 and not from 0.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [2, 4, 5, 6];
  function program_with(count, lines_end) {
    (fn_name("each_range"),
      " declared, range declared with add inside it, range called, then the numbers written out");
    let combined = text_combine_multiple([
      "function ",
      fn_name("each_range"),
      "(count, f) {",
    ]);
    let lines = [
      combined,
      "  for (let i = 0; i < count; i++) {",
      "    f(i);",
      "  }",
      "}",
      "function range(count) {",
      "  let result = [];",
      "  function add(number) {",
      "    result.push(number);",
      "  }",
      ...lines_end,
      "}",
      "let numbers = range(" + count + ");",
      "console.log(numbers);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(count2) {
    let combined2 = text_combine_multiple([
      "  ",
      fn_name("each_range"),
      "(count, add);",
    ]);
    let code2 = program_with(count2, [combined2, "  return result;"]);
    return code2;
  }
  function wrong_programs_of(count3) {
    ("result handed back before ", fn_name("each_range"), " fills it, so []");
    let combined3 = text_combine_multiple([
      "  ",
      fn_name("each_range"),
      "(count, add);",
    ]);
    let v = program_with(count3, ["  return result;", combined3]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(count4) {
    "1 up to the count";
    let numbers = [];
    for (let i = 1; less_than_equal(i, count4); i++) {
      numbers.push(i);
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
    "An array of numbers up to a count and Each number up to a count remembered, then add declared inside range";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_range,
      ["", "range(3)", " hands back ", "[0, 1, 2]"],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    let combined4 = text_combine_multiple([fn_name("each_range"), "(3, f)"]);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_each_range,
      ["", combined4, " calls ", "f", " with ", "0", ", ", "1", " and ", "2"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "add",
      " is declared inside ",
      "range",
      ", so it can use ",
      "result",
      ", which belongs to ",
      "range",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Each time ",
      fn_name("each_range"),
      " calls ",
      "add",
      ", one more number goes into ",
      "result",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of(3);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "A function inside a function",
    "function add(number) {",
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
