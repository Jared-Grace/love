import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line_remembers } from "./app_learn_js_lesson_function_calls_line_remembers.mjs";
import { app_learn_js_lesson_function_grid_steps_objects } from "./app_learn_js_lesson_function_grid_steps_objects.mjs";
import { app_learn_js_lesson_function_king_steps } from "./app_learn_js_lesson_function_king_steps.mjs";
export function app_learn_js_lesson_function_king_steps_objects() {
  arguments_assert(arguments, 0);
  ("a function taking two objects: king_steps(from, to) returns Math.max(distance(from.row, to.row), distance(from.col, to.col)), King steps with each square an object {row, col}");
  ("2026-12-08, at the human's asking: after grid_steps with objects, which brought objects in as inputs, so here they are practice. It is the same calculation as king_steps, with the squares of grid_steps with objects; two inputs in place of four, and from.row reads closer to English than r1. The wrong program is the sum, as grid_steps; the other wrong output takes Math.min. The inputs are the squares of the lesson before, so the answer and both wrong outputs differ on every one. Not picked: 711 and 712 changed to objects, which would bring two new ideas at once.");
  ("The writing is a first draft by Claude 2026-12-08.");
  let lesson = app_learn_js_lesson_function_calls_line_remembers({
    title: "King steps with objects",
    declared_before: [
      "function distance(a, b) {",
      "  return Math.abs(b - a);",
      "}",
    ],
    logged_before: [],
    called: "king_steps",
    params: "from, to",
    returned:
      "Math.max(distance(from.row, to.row), distance(from.col, to.col))",
    title_code: "king_steps(from, to)",
    wrong_returns: [
      "distance(from.row, to.row) + distance(from.col, to.col)",
      "Math.min(distance(from.row, to.row), distance(from.col, to.col))",
    ],
    inputs: [
      ["{ row: 1, col: 2 }", "{ row: 4, col: 7 }"],
      ["{ row: 5, col: 8 }", "{ row: 1, col: 6 }"],
      ["{ row: 0, col: 3 }", "{ row: 4, col: 9 }"],
      ["{ row: 8, col: 4 }", "{ row: 2, col: 1 }"],
    ],
    example_args: ["{ row: 1, col: 1 }", "{ row: 3, col: 4 }"],
    remembers: [
      {
        lesson: app_learn_js_lesson_function_grid_steps_objects,
        parts: [
          "",
          "grid_steps(from, to)",
          " takes each square as one object, and reads ",
          "from.row",
          " and ",
          "from.col",
        ],
      },
      {
        lesson: app_learn_js_lesson_function_king_steps,
        parts: [
          "",
          "king_steps(1, 1, 3, 4)",
          " is ",
          "Math.max(2, 3)",
          ", which is ",
          "3",
        ],
      },
    ],
    explain_before: [],
    explain: [
      [
        "",
        "from.row",
        " is ",
        "1",
        " and ",
        "to.row",
        " is ",
        "3",
        ", so ",
        "distance(1, 3)",
        " is ",
        "2",
        " rows",
      ],
      [
        "",
        "from.col",
        " is ",
        "1",
        " and ",
        "to.col",
        " is ",
        "4",
        ", so ",
        "distance(1, 4)",
        " is ",
        "3",
        " columns",
      ],
      ["So ", "Math.max(2, 3)", " is ", "3", " steps"],
    ],
  });
  return lesson;
}
