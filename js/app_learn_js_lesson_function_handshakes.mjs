import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_handshakes } from "./app_learn_js_lesson_statement_name_handshakes.mjs";
export function app_learn_js_lesson_function_handshakes() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson: handshakes(people) returns people * (people - 1) / 2, the handshakes when each person shakes hands once with each other person, written again as a function");
  ("2026-12-05, at the human's asking: small functions that follow the course, easiest first. The wrong program drops the brackets; the other wrong output counts each handshake twice. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Count the handshakes",
    called: "handshakes",
    params: "people",
    returned: "people * (people - 1) / 2",
    wrong_returns: ["people * people - 1 / 2", "people * (people - 1)"],
    inputs: [["4"], ["5"], ["6"], ["3"]],
    example_args: ["10"],
    remember_lesson: app_learn_js_lesson_statement_name_handshakes,
    remember_parts: [
      "each person shakes hands with ",
      "people - 1",
      " others, and that counts each handshake twice",
    ],
    explain: [
      ["In ", "handshakes(10)", " the input ", "people", " is ", "10"],
      [
        "",
        "10 * (10 - 1) / 2",
        " is ",
        "10 * 9 / 2",
        ", which is ",
        "90 / 2",
        ", which is ",
        "45",
      ],
    ],
  });
  return lesson;
}
