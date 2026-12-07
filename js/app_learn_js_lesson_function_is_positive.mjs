import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_function_is_even } from "./app_learn_js_lesson_function_is_even.mjs";
export function app_learn_js_lesson_function_is_positive() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: is_positive(n) returns n > 0, a comparison written as a function so the code that calls it reads like English");
  ("2026-12-07, at the human's asking: code that reads more like English - is it positive? is it negative? otherwise - starts with naming each check. It returns true or false, so the only wrong output is the other one; the wrong program returns n <= 0, which gives the other one for every input. Each set holds 0, so the learner sees that 0 is not positive. Not picked: n >= 0 as the wrong program, which only differs at 0. The writing is a first draft by Claude 2026-12-07.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Is it positive?",
    called: "is_positive",
    params: "n",
    returned: "n > 0",
    wrong_returns: ["n <= 0"],
    inputs: [["4"], ["-2"], ["0"], ["7"]],
    example_args: ["3"],
    remember_lesson: app_learn_js_lesson_function_is_even,
    remember_parts: ["", "is_even(n)", " returns ", "n % 2 === 0"],
    explain_before: [["A number is positive when it is more than 0"]],
    explain: [
      ["", "3 > 0", " is ", "true"],
      ["", "0", " is not positive, since ", "0 > 0", " is ", "false"],
    ],
  });
  return lesson;
}
