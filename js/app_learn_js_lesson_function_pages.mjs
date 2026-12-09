import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_pages_read } from "./app_learn_js_lesson_statement_name_pages_read.mjs";
export function app_learn_js_lesson_function_pages() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: pages(first, last) returns last - first + 1, how many pages from one page to a later one counting both, Pages read written as a function");
  ("2026-12-09, at the human's asking, in a batch of six in course order. The wrong program forgets the + 1, last - first, the off-by-one mistake the lesson is for, and the other wrong output takes 1 away instead, last - first - 1; both differ from the answer for every input. The inputs are four of the lesson's own five pairs; the example above is the lesson's own 3 and 7.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "How many pages?",
    called: "pages",
    params: "first, last",
    returned: "last - first + 1",
    wrong_returns: ["last - first", "last - first - 1"],
    inputs: [
      ["2", "7"],
      ["1", "9"],
      ["4", "5"],
      ["10", "12"],
    ],
    example_args: ["3", "7"],
    remember_lesson: app_learn_js_lesson_statement_name_pages_read,
    remember_parts: [
      "",
      "last - first + 1",
      " is how many pages from ",
      "first",
      " to ",
      "last",
      ", counting both",
    ],
    explain_before: [],
    explain: [
      ["", "7 - 3", " is ", "4"],
      ["", "4 + 1", " is ", "5", ", because page 3 is read too"],
    ],
  });
  return lesson;
}
