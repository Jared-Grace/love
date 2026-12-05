import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line } from "./app_learn_js_lesson_function_calls_line.mjs";
import { app_learn_js_lesson_function_is_even } from "./app_learn_js_lesson_function_is_even.mjs";
export function app_learn_js_lesson_function_is_odd() {
  arguments_assert(arguments, 0);
  ("a function calling a function: is_odd(n) returns !is_even(n), odd being not even");
  ("2026-12-05, at the human's asking: the third of the functions that call functions. A true or false has only one wrong answer, so the one wrong program forgets the !. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_calls_line({
    title: "Odd is not even",
    declared_before: ["function is_even(n) {", "  return n % 2 === 0;", "}"],
    logged_before: [],
    called: "is_odd",
    params: "n",
    returned: "!is_even(n)",
    title_code: "!is_even(n)",
    wrong_returns: ["is_even(n)"],
    inputs: [["7"], ["4"], ["9"], ["6"]],
    example_args: ["5"],
    remember_lesson: app_learn_js_lesson_function_is_even,
    remember_parts: ["", "is_even(n)", " returns ", "n % 2 === 0"],
    explain: [
      ["A number is odd when it is not even"],
      ["In ", "is_odd(5)", " the input ", "n", " is ", "5"],
      [
        "",
        "is_even(5)",
        " is ",
        "false",
        ", so ",
        "!is_even(5)",
        " is ",
        "true",
      ],
    ],
  });
  return lesson;
}
