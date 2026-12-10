import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { less_than } from "./less_than.mjs";
import { multiply } from "./multiply.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_map } from "./app_learn_js_lesson_function_map.mjs";
import { app_learn_js_lesson_array_push } from "./app_learn_js_lesson_array_push.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_map_method() {
  arguments_assert(arguments, 0);
  ("JavaScript's own map: items.map(double) hands back a new array of what double hands back for every item, as map(items, double) did, so the program no longer declares map: let doubled = items.map(double); console.log(doubled);");
  ("2026-12-10, at the human's asking: the arrays are written out by console.log, taught in Writing out a whole array, and each is no longer declared. Until then the program wrote them out by each(doubled, console.log).");
  ("2026-12-10, at the human's asking: right after A new array from each item, so the learner who has just written map sees JavaScript already has it, and later lessons can call .map. The plan had .map and .filter together after the program's own filter; each built-in now comes right after the version the learner wrote. The call shape is known from a.push(x). Only functions taking one input are handed to .map for now, since .map hands over the item, its place and the whole array, so items.map(console.log) would write three things on every line. Not picked: keeping the program's own map declared beside items.map, a longer program on a phone.");
  ("A set is four arrays of 2 to 4 numbers, shuffled. Reading backwards, the wrong program writes out items and not doubled, for a learner who thinks .map changes the array it is called on; it leaves items as they were. The wrong output is every place doubled, 0, 2, 4, for a learner who mixes up the place and the item; not the items unchanged, which the wrong program already writes out.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let inputs = [
    [3, 1, 4],
    [5, 2],
    [2, 7, 1, 8],
    [6, 3, 9],
  ];
  function program_with(items, line_each) {
    "double declared, then items.map(double), then an array written out";
    let joined = list_join_comma_space(items);
    let lines = [
      "function double(n) {",
      "  return n * 2;",
      "}",
      "let items = [" + joined + "];",
      "let doubled = items.map(double);",
      line_each,
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(items2) {
    let code2 = program_with(items2, "console.log(doubled);");
    return code2;
  }
  function wrong_programs_of(items3) {
    "items written out, which .map left as it was";
    let v = program_with(items3, "console.log(items);");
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
    "the program's own map remembered, and a.push(x), then items.map(double)";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_map,
      [
        "",
        "map(items, double)",
        " hands back a new array with every item of ",
        "items",
        " doubled",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_array_push,
      [
        "",
        "a.push(x);",
        " is a function JavaScript already has, called on ",
        "a",
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "JavaScript already has ",
      "map",
      " too, called on the array: ",
      "items.map(double)",
      " does what ",
      "map(items, double)",
      " did",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "items",
      " stays as it was; the doubled items are in the new array, ",
      "doubled",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([4, 2, 5]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "JavaScript's own map",
    "items.map(double)",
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
