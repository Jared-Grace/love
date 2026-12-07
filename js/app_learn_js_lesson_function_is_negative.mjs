import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_function_is_positive } from "./app_learn_js_lesson_function_is_positive.mjs";
export function app_learn_js_lesson_function_is_negative() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: is_negative(n) returns n < 0, the same shape as is_positive again, for practice");
  ("2026-12-07, at the human's asking: the second named check, before sign is written again with both. The wrong program returns n >= 0, which gives the other output for every input. Each set holds 0, so the learner sees that 0 is not negative either. Not picked: n <= 0 as the wrong program, which only differs at 0. The writing is a first draft by Claude 2026-12-07.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Is it negative?",
    called: "is_negative",
    params: "n",
    returned: "n < 0",
    wrong_returns: ["n >= 0"],
    inputs: [["-5"], ["6"], ["0"], ["-1"]],
    example_args: ["-3"],
    remember_lesson: app_learn_js_lesson_function_is_positive,
    remember_parts: ["", "is_positive(n)", " returns ", "n > 0"],
    explain_before: [["A number is negative when it is less than 0"]],
    explain: [
      ["", "-3 < 0", " is ", "true"],
      ["", "0", " is not negative, since ", "0 < 0", " is ", "false"],
    ],
  });
  return lesson;
}
