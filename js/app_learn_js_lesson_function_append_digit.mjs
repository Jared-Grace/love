import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_digit_append } from "./app_learn_js_lesson_statement_name_digit_append.mjs";
export function app_learn_js_lesson_function_append_digit() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: append_digit(number, digit) returns number * 10 + digit, a digit put on the end of a number, The digit put back written as a function");
  ("2026-12-09, at the human's asking: the next lesson in course order after chair, and it holds two operations, so it passes the rule that a function version needs more than one.");
  ("The wrong program leaves out the * 10, number + digit, and the other wrong output swaps the two, digit * 10 + number. No input has number equal to digit, which would make the swap give the right answer. The inputs are four of the lesson's own five pairs; the example above is the lesson's own 12 and 3, so 123 is seen again.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Put a digit on the end",
    called: "append_digit",
    params: "number, digit",
    returned: "number * 10 + digit",
    wrong_returns: ["number + digit", "digit * 10 + number"],
    inputs: [
      ["4", "7"],
      ["9", "3"],
      ["25", "8"],
      ["73", "4"],
    ],
    example_args: ["12", "3"],
    remember_lesson: app_learn_js_lesson_statement_name_digit_append,
    remember_parts: [
      "",
      "number * 10 + digit",
      " puts ",
      "digit",
      " on the end of ",
      "number",
    ],
    explain_before: [],
    explain: [
      ["", "12 * 10", " is ", "120"],
      ["", "120 + 3", " is ", "123"],
    ],
  });
  return lesson;
}
