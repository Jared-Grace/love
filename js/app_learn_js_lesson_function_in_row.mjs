import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line_remembers } from "./app_learn_js_lesson_function_calls_line_remembers.mjs";
import { app_learn_js_lesson_statement_name_seat_one } from "./app_learn_js_lesson_statement_name_seat_one.mjs";
import { app_learn_js_lesson_function_is_between } from "./app_learn_js_lesson_function_is_between.mjs";
export function app_learn_js_lesson_function_in_row() {
  arguments_assert(arguments, 0);
  ("a function calling a function: in_row(n, max) returns is_between(n, 1, max), whether a seat is in a row of max seats numbered from 1, The seat, from 1 written as a function");
  ("2026-12-09, at the human's asking, in a batch of six in course order. The human then asked whether is_between could be used in it, the same day: it can, since a seat numbered from 1 is in the row when it is between 1 and max, so the body calls is_between rather than writing the two comparisons again. Not picked: 1 <= n && n <= max written out, the first draft, which repeats what is_between already names.");
  ("It returns true or false, so the only wrong output is the other one, written as its own expression as is_between's is, n < 1 || max < n. No call of is_between gives the other answer on every input: a wrong low end or high end only differs on an edge. Two inputs are in the row, both at an edge, and two are one past an edge, because one past the edge is the mistake this check is for. The seat-from-0 lesson after it gets no function version, since in_range already is one.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_calls_line_remembers({
    title: "Is the seat in the row?",
    declared_before: [
      "function is_between(n, low, high) {",
      "  return low <= n && n <= high;",
      "}",
    ],
    logged_before: [],
    called: "in_row",
    params: "n, max",
    returned: "is_between(n, 1, max)",
    title_code: "in_row(n, max)",
    wrong_returns: ["n < 1 || max < n"],
    inputs: [
      ["1", "4"],
      ["6", "6"],
      ["0", "5"],
      ["6", "5"],
    ],
    example_args: ["3", "5"],
    remembers: [
      {
        lesson: app_learn_js_lesson_statement_name_seat_one,
        parts: [
          "a seat ",
          "n",
          " is in a row of ",
          "max",
          " seats numbered from ",
          "1",
          " when ",
          "1 <= n && n <= max",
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
      ["", "in_row(3, 5)", " calls ", "is_between(3, 1, 5)"],
      ["", "1 <= 3 && 3 <= 5", " is ", "true"],
      [
        "But ",
        "in_row(6, 5)",
        " is ",
        "false",
        ", because ",
        "6 <= 5",
        " is ",
        "false",
      ],
    ],
  });
  return lesson;
}
