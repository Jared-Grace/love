import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line } from "./app_learn_js_lesson_function_calls_line.mjs";
import { app_learn_js_lesson_function_return } from "./app_learn_js_lesson_function_return.mjs";
export function app_learn_js_lesson_function_double_plus_1() {
  arguments_assert(arguments, 0);
  ("a function calling a function: double_plus_1(n) returns double(n) + 1, using double from an earlier lesson");
  ("2026-12-05, at the human's asking: the first of the functions that call functions. Inside double_plus_one the call to double is pressed once for its value. 2026-12-07, at the human's asking: the program no longer calls double alone first - double was taught already, so it is hidden behind its button like every function taught before. Not picked: keeping that first call to show a call stepped into beside one pressed for its value. The wrong program doubles after adding; the other wrong output forgets to double. The writing is a first draft by Claude 2026-12-05. The function the learner reads was named double_plus_one, then double_plus_1 at the human's asking, for brevity.");
  let lesson = app_learn_js_lesson_function_calls_line({
    title: "Call a function inside a function",
    declared_before: ["function double(n) {", "  return n * 2;", "}"],
    logged_before: [],
    called: "double_plus_1",
    params: "n",
    returned: "double(n) + 1",
    title_code: "double(n) + 1",
    wrong_returns: ["double(n + 1)", "n + 1"],
    inputs: [["3"], ["5"], ["7"], ["9"]],
    example_args: ["6"],
    remember_lesson: app_learn_js_lesson_function_return,
    remember_parts: ["", "double(n)", " returns ", "n * 2"],
    explain: [
      ["A function can call a function written above it"],
      ["In ", "double_plus_1(6)", " the input ", "n", " is ", "6"],
      ["", "double(6)", " is ", "12", ", so ", "double(6) + 1", " is ", "13"],
    ],
  });
  return lesson;
}
