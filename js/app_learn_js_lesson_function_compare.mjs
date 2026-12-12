import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { not_equal } from "./not_equal.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_sign } from "./app_learn_js_lesson_function_sign.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_compare() {
  arguments_assert(arguments, 0);
  ("compare two numbers: compare(a, b) returns 1 when a is bigger, -1 when a is smaller, and 0 when they are the same - sign(n)'s if, else if and else, about two numbers rather than one: console.log(compare(3, 8)); writes out -1");
  ("2026-12-12, at the human's asking: compare is met on its own, called directly, before it is handed to sort, so Sort with a compare function has only one new thing, handing a function to sort.");
  ("A set is four pairs, shuffled: two where a is bigger, one where a is smaller, and one where they are the same, so each branch is met. The wrong program moves each return one branch along, as in sign(n), so it is wrong for every pair, whichever branch runs. The wrong outputs are the other two of -1, 0 and 1.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    [3, 8],
    [8, 3],
    [5, 5],
    [12, 9],
  ];
  function program_with(pair, bigger, smaller, same) {
    "compare with the returns given, then called on the pair and written out";
    let a = list_get(pair, 0);
    let b = list_get(pair, 1);
    let lines = [
      "function compare(a, b) {",
      "  if (a > b) {",
      "    return " + bigger + ";",
      "  } else if (a < b) {",
      "    return " + smaller + ";",
      "  } else {",
      "    return " + same + ";",
      "  }",
      "}",
      "console.log(compare(" + a + ", " + b + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "1", "-1", "0");
    return code2;
  }
  function wrong_programs_of(pair3) {
    "each return moved one branch along";
    let v = program_with(pair3, "0", "1", "-1");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair4) {
    "the other two of -1, 0 and 1";
    let code4 = program_of(pair4);
    let right = eval_console_log_lines(code4);
    function other_is(text) {
      let n = not_equal(text, right);
      return n;
    }
    let outputs = list_filter(["-1", "0", "1"], other_is);
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "sign(n) remembered, then compare(a, b) about two numbers";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_sign,
      ["", "sign(n)", " returns ", "1", ", ", "-1", " or ", "0"],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "",
      "compare(a, b)",
      " returns ",
      "1",
      " when ",
      "a",
      " is bigger, ",
      "-1",
      " when ",
      "a",
      " is smaller, and ",
      "0",
      " when they are the same",
    ]);
    app_learn_js_div_cycle_code(box, [
      "Like ",
      "sign(n)",
      ", but about two numbers rather than one",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([10, 4]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Compare two numbers",
    "compare(a, b)",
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
