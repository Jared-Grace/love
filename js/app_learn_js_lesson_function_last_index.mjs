import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_last_seat } from "./app_learn_js_lesson_statement_name_last_seat.mjs";
export function app_learn_js_lesson_function_last_index() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: last_index(seats) returns seats - 1, the number of the last seat in a row numbered from 0, The last seat written as a function");
  ("2026-12-08, at the human's asking: a step toward the array functions before sorting, since seats - 1 is the a.length - 1 of an array. The wrong program returns seats, the seat past the end; the other wrong output is seats + 1. Both differ from the answer, and from each other, for every input.");
  ("The writing is a first draft by Claude 2026-12-08.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "The last seat",
    called: "last_index",
    params: "seats",
    returned: "seats - 1",
    wrong_returns: ["seats", "seats + 1"],
    inputs: [["5"], ["8"], ["12"], ["3"]],
    example_args: ["10"],
    remember_lesson: app_learn_js_lesson_statement_name_last_seat,
    remember_parts: ["seats numbered from ", "0", " end at ", "seats - 1"],
    explain_before: [],
    explain: [
      ["Seats ", "0", " to ", "9", " are ", "10", " seats"],
      ["So ", "10 - 1", " is ", "9"],
    ],
  });
  return lesson;
}
