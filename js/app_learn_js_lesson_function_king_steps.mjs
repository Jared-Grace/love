import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line_remembers } from "./app_learn_js_lesson_function_calls_line_remembers.mjs";
import { app_learn_js_lesson_statement_name_king_steps } from "./app_learn_js_lesson_statement_name_king_steps.mjs";
import { app_learn_js_lesson_function_grid_steps } from "./app_learn_js_lesson_function_grid_steps.mjs";
export function app_learn_js_lesson_function_king_steps() {
  arguments_assert(arguments, 0);
  ("a function calling one function twice inside Math.max: king_steps(r1, c1, r2, c2) returns Math.max(distance(r1, r2), distance(c1, c2)), the steps between two squares when a step may also go diagonally, as a chess king moves, King steps written as a function");
  ("2026-12-08, at the human's asking: the last of three, after distance and grid_steps; the same two calls of distance as grid_steps, joined by Math.max in place of +. The wrong program is grid_steps' own sum; the other wrong output takes Math.min. Every input has rows and columns apart that differ and are not 0, so the answer and both wrong outputs differ on every one. The example is the one grid_steps used, so 5 steps there are seen becoming 3 here.");
  ("The writing is a first draft by Claude 2026-12-08.");
  ("2026-12-08, at the human's asking: it remembers the lesson it rewrites, King steps, as well as grid_steps, the lesson before.");
  let lesson = app_learn_js_lesson_function_calls_line_remembers({
    title: "Steps of a king",
    declared_before: [
      "function distance(a, b) {",
      "  return Math.abs(b - a);",
      "}",
    ],
    logged_before: [],
    called: "king_steps",
    params: "r1, c1, r2, c2",
    returned: "Math.max(distance(r1, r2), distance(c1, c2))",
    title_code: "king_steps(r1, c1, r2, c2)",
    wrong_returns: [
      "distance(r1, r2) + distance(c1, c2)",
      "Math.min(distance(r1, r2), distance(c1, c2))",
    ],
    inputs: [
      ["1", "2", "4", "7"],
      ["5", "8", "1", "6"],
      ["0", "3", "4", "9"],
      ["8", "4", "2", "1"],
    ],
    example_args: ["1", "1", "3", "4"],
    remembers: [
      {
        lesson: app_learn_js_lesson_statement_name_king_steps,
        parts: [
          "a king's steps are ",
          "Math.max(r, c)",
          ", the bigger of the rows apart and the columns apart",
        ],
      },
      {
        lesson: app_learn_js_lesson_function_grid_steps,
        parts: [
          "",
          "grid_steps(1, 1, 3, 4)",
          " is ",
          "2 + 3",
          ", which is ",
          "5",
        ],
      },
    ],
    explain_before: [
      [
        "A king may also step diagonally, which moves one row and one column at once",
      ],
    ],
    explain: [
      ["", "distance(1, 3)", " is ", "2", " rows"],
      ["", "distance(1, 4)", " is ", "3", " columns"],
      [
        "Two diagonal steps and one more, so ",
        "Math.max(2, 3)",
        " is ",
        "3",
        " steps",
      ],
    ],
  });
  return lesson;
}
