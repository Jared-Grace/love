import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_clock_face } from "./app_learn_js_lesson_statement_name_clock_face.mjs";
export function app_learn_js_lesson_function_next_hour() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: next_hour(hour) returns hour % 12 + 1, the hour after this one on a clock face of 1 to 12, The next hour written as a function");
  ("2026-12-09, at the human's asking, in a batch of six in course order. The wrong program leaves out the + 1, hour % 12, and the other wrong output goes back an hour instead, hour - 1; both differ from the answer for every input. Not picked: hour + 1, which is right for every hour but 12, so on three inputs of four it would be the answer. The example above is 12, so after 12 comes 1 is seen.");
  ("The writing is a first draft by Claude 2026-12-09.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "The next hour",
    called: "next_hour",
    params: "hour",
    returned: "hour % 12 + 1",
    wrong_returns: ["hour % 12", "hour - 1"],
    inputs: [["4"], ["7"], ["9"], ["2"]],
    example_args: ["12"],
    remember_lesson: app_learn_js_lesson_statement_name_clock_face,
    remember_parts: [
      "",
      "hour % 12 + 1",
      " is the hour after ",
      "hour",
      " on a clock face",
    ],
    explain_before: [],
    explain: [
      ["", "12 % 12", " is ", "0"],
      ["", "0 + 1", " is ", "1"],
    ],
  });
  return lesson;
}
