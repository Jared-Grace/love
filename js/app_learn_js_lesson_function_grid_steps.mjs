import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line_remembers } from "./app_learn_js_lesson_function_calls_line_remembers.mjs";
import { app_learn_js_lesson_statement_name_grid_steps } from "./app_learn_js_lesson_statement_name_grid_steps.mjs";
import { app_learn_js_lesson_function_distance } from "./app_learn_js_lesson_function_distance.mjs";
export function app_learn_js_lesson_function_grid_steps() {
  arguments_assert(arguments, 0);
  ("a function calling one function twice: grid_steps(r1, c1, r2, c2) returns distance(r1, r2) + distance(c1, c2), the steps between two squares of a grid moving up, down, left or right, Steps on a grid written as a function");
  ("2026-12-08, at the human's asking: the second of three, after distance and before king_steps, so one small helper is seen used twice. The wrong program mixes rows and columns, distance(r1, c1) + distance(r2, c2); the other wrong output counts the rows only. The inputs were chosen so the answer and both wrong outputs differ on every one. Not picked: Math.abs written out twice, which distance has already named.");
  ("The writing is a first draft by Claude 2026-12-08.");
  ("2026-12-08, at the human's asking: it remembers the lesson it rewrites, Steps on a grid, as well as distance, the helper it calls.");
  let lesson = app_learn_js_lesson_function_calls_line_remembers({
    title: "Steps on a grid",
    declared_before: [
      "function distance(a, b) {",
      "  return Math.abs(b - a);",
      "}",
    ],
    logged_before: [],
    called: "grid_steps",
    params: "r1, c1, r2, c2",
    returned: "distance(r1, r2) + distance(c1, c2)",
    title_code: "grid_steps(r1, c1, r2, c2)",
    wrong_returns: ["distance(r1, c1) + distance(r2, c2)", "distance(r1, r2)"],
    inputs: [
      ["1", "2", "4", "7"],
      ["5", "8", "1", "6"],
      ["0", "3", "4", "9"],
      ["8", "4", "2", "1"],
    ],
    example_args: ["1", "1", "3", "4"],
    remembers: [
      {
        lesson: app_learn_js_lesson_statement_name_grid_steps,
        parts: [
          "the steps between two squares of a grid are ",
          "rows + cols",
          ", the rows apart added to the columns apart",
        ],
      },
      {
        lesson: app_learn_js_lesson_function_distance,
        parts: [
          "",
          "distance(a, b)",
          " is how far apart ",
          "a",
          " and ",
          "b",
          " are, whichever is first",
        ],
      },
    ],
    explain_before: [["A step goes up, down, left or right"]],
    explain: [
      ["", "distance(1, 3)", " is ", "2", " rows"],
      ["", "distance(1, 4)", " is ", "3", " columns"],
      ["So ", "2 + 3", " is ", "5", " steps"],
    ],
  });
  return lesson;
}
