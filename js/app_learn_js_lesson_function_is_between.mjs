import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_expression_comparison_and } from "./app_learn_js_lesson_expression_comparison_and.mjs";
export function app_learn_js_lesson_function_is_between() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: is_between(n, low, high) returns low <= n && n <= high, two comparisons joined by && written as a function");
  ("2026-12-07, at the human's asking: the next function lesson, after the functions that call functions. It returns true or false, so the only wrong output is the other one; the wrong program tests the outside, n < low || high < n, which gives the other one for every input. Each set has numbers inside, outside and on an edge, so the learner sees that the edges count. Not picked: n < low && ... with < in place of <=, which only differs on an edge. The name ",
    fn_name("app_learn_js_lesson_function_between"),
    " was taken by the lesson on where a body runs. The writing is a first draft by Claude 2026-12-07.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Is it between?",
    called: "is_between",
    params: "n, low, high",
    returned: "low <= n && n <= high",
    wrong_returns: ["n < low || high < n"],
    inputs: [
      ["5", "1", "10"],
      ["15", "1", "10"],
      ["20", "20", "30"],
      ["35", "20", "30"],
    ],
    example_args: ["7", "3", "9"],
    remember_lesson: app_learn_js_lesson_expression_comparison_and,
    remember_parts: [
      "",
      "a && b",
      " is ",
      "true",
      " only when both sides are ",
      "true",
    ],
    explain_before: [],
    explain: [
      ["", "3 <= 7", " is ", "true"],
      ["", "7 <= 9", " is ", "true"],
      ["So ", "true && true", " is ", "true"],
    ],
  });
  return lesson;
}
