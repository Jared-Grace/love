import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line_remembers } from "./app_learn_js_lesson_function_calls_line_remembers.mjs";
import { app_learn_js_lesson_statement_name_grid_inside } from "./app_learn_js_lesson_statement_name_grid_inside.mjs";
import { app_learn_js_lesson_function_in_range } from "./app_learn_js_lesson_function_in_range.mjs";
export function app_learn_js_lesson_function_inside() {
  arguments_assert(arguments, 0);
  ("a function calling one function twice: inside(r, c, rows, cols) returns in_range(r, rows) && in_range(c, cols), whether a square is inside a grid numbered from 0, Inside the grid written as a function");
  ("2026-12-09, at the human's asking, in a batch of six in course order. It uses in_range, the seat check, once for the row and once for the column, as grid_steps uses distance twice. It returns true or false, so there is one wrong program: rows and columns mixed up, in_range(r, cols) && in_range(c, rows). Every input was chosen so the mix-up gives the other answer: two squares inside and two outside, three of them from the lesson's own lists and one, 0 3 4 2, added because the rest of its outside squares give the same answer either way. The example above is the lesson's own 2 1 4 3.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_calls_line_remembers({
    title: "Inside the grid?",
    declared_before: [
      "function is_between(n, low, high) {",
      "  return low <= n && n <= high;",
      "}",
      "function in_range(n, max) {",
      "  return is_between(n, 0, max - 1);",
      "}",
    ],
    logged_before: [],
    called: "inside",
    params: "r, c, rows, cols",
    returned: "in_range(r, rows) && in_range(c, cols)",
    title_code: "inside(r, c, rows, cols)",
    wrong_returns: ["in_range(r, cols) && in_range(c, rows)"],
    inputs: [
      ["2", "4", "3", "5"],
      ["3", "1", "4", "2"],
      ["3", "2", "3", "4"],
      ["0", "3", "4", "2"],
    ],
    example_args: ["2", "1", "4", "3"],
    remembers: [
      {
        lesson: app_learn_js_lesson_statement_name_grid_inside,
        parts: [
          "a square is inside the grid when its row ",
          "r",
          " is inside and its column ",
          "c",
          " is inside",
        ],
      },
      {
        lesson: app_learn_js_lesson_function_in_range,
        parts: [
          "",
          "in_range(n, max)",
          " is whether ",
          "n",
          " is in a row of ",
          "max",
          " numbered from ",
          "0",
        ],
      },
    ],
    explain_before: [],
    explain: [
      ["", "in_range(2, 4)", " is ", "true", ", so row 2 is inside"],
      ["", "in_range(1, 3)", " is ", "true", ", so column 1 is inside"],
      ["So ", "true && true", " is ", "true"],
    ],
  });
  return lesson;
}
