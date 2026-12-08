import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_clock_next } from "./app_learn_js_lesson_statement_name_clock_next.mjs";
export function app_learn_js_lesson_function_later() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: later(hour, hours) returns (hour + hours) % 24, the hour after this one on a 24-hour clock written again as a function, for any number of hours");
  ("2026-12-05, at the human's asking: small functions that follow the course, easiest first. Every pair goes past midnight, so the remainder shows. The wrong program drops the brackets, so only hours is taken by 24; the other wrong output forgets hour. The writing is a first draft by Claude 2026-12-05.");
  ("2026-12-08: the inputs were hour and hours, one letter apart, so easy to misread; the hour it starts from is now start. Not picked: now, which reads as the present moment rather than an input; and hour kept with hours renamed, since hours is what the call says it adds.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Hours later",
    called: "later",
    params: "start, hours",
    returned: "(start + hours) % 24",
    wrong_returns: ["start + hours % 24", "hours % 24"],
    inputs: [
      ["22", "5"],
      ["20", "6"],
      ["23", "4"],
      ["21", "8"],
    ],
    example_args: ["22", "3"],
    remember_lesson: app_learn_js_lesson_statement_name_clock_next,
    remember_parts: [
      "after ",
      "23",
      " comes ",
      "0",
      ", because ",
      "24 % 24",
      " is ",
      "0",
    ],
    explain_before: [],
    explain: [
      ["", "(22 + 3) % 24", " is ", "25 % 24"],
      ["", "25 % 24", " is ", "1"],
      ["So ", "3", " hours after ", "22", " is ", "1", " in the morning"],
    ],
  });
  return lesson;
}
