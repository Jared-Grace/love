import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_average_three } from "./app_learn_js_lesson_statement_name_average_three.mjs";
export function app_learn_js_lesson_function_average_3() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: average_3(a, b, c) returns (a + b + c) / 3, the average of three written again as a function; the first function with three inputs");
  ("2026-12-05, at the human's asking: small functions that follow the course, easiest first. Each set adds to a multiple of 3 and c is one too, so every output is whole. The wrong program drops the brackets, so only c is divided; the other wrong output is the total not divided. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Return an average of three",
    called: "average_3",
    params: "a, b, c",
    returned: "(a + b + c) / 3",
    wrong_returns: ["a + b + c / 3", "a + b + c"],
    inputs: [
      ["2", "4", "6"],
      ["5", "1", "3"],
      ["4", "8", "9"],
      ["7", "2", "3"],
    ],
    example_args: ["3", "5", "7"],
    remember_lesson: app_learn_js_lesson_statement_name_average_three,
    remember_parts: [
      "the average of three is ",
      "a + b + c",
      " divided by ",
      "3",
    ],
    explain: [
      ["A function can take three inputs, as in ", "average_3(a, b, c)"],
      [
        "In ",
        "average_3(3, 5, 7)",
        " the input ",
        "a",
        " is ",
        "3",
        ", ",
        "b",
        " is ",
        "5",
        " and ",
        "c",
        " is ",
        "7",
      ],
      ["", "(3 + 5 + 7) / 3", " is ", "15 / 3"],
      ["", "15 / 3", " is ", "5"],
    ],
  });
  return lesson;
}
