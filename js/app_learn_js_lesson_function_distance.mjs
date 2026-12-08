import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_rows_apart } from "./app_learn_js_lesson_statement_name_rows_apart.mjs";
export function app_learn_js_lesson_function_distance() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: distance(a, b) returns Math.abs(b - a), how far apart two numbers are whichever is first, Rows apart written as a function");
  ("2026-12-08, at the human's asking: the first of three, distance then grid_steps then king_steps, so one small helper is seen used twice inside two other functions. Every input has a bigger than b, because a wrong expression must differ from the right one for every input: b - a, the call without Math.abs, then always gives a negative number. The other wrong answer is a + b. The example above is 5 and 2, so the -3 is seen turned into 3. Not picked: inputs going both ways, where b - a would match the answer on half of them.");
  ("The writing is a first draft by Claude 2026-12-08.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "How far apart?",
    called: "distance",
    params: "a, b",
    returned: "Math.abs(b - a)",
    wrong_returns: ["b - a", "a + b"],
    inputs: [
      ["9", "4"],
      ["10", "3"],
      ["8", "6"],
      ["12", "6"],
    ],
    example_args: ["5", "2"],
    remember_lesson: app_learn_js_lesson_statement_name_rows_apart,
    remember_parts: [
      "",
      "Math.abs(r2 - r1)",
      " is how many rows apart ",
      "r1",
      " and ",
      "r2",
      " are, whichever is first",
    ],
    explain_before: [],
    explain: [
      ["", "2 - 5", " is ", "-3"],
      ["", "Math.abs(-3)", " is ", "3"],
    ],
  });
  return lesson;
}
