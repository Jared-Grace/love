import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_digit_split } from "./app_learn_js_lesson_statement_name_digit_split.mjs";
export function app_learn_js_lesson_function_last_digit() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: last_digit(n) returns n % 10, a number's last digit written again as a function");
  ("2026-12-05, at the human's asking: small functions that follow the course, easiest first. The wrong program divides in place of the remainder; the other wrong output is the number left in front of the last digit. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Return the last digit",
    called: "last_digit",
    params: "n",
    returned: "n % 10",
    wrong_returns: ["n / 10", "Math.floor(n / 10)"],
    inputs: [["347"], ["582"], ["916"], ["263"]],
    example_args: ["125"],
    remember_lesson: app_learn_js_lesson_statement_name_digit_split,
    remember_parts: ["", "n % 10", " is the last digit of ", "n"],
    explain: [
      ["In ", "last_digit(125)", " the input ", "n", " is ", "125"],
      [
        "",
        "125",
        " divided by ",
        "10",
        " is ",
        "12",
        " with ",
        "5",
        " left over, so ",
        "125 % 10",
        " is ",
        "5",
      ],
    ],
  });
  return lesson;
}
