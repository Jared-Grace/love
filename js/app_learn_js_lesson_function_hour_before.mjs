import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_clock_back } from "./app_learn_js_lesson_statement_name_clock_back.mjs";
export function app_learn_js_lesson_function_hour_before() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: hour_before(hour) returns (hour + 23) % 24, the hour before this one on a 24-hour clock, The hour before written as a function");
  ("2026-12-09, at the human's asking, in a batch of six in course order. The wrong program goes forward an hour instead, (hour + 1) % 24, and the other wrong output leaves out the % 24, hour + 23; both differ from the answer for every input. Not picked: hour - 1, which is right for every hour but 0. The example above is 0, so the hour before 0 is seen to be 23.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "The hour before",
    called: "hour_before",
    params: "hour",
    returned: "(hour + 23) % 24",
    wrong_returns: ["(hour + 1) % 24", "hour + 23"],
    inputs: [["10"], ["5"], ["15"], ["23"]],
    example_args: ["0"],
    remember_lesson: app_learn_js_lesson_statement_name_clock_back,
    remember_parts: [
      "",
      "(hour + 23) % 24",
      " is the hour before ",
      "hour",
      " on a 24-hour clock",
    ],
    explain_before: [],
    explain: [
      ["", "0 + 23", " is ", "23"],
      ["", "23 % 24", " is ", "23"],
    ],
  });
  return lesson;
}
