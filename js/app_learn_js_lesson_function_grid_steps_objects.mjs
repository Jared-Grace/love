import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line_remembers } from "./app_learn_js_lesson_function_calls_line_remembers.mjs";
import { app_learn_js_lesson_object_property } from "./app_learn_js_lesson_object_property.mjs";
import { app_learn_js_lesson_function_grid_steps } from "./app_learn_js_lesson_function_grid_steps.mjs";
export function app_learn_js_lesson_function_grid_steps_objects() {
  arguments_assert(arguments, 0);
  ("a function taking two objects: grid_steps(from, to) returns distance(from.row, to.row) + distance(from.col, to.col), Steps on a grid with each square an object {row, col}");
  ("2026-12-08, at the human's asking: the first function lesson whose inputs are objects, right after king_steps, and before king_steps with objects. It is the same calculation as grid_steps, so the object is the one new thing; two inputs in place of four, and from.row reads closer to English than r1. The wrong program mixes rows and columns, distance(from.row, from.col) + distance(to.row, to.col), as in grid_steps; the other wrong output counts the rows only. The inputs are the squares of grid_steps, where the answer and both wrong outputs differ on every one.");
  ("The writing is a first draft by Claude 2026-12-08.");
  let lesson = app_learn_js_lesson_function_calls_line_remembers({
    title: "Grid steps with objects",
    declared_before: [
      "function distance(a, b) {",
      "  return Math.abs(b - a);",
      "}",
    ],
    logged_before: [],
    called: "grid_steps",
    params: "from, to",
    returned: "distance(from.row, to.row) + distance(from.col, to.col)",
    title_code: "grid_steps(from, to)",
    wrong_returns: [
      "distance(from.row, from.col) + distance(to.row, to.col)",
      "distance(from.row, to.row)",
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
        lesson: app_learn_js_lesson_object_property,
        parts: [
          "the curly braces of an object hold values, each with a name in front of it, and ",
          "p.name",
          " reads the value named ",
          "name",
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
        "Each square is now one object, so there are two inputs in place of four",
      ],
    ],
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
      ["So ", "2 + 3", " is ", "5", " steps"],
    ],
  });
  return lesson;
}
