import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma_space } from "./list_join_comma_space.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { less_than } from "./less_than.mjs";
import { multiply } from "./multiply.mjs";
import { js_value_console_text } from "./js_value_console_text.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_for_push_double } from "./app_learn_js_lesson_array_for_push_double.mjs";
import { app_learn_js_lesson_function_each_thank } from "./app_learn_js_lesson_function_each_thank.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_map() {
  arguments_assert(arguments, 0);
  ("a function making a new array from what a function hands back for every item: function map(list, f) { let result = []; for (let i = 0; i < list.length; i++) { let value = f(list[i]); result.push(value); } return result; } let doubled = map(items, double); console.log(doubled); writes out every item doubled");
  ("2026-12-10, at the human's asking: the new array is written out by console.log(doubled), taught in Writing out a whole array, and each is no longer declared, so the program is five lines shorter on a phone. Until then the program wrote it out by each(doubled, console.log), from a wrong belief that no lesson taught writing out a whole array.");
  ("2026-12-10, at the human's asking: the arrays are named items and doubled, not a and b, so each name says what it holds. Not picked: each_log(list), a function wrapping one call, which the track does not teach, when console.log(list) does it.");
  ("2026-12-10, at the human's asking: the goal is sorting, but the higher goal is gentle, so map and filter come first when they are easier. map comes before filter because it is each with one change, the value f hands back pushed into a new array, and it has no if. It is the function version of Doubling into a new array, b.push(a[i] * 2). It is named map, as JavaScript's own a.map is, which a later lesson can then call. The array inside map is result, a different name from the one outside. Not picked: console.log(map(items, double)), one call inside another, which is less gentle than keeping doubled first.");
  ("A set is four arrays of 2 to 4 numbers, shuffled. Reading backwards, the wrong program pushes list[i] and not value, what f handed back, so doubled is a copy of items. f's value is kept in a let first, value, because one thing to a line is gentler, and the step-by-step cannot yet step into a call inside push. The wrong output is every place doubled, 0, 2, 4, for a learner who mixes up the place and the item.");
  ("The writing is a first draft by Claude 2026-12-10.");
  let inputs = [
    [3, 1, 4],
    [5, 2],
    [2, 7, 1, 8],
    [6, 3, 9],
  ];
  function program_with(items, line_push) {
    "double declared, map declared, then map, then the new array written out";
    let joined = list_join_comma_space(items);
    let lines = [
      "function double(n) {",
      "  return n * 2;",
      "}",
      "function map(list, f) {",
      "  let result = [];",
      "  for (let i = 0; i < list.length; i++) {",
      "    let value = f(list[i]);",
      line_push,
      "  }",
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
    "f forgotten, so a copy";
    let v = program_with(items3, "    result.push(list[i]);");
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
    "doubling into a new array remembered, and each(a, thank), then the two put together";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_array_for_push_double,
      [
        "",
        "b.push(a[i] * 2);",
        " puts every item of ",
        "a",
        ", doubled, into a new array ",
        "b",
      ],
    );
    let parent2 = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent2,
      context,
      app_learn_js_lesson_function_each_thank,
      ["", "each(a, thank);", " calls ", "thank", " once for each item"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "map",
      " calls ",
      "f",
      " for every item, like ",
      "each",
      ", and pushes what ",
      "f",
      " hands back into a new array, ",
      "result",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      "map(items, double)",
      " hands back a new array with every item of ",
      "items",
      " doubled",
    ]);
    ("2026-12-23, at the human's asking, whose words were: the walkthrough at the beginning of lessons should explain to choose fn name first to teach the student this order of fn name before inputs. This is the first lesson calling a name that holds a function, so the order is said here, where it first shows on the screen");
    let box_order = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_order, [
      "In ",
      "f(list[i])",
      ", JavaScript reads the name ",
      "f",
      " first. ",
      "f",
      " holds ",
      "double",
      ", so the line reads ",
      "double(list[i])",
      ". Then it works out ",
      "list[i]",
      ", and then it calls ",
      "double",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([4, 2, 5]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "A new array from each item",
    "map(items, double)",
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
