import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line } from "./app_learn_js_lesson_function_calls_line.mjs";
import { app_learn_js_lesson_function_smaller } from "./app_learn_js_lesson_function_smaller.mjs";
export function app_learn_js_lesson_function_smallest_3() {
  arguments_assert(arguments, 0);
  ("a function calling a function twice: smallest_3(a, b, c) returns smaller(smaller(a, b), c), the smaller of the first two and then the smaller of that and the third, as biggest_3 is written with bigger");
  ("2026-12-07, at the human's asking: the function version of the smallest of three, straight after biggest_3, which it mirrors. The one wrong program forgets c, so every input puts the smallest last, or the mistake would write out the right answer. The writing is a first draft by Claude 2026-12-07.");
  let lesson = app_learn_js_lesson_function_calls_line({
    title: "The smallest of three",
    declared_before: [
      "function smaller(a, b) {",
      "  if (a < b) {",
      "    return a;",
      "  } else {",
      "    return b;",
      "  }",
      "}",
    ],
    logged_before: [],
    called: "smallest_3",
    params: "a, b, c",
    returned: "smaller(smaller(a, b), c)",
    title_code: "smaller(smaller(a, b), c)",
    wrong_returns: ["smaller(a, b)"],
    inputs: [
      ["4", "8", "2"],
      ["9", "7", "3"],
      ["6", "10", "1"],
      ["12", "8", "5"],
    ],
    example_args: ["4", "2", "9"],
    remember_lesson: app_learn_js_lesson_function_smaller,
    remember_parts: [
      "",
      "smaller(a, b)",
      " returns the smaller of ",
      "a",
      " and ",
      "b",
    ],
    explain: [
      [
        "In ",
        "smaller(smaller(a, b), c)",
        " the call ",
        "smaller(a, b)",
        " is solved first",
      ],
      [
        "In ",
        "smallest_3(4, 2, 9)",
        " the inputs ",
        "a",
        ", ",
        "b",
        " and ",
        "c",
        " are ",
        "4",
        ", ",
        "2",
        " and ",
        "9",
      ],
      [
        "",
        "smaller(4, 2)",
        " is ",
        "2",
        ", so ",
        "smaller(smaller(4, 2), 9)",
        " is ",
        "smaller(2, 9)",
      ],
      ["", "smaller(2, 9)", " is ", "2"],
    ],
  });
  return lesson;
}
