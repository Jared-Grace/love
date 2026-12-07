import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line } from "./app_learn_js_lesson_function_calls_line.mjs";
import { app_learn_js_lesson_function_bigger } from "./app_learn_js_lesson_function_bigger.mjs";
export function app_learn_js_lesson_function_biggest_3() {
  arguments_assert(arguments, 0);
  ("a function calling a function twice: biggest_3(a, b, c) returns bigger(bigger(a, b), c), the bigger of the first two and then the bigger of that and the third");
  ("2026-12-05, at the human's asking: the fourth of the functions that call functions. The one wrong program forgets c, so every input puts the biggest last, or the mistake would write out the right answer. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_calls_line({
    title: "The biggest of three",
    declared_before: [
      "function bigger(a, b) {",
      "  if (a > b) {",
      "    return a;",
      "  } else {",
      "    return b;",
      "  }",
      "}",
    ],
    logged_before: [],
    called: "biggest_3",
    params: "a, b, c",
    returned: "bigger(bigger(a, b), c)",
    title_code: "bigger(bigger(a, b), c)",
    wrong_returns: ["bigger(a, b)"],
    inputs: [
      ["4", "2", "9"],
      ["3", "7", "8"],
      ["6", "1", "10"],
      ["5", "8", "12"],
    ],
    example_args: ["4", "9", "2"],
    remember_lesson: app_learn_js_lesson_function_bigger,
    remember_parts: [
      "",
      "bigger(a, b)",
      " returns the bigger of ",
      "a",
      " and ",
      "b",
    ],
    explain: [
      [
        "In ",
        "bigger(bigger(a, b), c)",
        " the call ",
        "bigger(a, b)",
        " is solved first",
      ],
      [
        "In ",
        "biggest_3(4, 9, 2)",
        " the inputs ",
        "a",
        ", ",
        "b",
        " and ",
        "c",
        " are ",
        "4",
        ", ",
        "9",
        " and ",
        "2",
      ],
      [
        "",
        "bigger(4, 9)",
        " is ",
        "9",
        ", so ",
        "bigger(bigger(4, 9), 2)",
        " is ",
        "bigger(9, 2)",
      ],
      ["", "bigger(9, 2)", " is ", "9"],
    ],
  });
  return lesson;
}
