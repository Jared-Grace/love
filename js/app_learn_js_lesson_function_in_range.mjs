import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line_remembers } from "./app_learn_js_lesson_function_calls_line_remembers.mjs";
import { app_learn_js_lesson_statement_name_seat_less } from "./app_learn_js_lesson_statement_name_seat_less.mjs";
import { app_learn_js_lesson_function_is_between } from "./app_learn_js_lesson_function_is_between.mjs";
export function app_learn_js_lesson_function_in_range() {
  arguments_assert(arguments, 0);
  ("a function calling a function: in_range(n, max) returns is_between(n, 0, max - 1), whether a seat is in a row of max seats numbered from 0, The seat, shorter written as a function");
  ("2026-12-08, at the human's asking: after last_index, a step toward the array functions before sorting, since it is the check that an index is inside an array of max items. It returns true or false, so the only wrong output is the other one; the wrong program tests the outside, n < 0 || max <= n, which gives the other one for every input. Each set has a seat on the edge, n equal to max, so the learner sees that the edge is outside. Not picked: n <= max, which only differs on that edge.");
  ("2026-12-09, at the human's asking, for DRY: the body calls is_between, as in_row does, rather than writing the two comparisons again. The last seat is max - 1, as last_index taught. Not picked: 0 <= n && n < max written out, the first draft and the usual way an index check is written, kept out because it repeats what is_between already names.");
  ("The writing is a first draft by Claude 2026-12-08.");
  let lesson = app_learn_js_lesson_function_calls_line_remembers({
    title: "Is the seat in the row?",
    declared_before: [
      "function is_between(n, low, high) {",
      "  return low <= n && n <= high;",
      "}",
    ],
    logged_before: [],
    called: "in_range",
    params: "n, max",
    returned: "is_between(n, 0, max - 1)",
    title_code: "in_range(n, max)",
    wrong_returns: ["n < 0 || max <= n"],
    inputs: [
      ["3", "5"],
      ["5", "5"],
      ["0", "4"],
      ["7", "4"],
    ],
    example_args: ["4", "5"],
    remembers: [
      {
        lesson: app_learn_js_lesson_statement_name_seat_less,
        parts: [
          "a seat ",
          "n",
          " is in a row of ",
          "max",
          " seats numbered from ",
          "0",
          " when ",
          "0 <= n && n < max",
        ],
      },
      {
        lesson: app_learn_js_lesson_function_is_between,
        parts: [
          "",
          "is_between(n, low, high)",
          " is whether ",
          "n",
          " is from ",
          "low",
          " to ",
          "high",
        ],
      },
    ],
    explain_before: [],
    explain: [
      ["The last seat is ", "5 - 1", ", which is ", "4"],
      ["So ", "in_range(4, 5)", " calls ", "is_between(4, 0, 4)"],
      ["", "0 <= 4 && 4 <= 4", " is ", "true"],
      [
        "But ",
        "in_range(5, 5)",
        " is ",
        "false",
        ", because ",
        "5 <= 4",
        " is ",
        "false",
      ],
    ],
  });
  return lesson;
}
