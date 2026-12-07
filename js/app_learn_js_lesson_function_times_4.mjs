import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line } from "./app_learn_js_lesson_function_calls_line.mjs";
import { app_learn_js_lesson_function_return } from "./app_learn_js_lesson_function_return.mjs";
export function app_learn_js_lesson_function_times_4() {
  arguments_assert(arguments, 0);
  ("a function calling a function twice: times_4(n) returns double(double(n)), the inner call solved first and its answer handed to the outer one");
  ("2026-12-05, at the human's asking: the second of the functions that call functions. The wrong program doubles only once; the other wrong output multiplies two doubles together. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_calls_line({
    title: "Call a function on what it returns",
    declared_before: ["function double(n) {", "  return n * 2;", "}"],
    logged_before: [],
    called: "times_4",
    params: "n",
    returned: "double(double(n))",
    title_code: "double(double(n))",
    wrong_returns: ["double(n)", "double(n) * double(n)"],
    inputs: [["3"], ["5"], ["7"], ["9"]],
    example_args: ["4"],
    remember_lesson: app_learn_js_lesson_function_return,
    remember_parts: ["", "double(n)", " returns ", "n * 2"],
    explain: [
      [
        "In ",
        "double(double(n))",
        " the call ",
        "double(n)",
        " is solved first",
      ],
      ["In ", "times_4(4)", " the input ", "n", " is ", "4"],
      [
        "",
        "double(4)",
        " is ",
        "8",
        ", so ",
        "double(double(4))",
        " is ",
        "double(8)",
      ],
      ["", "double(8)", " is ", "16"],
    ],
  });
  return lesson;
}
