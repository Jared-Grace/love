import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line } from "./app_learn_js_lesson_function_calls_line.mjs";
import { app_learn_js_lesson_function_digit_second_last } from "./app_learn_js_lesson_function_digit_second_last.mjs";
export function app_learn_js_lesson_function_last_two_sum() {
  arguments_assert(arguments, 0);
  ("a function calling functions on both sides of a +: last_two_sum(n) returns last_digit(n) + digit_second_last(n), the last two digits added");
  ("2026-12-07, at the human's asking: it calls digit_second_last, taught the lesson before, in place of writing last_digit(drop_last(n)) out again - a function taught is used by its name. Not picked: the call written out, which the lesson before had already named");
  ("2026-12-05, at the human's asking: the last of the functions that call functions. The wrong program adds the number in front of the last digit, not its last digit; the other wrong output adds the last digit to itself. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_calls_line({
    title: "Add the last two digits",
    declared_before: [
      "function last_digit(n) {",
      "  return n % 10;",
      "}",
      "function drop_last(n) {",
      "  return Math.floor(n / 10);",
      "}",
      "function digit_second_last(n) {",
      "  return last_digit(drop_last(n));",
      "}",
    ],
    logged_before: [],
    called: "last_two_sum",
    params: "n",
    returned: "last_digit(n) + digit_second_last(n)",
    title_code: "last_two_sum(n)",
    wrong_returns: [
      "last_digit(n) + drop_last(n)",
      "last_digit(n) + last_digit(n)",
    ],
    inputs: [["472"], ["935"], ["281"], ["3614"]],
    example_args: ["123"],
    remember_lesson: app_learn_js_lesson_function_digit_second_last,
    remember_parts: [
      "",
      "digit_second_last(n)",
      " returns the second-last digit of ",
      "n",
    ],
    explain: [
      ["In ", "last_two_sum(123)", " the input ", "n", " is ", "123"],
      ["", "last_digit(123)", " is ", "3"],
      ["", "digit_second_last(123)", " is ", "2"],
      ["So ", "3 + 2", " is ", "5"],
    ],
  });
  return lesson;
}
