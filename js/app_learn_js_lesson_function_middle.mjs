import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_middle } from "./app_learn_js_lesson_statement_name_middle.mjs";
export function app_learn_js_lesson_function_middle() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: middle(low, high) returns Math.floor((low + high) / 2), the middle of two written again as a function");
  ("2026-12-05, at the human's asking: small functions that follow the course, easiest first. Each pair adds to an odd number, so the rounding down shows. The wrong program drops the brackets, so only high is halved; the other wrong output is not rounded down. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Return the middle",
    called: "middle",
    params: "low, high",
    returned: "Math.floor((low + high) / 2)",
    wrong_returns: ["Math.floor(low + high / 2)", "(low + high) / 2"],
    inputs: [
      ["3", "8"],
      ["1", "6"],
      ["4", "9"],
      ["2", "7"],
    ],
    example_args: ["5", "10"],
    remember_lesson: app_learn_js_lesson_statement_name_middle,
    remember_parts: [
      "",
      "Math.floor(sum / 2)",
      " is the whole number in the middle, rounded down",
    ],
    explain: [
      [
        "In ",
        "middle(5, 10)",
        " the input ",
        "low",
        " is ",
        "5",
        " and ",
        "high",
        " is ",
        "10",
      ],
      [
        "",
        "Math.floor((5 + 10) / 2)",
        " is ",
        "Math.floor(15 / 2)",
        ", which is ",
        "Math.floor(7.5)",
        ", which is ",
        "7",
      ],
    ],
  });
  return lesson;
}
