import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_egg_boxes } from "./app_learn_js_lesson_statement_name_egg_boxes.mjs";
export function app_learn_js_lesson_function_boxes() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: boxes(eggs) returns Math.ceil(eggs / 12), how many boxes of 12 hold some eggs written again as a function");
  ("2026-12-05, at the human's asking: small functions that follow the course, easiest first. No count is a multiple of 12, so rounding up shows. The wrong program rounds down; the other wrong output is not rounded. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Round up a division",
    called: "boxes",
    params: "eggs",
    returned: "Math.ceil(eggs / 12)",
    wrong_returns: ["Math.floor(eggs / 12)", "eggs / 12"],
    inputs: [["18"], ["30"], ["42"], ["54"]],
    example_args: ["27"],
    remember_lesson: app_learn_js_lesson_statement_name_egg_boxes,
    remember_parts: [
      "",
      "Math.ceil(exact)",
      " rounds up, because a box that is not full is still a box",
    ],
    explain: [
      ["In ", "boxes(27)", " the division ", "27 / 12", " is ", "2.25"],
      [
        "",
        "Math.ceil(2.25)",
        " rounds up to ",
        "3",
        ", so ",
        "3",
        " boxes hold the eggs",
      ],
    ],
  });
  return lesson;
}
