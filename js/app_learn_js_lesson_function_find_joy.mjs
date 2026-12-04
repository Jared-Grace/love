import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { list_join } from "./list_join.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_or_text_index_of_or_minus_one } from "./list_or_text_index_of_or_minus_one.mjs";
import { equal } from "./equal.mjs";
import { text_to } from "./text_to.mjs";
import { list_size } from "./list_size.mjs";
import { add } from "./add.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_array_for_find } from "./app_learn_js_lesson_array_for_find.mjs";
import { app_learn_js_lesson_array_index_of } from "./app_learn_js_lesson_array_index_of.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_find_joy() {
  arguments_assert(arguments, 0);
  ('a function with a loop: find_joy(a) returns the index of joy from inside the loop, or -1 after the loop when joy is not there - the Where is joy? lesson written again as a function, giving back what .indexOf("joy") gives');
  ("2026-12-04, at the human's asking: functions with a loop, easiest first; after biggest, since here a return inside the loop stops it early");
  ("A set is four questions, each array once, shuffled: joy at index 0, at 1, at 2, and not there. Reading backwards, the wrong program has return -1; inside the loop after the if, so it gives up after the first item. The wrong outputs are -1 and the index counted from 1 when joy is there; undefined and the array's length when it is not.");
  ("Not picked: a word handed in as a second input, which is a second new thing at once. The writing is a first draft by Claude 2026-12-04.");
  let arrays = [
    ["joy", "love", "peace"],
    ["love", "joy", "peace"],
    ["peace", "love", "joy"],
    ["love", "peace", "hope"],
  ];
  function array_code(items) {
    function quoted(word) {
      let q = '"' + word + '"';
      return q;
    }
    let words = list_map(items, quoted);
    let joined = list_join(words, ", ");
    let code = "[" + joined + "]";
    return code;
  }
  function program_with(items2, give_up_inside) {
    "find_joy declared, returning from inside the loop when joy is found, then called inside console.log";
    let after_if = give_up_inside
      ? ["    return -1;", "  }", "}"]
      : ["  }", "  return -1;", "}"];
    let b = list_concat(after_if, [
      "console.log(find_joy(" + array_code(items2) + "));",
    ]);
    let lines = list_concat(
      [
        "function find_joy(a) {",
        "  for (let i = 0; i < a.length; i++) {",
        '    if (a[i] === "joy") {',
        "      return i;",
        "    }",
      ],
      b,
    );
    let code2 = list_join_newline(lines);
    return code2;
  }
  function program_of(items3) {
    let code3 = program_with(items3, false);
    return code3;
  }
  function wrong_programs_of(items4) {
    "return -1; inside the loop, so it gives up after the first item";
    let v = program_with(items4, true);
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(items5) {
    "-1 and the index counted from 1 when joy is there; undefined and the length when it is not";
    let index = list_or_text_index_of_or_minus_one(items5, "joy");
    if (equal(index, -1)) {
      let input = list_size(items5);
      let size = text_to(input);
      let missing = ["undefined", size];
      return missing;
    }
    let input2 = add(index, 1);
    let counted = text_to(input2);
    let found = ["-1", counted];
    return found;
  }
  function inputs_get() {
    "each array once, shuffled";
    let order = arrays.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "Where is joy? remembered, -1 remembered, then the index returned";
    let box_find = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_find,
      context,
      app_learn_js_lesson_array_for_find,
      [
        "",
        'if (a[i] === "joy")',
        " inside a loop finds the index ",
        "i",
        " of joy",
      ],
    );
    let box_missing = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      box_missing,
      context,
      app_learn_js_lesson_array_index_of,
      ["", '.indexOf("joy")', " gives ", "-1", " when joy is not in the array"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "return i;",
      " inside the loop stops the loop and the function at once",
    ]);
    app_learn_js_div_cycle_code(box, [
      "",
      "return -1;",
      " is after the loop, so it runs only when every item has been checked and none was joy",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code4 = program_of(["hope", "joy", "love"]);
    let lines2 = text_split_newline(code4);
    let value = eval_console_log_lines(code4);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Return where joy is",
    "find_joy(a)",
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
