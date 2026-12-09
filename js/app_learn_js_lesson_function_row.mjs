import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_grid_row } from "./app_learn_js_lesson_statement_name_grid_row.mjs";
export function app_learn_js_lesson_function_row() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: row(chair, columns) returns Math.floor(chair / columns), the row of a numbered chair in rows of chairs, The row of a chair written as a function");
  ("2026-12-09, at the human's asking: the function lessons go through the lessons before them in course order, and this is the first one there without a function version. The wrong program leaves out Math.floor, so it gives back a number with a part after the point for every input, since no chair here is a whole number of rows. The other wrong output divides the other way round, columns / chair, which is 0 after Math.floor for every input. The inputs are four of the lesson's own five pairs; the fifth, 11 and 2, is the example above, so 5.5 is seen turned into 5. Not picked: chair % columns as a wrong answer, since % is not taught until the lesson after, and it matches the row for 10 and 4.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Which row?",
    called: "row",
    params: "chair, columns",
    returned: "Math.floor(chair / columns)",
    wrong_returns: ["chair / columns", "Math.floor(columns / chair)"],
    inputs: [
      ["10", "4"],
      ["9", "2"],
      ["17", "5"],
      ["13", "2"],
    ],
    example_args: ["11", "2"],
    remember_lesson: app_learn_js_lesson_statement_name_grid_row,
    remember_parts: [
      "",
      "Math.floor(chair / columns)",
      " is the row of ",
      "chair",
      " when each row has ",
      "columns",
      " chairs",
    ],
    explain_before: [],
    explain: [
      ["", "11 / 2", " is ", "5.5"],
      ["", "Math.floor(5.5)", " is ", "5"],
    ],
  });
  return lesson;
}
