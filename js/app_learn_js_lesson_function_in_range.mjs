import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_seat_less } from "./app_learn_js_lesson_statement_name_seat_less.mjs";
export function app_learn_js_lesson_function_in_range() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: in_range(n, max) returns 0 <= n && n < max, whether a seat is in a row of max seats numbered from 0, The seat, shorter written as a function");
  ("2026-12-08, at the human's asking: after last_index, a step toward the array functions before sorting, since it is the check that an index is inside an array of max items. It returns true or false, so the only wrong output is the other one; the wrong program tests the outside, n < 0 || max <= n, which gives the other one for every input. Each set has a seat on the edge, n equal to max, so the learner sees that the edge is outside. Not picked: n <= max, which only differs on that edge.");
  ("The writing is a first draft by Claude 2026-12-08.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Is the seat in the row?",
    called: "in_range",
    params: "n, max",
    returned: "0 <= n && n < max",
    wrong_returns: ["n < 0 || max <= n"],
    inputs: [
      ["3", "5"],
      ["5", "5"],
      ["0", "4"],
      ["7", "4"],
    ],
    example_args: ["4", "5"],
    remember_lesson: app_learn_js_lesson_statement_name_seat_less,
    remember_parts: [
      "a seat ",
      "n",
      " is in a row of ",
      "max",
      " seats numbered from ",
      "0",
      " when ",
      "0 <= n && n < max",
    ],
    explain_before: [],
    explain: [
      ["", "0 <= 4", " is ", "true"],
      ["", "4 < 5", " is ", "true"],
      ["So ", "true && true", " is ", "true"],
      [
        "But ",
        "in_range(5, 5)",
        " is ",
        "false",
        ", because ",
        "5 < 5",
        " is ",
        "false",
      ],
    ],
  });
  return lesson;
}
