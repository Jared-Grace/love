import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_grid_index } from "./app_learn_js_lesson_statement_name_grid_index.mjs";
export function app_learn_js_lesson_function_chair() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: chair(row, column, columns) returns row * columns + column, the number of a chair from its row and column, The chair from its row and column written as a function");
  ("2026-12-09, at the human's asking: the next lesson in course order after row. The column lesson between them gets no function version, because column(chair, columns) would only return chair % columns, one operator under a new name, the way shout was one built-in. This one holds two operations, and its name says what they mean together.");
  ("The wrong program swaps the two names, row + column * columns, and the other wrong output leaves out the column, row * columns. No input has row equal to column, which would make the swap give the right answer, and none has column 0, which would make the second one right. The example above is row 2 column 1 in rows of 3, the lesson's own example, so 7 is seen again.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Which chair?",
    called: "chair",
    params: "row, column, columns",
    returned: "row * columns + column",
    wrong_returns: ["row + column * columns", "row * columns"],
    inputs: [
      ["1", "2", "4"],
      ["3", "1", "5"],
      ["2", "3", "4"],
      ["4", "1", "2"],
    ],
    example_args: ["2", "1", "3"],
    remember_lesson: app_learn_js_lesson_statement_name_grid_index,
    remember_parts: [
      "",
      "row * columns + column",
      " is the chair in row ",
      "row",
      " and column ",
      "column",
    ],
    explain_before: [],
    explain: [
      ["", "2 * 3", " is ", "6"],
      ["", "6 + 1", " is ", "7"],
    ],
  });
  return lesson;
}
