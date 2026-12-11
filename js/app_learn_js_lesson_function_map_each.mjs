import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_map } from "./list_map.mjs";
import { json_to } from "./json_to.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { less_than } from "./less_than.mjs";
import { multiply } from "./multiply.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_range_each } from "./app_learn_js_lesson_function_range_each.mjs";
import { app_learn_js_lesson_function_map } from "./app_learn_js_lesson_function_map.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_known_run } from "./app_learn_js_code_known_run.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_map_each() {
  arguments_assert(arguments, 0);
  ("map built on each, with a function declared inside it using two of map's names: function map(list, f) { let result = []; function add(item) { let value = f(item); result.push(value); } each(list, add); return result; } let doubled = map(items, double); console.log(doubled); writes out every item doubled");
  ("2026-12-11, at the human's asking, to derive the library with minimum pieces: right after A function inside a function, where add used one of range's names, result. Here add uses two of map's, result and f, and that is the one new thing; map, each and double are all known. 2026-12-11, at the human's asking, each and double were passed as known so stepping through would not walk each's loop inside map; taken back the same day, because the tracer ran out of stack when the known each called add, which is stepped code. Put back 2026-12-12 once the tracer was fixed: each(list, add); is one step, showing result's new value.");
  ("Not picked: result.push(f(item)) on one line, since map was taught with let value = f(list[i]) on its own line.");
  ("A set is four arrays of 2 to 4 numbers, shuffled. Reading backwards, the wrong program pushes item and not value, for a learner who forgets add can use f, so every item comes back unchanged. The wrong output is every place doubled, for a learner who mixes up an item and its index.");
  ("The writing is a first draft by Claude 2026-12-11.");
  let inputs = [
    [3, 1, 4],
    [5, 2],
    [2, 7, 1, 8],
    [6, 3, 9],
  ];
  let known = list_join_newline([
    "function double(n) {",
    "  return n * 2;",
    "}",
    "function each(list, f) {",
    "  for (let i = 0; i < list.length; i++) {",
    "    f(list[i]);",
    "  }",
    "}",
  ]);
  function program_with(items, line_push) {
    "map declared with add inside it, map called, then the new array written out; double and each are known, run but not shown";
    let quoted = list_map(items, json_to);
    let joined = list_join_comma_space(quoted);
    let lines = [
      "function map(list, f) {",
      "  let result = [];",
      "  function add(item) {",
      "    let value = f(item);",
      line_push,
      "  }",
      "  each(list, add);",
      "  return result;",
      "}",
      "let items = [" + joined + "];",
      "let doubled = map(items, double);",
      "console.log(doubled);",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, "    result.push(value);");
    return code2;
  }
  function wrong_programs_of(items3) {
    "item pushed and not value, so every item comes back unchanged";
    let v = program_with(items3, "    result.push(item);");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items4) {
    "every place doubled";
    let places = [];
    for (let index = 0; less_than(index, items4.length); index++) {
      let p = multiply(index, 2);
      places.push(p);
    }
    let text = js_value_console_text(places);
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
    "A function inside a function and A new array from each item remembered, then add using two of map's names";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_range_each,
      [
        "",
        "add",
        " declared inside ",
        "range",
        " can use ",
        "result",
        ", which belongs to ",
        "range",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_map,
      [
        "",
        "map(items, double)",
        " hands back a new array of every item doubled",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "Here ",
      "add",
      " uses two of ",
      "map",
      "'s names: ",
      "f",
      " and ",
      "result",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "each",
      " calls ",
      "add",
      " with every item, and ",
      "add",
      " puts what ",
      "f",
      " hands back into ",
      "result",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, [
      "Here is the program, with ",
      "double",
      " and ",
      "each",
      " from earlier lessons not shown:",
    ]);
    let code3 = program_of([1, 2, 3]);
    let lines2 = text_split_newline(code3);
    let value = app_learn_js_code_known_run(code3, known);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "map built on each",
    "each(list, add);",
  );
  let lesson = app_learn_js_lesson_code_logged_wrong_programs_stepping(
    {
      name_id,
      known,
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
