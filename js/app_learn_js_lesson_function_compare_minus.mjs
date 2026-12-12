import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { subtract } from "./subtract.mjs";
import { greater_than } from "./greater_than.mjs";
import { less_than } from "./less_than.mjs";
import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
import { list_shuffle } from "./list_shuffle.mjs";
import { app_learn_js_container_light_blue } from "./app_learn_js_container_light_blue.mjs";
import { app_learn_js_remember_from_lesson } from "./app_learn_js_remember_from_lesson.mjs";
import { app_learn_js_lesson_function_compare } from "./app_learn_js_lesson_function_compare.mjs";
import { app_learn_js_div_cycle_code } from "./app_learn_js_div_cycle_code.mjs";
import { text_split_newline } from "./text_split_newline.mjs";
import { eval_console_log_lines } from "./eval_console_log_lines.mjs";
import { app_learn_js_code_lines_writes_out } from "./app_learn_js_code_lines_writes_out.mjs";
import { app_learn_js_lesson_statement_title_name_id } from "./app_learn_js_lesson_statement_title_name_id.mjs";
import { app_learn_js_lesson_code_logged_wrong_programs_stepping } from "./app_learn_js_lesson_code_logged_wrong_programs_stepping.mjs";
export function app_learn_js_lesson_function_compare_minus() {
  arguments_assert(arguments, 0);
  ("compare by subtracting: function compare(a, b) { return a - b; } console.log(compare(3, 8)); writes out -5. a - b is positive when a is bigger, negative when a is smaller and 0 when they are the same, the same side of 0 as the 1, -1 and 0 compare with if and else if returned");
  ("2026-12-12, at the human's asking: a lesson of its own before compare in one line hands a - b to sort, to point out that a > b gives a positive answer, a < b a negative one and the same numbers 0. It is called directly, as Compare two numbers was, so handing it to sort stays the one new thing of the lesson after.");
  ("A set is four pairs, shuffled: two where a is bigger, one where a is smaller and one where they are the same, so each side of 0 is met. Reading backwards, the wrong program hands back b - a, for a learner who mixes up the order, so the sign flips. The wrong outputs are what compare with if and else if returned, for a learner who thinks only -1, 1 or 0 can come back, the sign flipped, and a + b, each kept only when it differs from the right answer.");
  ("2026-12-12, at the human's asking: each of the three sides of 0 has its example, 7 - 1 is 6, 2 - 6 is -4 and 4 - 4 is 0, numbers none of the pairs asked about uses, so no example gives an answer away. 2026-12-12, at the human's asking: four different numbers for the first two, so the negative example is not the positive one turned round. Not picked: 9 - 2 and 2 - 9, written first, which also used 9 from the pair 12, 9.");
  ("The writing is a first draft by Claude 2026-12-12.");
  let inputs = [
    [3, 8],
    [8, 3],
    [5, 5],
    [12, 9],
  ];
  function program_with(pair, line_return) {
    "compare with the return given, then called on the pair and written out";
    let a = list_get(pair, 0);
    let b = list_get(pair, 1);
    let lines = [
      "function compare(a, b) {",
      line_return,
      "}",
      "console.log(compare(" + a + ", " + b + "));",
    ];
    let code = list_join_newline(lines);
    return code;
  }
  function program_of(pair2) {
    let code2 = program_with(pair2, "  return a - b;");
    return code2;
  }
  function wrong_programs_of(pair3) {
    "b - a, so the sign flips";
    let v = program_with(pair3, "  return b - a;");
    let programs = [v];
    return programs;
  }
  function wrong_outputs_of(pair4) {
    "what compare with branches returned, the sign flipped, and a + b, each only when it is not the right answer";
    let a2 = list_get(pair4, 0);
    let b2 = list_get(pair4, 1);
    let right = "" + subtract(a2, b2);
    let branch = greater_than(a2, b2) ? "1" : less_than(a2, b2) ? "-1" : "0";
    let candidates = [branch, "" + subtract(b2, a2), "" + (a2 + b2)];
    let outputs = [];
    for (let candidate of candidates) {
      if (not_equal(candidate, right) && not(outputs.includes(candidate))) {
        outputs.push(candidate);
      }
    }
    return outputs;
  }
  function inputs_get() {
    "each pair once, shuffled";
    let order = inputs.slice();
    list_shuffle(order);
    return order;
  }
  function above(root, context) {
    "compare with if and else if remembered, then a - b on the same side of 0";
    let parent = app_learn_js_container_light_blue(root);
    app_learn_js_remember_from_lesson(
      parent,
      context,
      app_learn_js_lesson_function_compare,
      [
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
      ],
    );
    let box = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box, [
      "When ",
      "a > b",
      ", ",
      "a - b",
      " is positive: ",
      "7 - 1",
      " is ",
      "6",
    ]);
    app_learn_js_div_cycle_code(box, [
      "When ",
      "a < b",
      ", ",
      "a - b",
      " is negative: ",
      "2 - 6",
      " is ",
      "-4",
    ]);
    app_learn_js_div_cycle_code(box, [
      "When ",
      "a",
      " and ",
      "b",
      " are the same, ",
      "a - b",
      " is ",
      "0",
      ": ",
      "4 - 4",
      " is ",
      "0",
    ]);
    app_learn_js_div_cycle_code(box, [
      "So ",
      "a - b",
      " is on the same side of ",
      "0",
      " as ",
      "1",
      ", ",
      "-1",
      " and ",
      "0",
    ]);
    let box_program = app_learn_js_container_light_blue(root);
    app_learn_js_div_cycle_code(box_program, ["Here is the complete program:"]);
    let code3 = program_of([10, 4]);
    let lines2 = text_split_newline(code3);
    let value = eval_console_log_lines(code3);
    app_learn_js_code_lines_writes_out(box_program, lines2, value);
  }
  let name_id = app_learn_js_lesson_statement_title_name_id(
    "Compare by subtracting",
    "return a - b;",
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
