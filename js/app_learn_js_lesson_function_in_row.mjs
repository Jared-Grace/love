import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_seat_one } from "./app_learn_js_lesson_statement_name_seat_one.mjs";
export function app_learn_js_lesson_function_in_row() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: in_row(n, max) returns 1 <= n && n <= max, whether a seat is in a row of max seats numbered from 1, The seat, from 1 written as a function");
  ("2026-12-09, at the human's asking, in a batch of six in course order. It returns true or false, so the only wrong output is the other one, written as its own expression as in_range's is, n < 1 || max < n. Two inputs are in the row, both at an edge, and two are one past an edge, because one past the edge is the mistake this check is for. The seat-from-0 lesson after it gets no function version, since in_range already is one.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Is the seat in the row?",
    called: "in_row",
    params: "n, max",
    returned: "1 <= n && n <= max",
    wrong_returns: ["n < 1 || max < n"],
    inputs: [
      ["1", "4"],
      ["6", "6"],
      ["0", "5"],
      ["6", "5"],
    ],
    example_args: ["3", "5"],
    remember_lesson: app_learn_js_lesson_statement_name_seat_one,
    remember_parts: [
      "a seat ",
      "n",
      " is in a row of ",
      "max",
      " seats numbered from ",
      "1",
      " when ",
      "1 <= n && n <= max",
    ],
    explain_before: [],
    explain: [
      ["", "1 <= 3", " is ", "true"],
      ["", "3 <= 5", " is ", "true"],
      ["So ", "true && true", " is ", "true"],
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
