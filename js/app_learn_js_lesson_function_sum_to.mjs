import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_sum_to } from "./app_learn_js_lesson_statement_name_sum_to.mjs";
export function app_learn_js_lesson_function_sum_to() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: sum_to(n) returns n * (n + 1) / 2, the sum 1 + 2 + ... + n from three short lines written again as one return");
  ("2026-12-05, at the human's asking: small functions that follow the course, easiest first. The wrong program drops the brackets; the other wrong output is not halved. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Sum up to n",
    called: "sum_to",
    params: "n",
    returned: "n * (n + 1) / 2",
    wrong_returns: ["n * n + 1 / 2", "n * (n + 1)"],
    inputs: [["4"], ["5"], ["6"], ["3"]],
    example_args: ["10"],
    remember_lesson: app_learn_js_lesson_statement_name_sum_to,
    remember_parts: [
      "the sum ",
      "1 + 2 + ... + n",
      " is ",
      "n",
      " times ",
      "n + 1",
      ", halved",
    ],
    explain: [
      ["In ", "sum_to(10)", " the input ", "n", " is ", "10"],
      [
        "",
        "10 * (10 + 1) / 2",
        " is ",
        "10 * 11 / 2",
        ", which is ",
        "110 / 2",
        ", which is ",
        "55",
      ],
      ["so ", "1 + 2 + ... + 10", " is ", "55"],
    ],
  });
  return lesson;
}
