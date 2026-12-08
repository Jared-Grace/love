import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_calls_line_remembers } from "./app_learn_js_lesson_function_calls_line_remembers.mjs";
import { app_learn_js_lesson_statement_name_clamp } from "./app_learn_js_lesson_statement_name_clamp.mjs";
import { app_learn_js_lesson_function_smaller } from "./app_learn_js_lesson_function_smaller.mjs";
export function app_learn_js_lesson_function_clamp() {
  arguments_assert(arguments, 0);
  ("a function calling two functions taught before: clamp(n, low, high) returns smaller(bigger(n, low), high), the number kept from low to high");
  ("2026-12-07, at the human's asking: after is_between. bigger lifts n up to low, then smaller brings it down to high. The wrong program uses smaller twice, giving the smallest of the three; the other wrong output uses bigger twice, giving the biggest. No input is on an edge, so both differ from the right answer, and from each other, for every input. The writing is a first draft by Claude 2026-12-07.");
  ("2026-12-08, at the human's asking: it remembers the lesson it rewrites, the heater's setting, as well as smaller, the helper it calls.");
  let lesson = app_learn_js_lesson_function_calls_line_remembers({
    title: "Keep a number in a range",
    declared_before: [
      "function bigger(a, b) {",
      "  if (a > b) {",
      "    return a;",
      "  } else {",
      "    return b;",
      "  }",
      "}",
      "function smaller(a, b) {",
      "  if (a < b) {",
      "    return a;",
      "  } else {",
      "    return b;",
      "  }",
      "}",
    ],
    logged_before: [],
    called: "clamp",
    params: "n, low, high",
    returned: "smaller(bigger(n, low), high)",
    title_code: "smaller(bigger(n, low), high)",
    wrong_returns: [
      "smaller(smaller(n, low), high)",
      "bigger(bigger(n, low), high)",
    ],
    inputs: [
      ["15", "1", "10"],
      ["5", "1", "10"],
      ["2", "5", "20"],
      ["8", "5", "20"],
    ],
    example_args: ["12", "3", "9"],
    remembers: [
      {
        lesson: app_learn_js_lesson_statement_name_clamp,
        parts: [
          "a heater's setting ",
          "t",
          " was kept from ",
          "10",
          " to ",
          "30",
          " with ",
          "Math.max",
          " and then ",
          "Math.min",
        ],
      },
      {
        lesson: app_learn_js_lesson_function_smaller,
        parts: [
          "",
          "smaller(a, b)",
          " returns the smaller of ",
          "a",
          " and ",
          "b",
        ],
      },
    ],
    explain_before: [
      [
        "In ",
        "smaller(bigger(n, low), high)",
        " the call ",
        "bigger(n, low)",
        " is solved first",
      ],
    ],
    explain: [
      [
        "",
        "bigger(12, 3)",
        " is ",
        "12",
        ", so ",
        "smaller(bigger(12, 3), 9)",
        " is ",
        "smaller(12, 9)",
      ],
      ["", "smaller(12, 9)", " is ", "9"],
    ],
  });
  return lesson;
}
