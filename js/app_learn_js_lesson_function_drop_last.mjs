import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_digit_rest } from "./app_learn_js_lesson_statement_name_digit_rest.mjs";
export function app_learn_js_lesson_function_drop_last() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: drop_last(n) returns Math.floor(n / 10), the number left in front of a number's last digit written again as a function");
  ("2026-12-05, at the human's asking: small functions that follow the course, easiest first. The wrong program forgets to round down; the other wrong output is the last digit itself. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Drop the last digit",
    called: "drop_last",
    params: "n",
    returned: "Math.floor(n / 10)",
    wrong_returns: ["n / 10", "n % 10"],
    inputs: [["347"], ["582"], ["916"], ["263"]],
    example_args: ["125"],
    remember_lesson: app_learn_js_lesson_statement_name_digit_rest,
    remember_parts: [
      "",
      "Math.floor(n / 10)",
      " is ",
      "n",
      " without its last digit",
    ],
    explain: [
      ["In ", "drop_last(125)", " the division ", "125 / 10", " is ", "12.5"],
      [
        "",
        "Math.floor(12.5)",
        " rounds down to ",
        "12",
        ", which is ",
        "125",
        " without its last digit",
      ],
    ],
  });
  return lesson;
}
