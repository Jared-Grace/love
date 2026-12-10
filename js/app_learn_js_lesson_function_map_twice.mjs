import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { less_than } from "./less_than.mjs";
import { multiply } from "./multiply.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_range_1 } from "./app_learn_js_lesson_function_range_1.mjs";
import { app_learn_js_lesson_function_map_method } from "./app_learn_js_lesson_function_map_method.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_map_twice() {
  arguments_assert(arguments, 0);
  ("two .map calls, one after the other: let tripled = items.map(triple); let added = tripled.map(",
    fn_name("add_1"),
    "); console.log(added); writes out every item tripled and then 1 added");
  ("2026-12-10, at the human's asking: right after Numbers from 1 up to a count, where ",
    fn_name("add_1"),
    " was handed to .map. The wrong program does the same two steps in the other order, so the lesson teaches that the order of the steps matters, not only that .map can be called twice. Not picked: items.map(triple).map(",
    fn_name("add_1"),
    "), two calls on one line, which a later lesson can show once each step has had its own let.");
  ("A set is four arrays of 2 to 4 numbers, shuffled. Reading backwards, the wrong program adds 1 first and triples after, so every item is 2 more than it should be. The wrong output is every item tripled with nothing added, for a learner who thinks only the first .map counts.");
  ("The writing is a first draft by Claude 2026-12-10.");
  ("2026-12-10, at the human's asking: the title is Map, then map again, not One .map after another, since a title's words are plain text and .map written there is code without its code look; the code sits in the title's code part, tripled.map(",
    fn_name("add_1"),
    ").");
  let inputs = [
    [3, 1, 4],
    [5, 2],
    [2, 7, 1, 8],
    [6, 3, 9],
  ];
  function program_with(items, lines_map) {
    ("triple and ",
      fn_name("add_1"),
      " declared, two .map calls, then the array written out");
    let joined = list_join_comma_space(items);
    let combined = text_combine_multiple([
      "function ",
      fn_name("add_1"),
      "(n) {",
    ]);
    let lines_before = [
      "function triple(n) {",
      "  return n * 3;",
      "}",
      combined,
      "  return n + 1;",
      "}",
      "let items = [" + joined + "];",
    ];
    let lines = [...lines_before, ...lines_map];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let combined2 = text_combine_multiple([
      "let added = tripled.map(",
      fn_name("add_1"),
      ");",
    ]);
    let code2 = program_with(items2, [
      "let tripled = items.map(triple);",
      combined2,
      "console.log(added);",
    ]);
    return code2;
  }
  function wrong_programs_of(items3) {
    "1 added first, tripled after";
    let combined3 = text_combine_multiple([
      "let added = items.map(",
      fn_name("add_1"),
      ");",
    ]);
    let v = program_with(items3, [
      combined3,
      "let tripled = added.map(triple);",
      "console.log(tripled);",
    ]);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "every item tripled, nothing added";
    let tripled = [];
    for (let index = 0; less_than(index, items4.length); index++) {
      let p = multiply(items4[index], 3);
      tripled.push(p);
    }
    let text = js_value_console_text(tripled);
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
    (fn_name("range_1"),
      " and items.map(double) remembered, then two .map calls");
    let parent = app_learn_js_container_light_blue(root);
    let combined4 = text_combine_multiple([
      "from_0.map(",
      fn_name("add_1"),
      ")",
    ]);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_range_1,
      ["", combined4, " adds ", "1", " to every number"],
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
    app_learn_js_div_cycle_code(box, [
      "",
      ".map",
      " hands back an array, so ",
      ".map",
      " can be called on that array too",
    ]);
    let combined5 = text_combine_multiple([
      "tripled.map(",
      fn_name("add_1"),
      ")",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "items.map(triple)",
      " triples every item, then ",
      combined5,
      " adds ",
      "1",
      " to every tripled item",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([4, 2, 5]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let code4 = text_combine_multiple(["tripled.map(", fn_name("add_1"), ")"]);
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Map, then map again",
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
