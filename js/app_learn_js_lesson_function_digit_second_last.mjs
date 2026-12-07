import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line } from "./app_learn_js_lesson_function_calls_line.mjs";
import { app_learn_js_lesson_statement_name_digit_second_last } from "./app_learn_js_lesson_statement_name_digit_second_last.mjs";
export function app_learn_js_lesson_function_digit_second_last() {
  arguments_assert(arguments, 0);
  ("a function calling two functions: digit_second_last(n) returns last_digit(drop_last(n)), the second-last digit written again from two functions taught before");
  ("2026-12-05, at the human's asking: the fifth of the functions that call functions. The wrong program calls them in the other order, which always gives 0; the other wrong output is the last digit. Each input's second-last digit is neither 0 nor its last digit. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_calls_line({
    title: "Return the second-last digit",
    declared_before: [
      "function last_digit(n) {",
      "  return n % 10;",
      "}",
      "function drop_last(n) {",
      "  return Math.floor(n / 10);",
      "}",
    ],
    logged_before: [],
    called: "digit_second_last",
    params: "n",
    returned: "last_digit(drop_last(n))",
    title_code: "last_digit(drop_last(n))",
    wrong_returns: ["drop_last(last_digit(n))", "last_digit(n)"],
    inputs: [["472"], ["935"], ["281"], ["3614"]],
    example_args: ["123"],
    remember_lesson: app_learn_js_lesson_statement_name_digit_second_last,
    remember_parts: [
      "",
      "Math.floor(n / 10) % 10",
      " is the second-last digit of ",
      "n",
    ],
    explain: [
      [
        "In ",
        "last_digit(drop_last(n))",
        " the call ",
        "drop_last(n)",
        " is solved first",
      ],
      ["In ", "digit_second_last(123)", " the input ", "n", " is ", "123"],
      [
        "",
        "drop_last(123)",
        " is ",
        "12",
        ", so ",
        "last_digit(drop_last(123))",
        " is ",
        "last_digit(12)",
      ],
      ["", "last_digit(12)", " is ", "2"],
    ],
  });
  return lesson;
}
