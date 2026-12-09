import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_page_start } from "./app_learn_js_lesson_statement_name_page_start.mjs";
export function app_learn_js_lesson_function_page_start() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: page_start(page, size) returns (page - 1) * size, the first photo on a page when photos are numbered from 0 and pages from 1, The first photo written as a function");
  ("2026-12-09, at the human's asking, in a batch of six in course order. The wrong program forgets the - 1, page * size, and the other wrong output leaves out the brackets, page - 1 * size, which multiplies first; both differ from the answer for every input. The inputs are page 1, which the lesson always asks, and three of its four ordinary pages; the example above is the lesson's own 3 and 10.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "The first photo on a page",
    called: "page_start",
    params: "page, size",
    returned: "(page - 1) * size",
    wrong_returns: ["page * size", "page - 1 * size"],
    inputs: [
      ["1", "10"],
      ["2", "5"],
      ["4", "6"],
      ["5", "3"],
    ],
    example_args: ["3", "10"],
    remember_lesson: app_learn_js_lesson_statement_name_page_start,
    remember_parts: [
      "",
      "(page - 1) * size",
      " is the first photo on page ",
      "page",
      " when each page holds ",
      "size",
    ],
    explain_before: [],
    explain: [
      ["", "3 - 1", " is ", "2", ", the pages before"],
      ["", "2 * 10", " is ", "20"],
    ],
  });
  return lesson;
}
