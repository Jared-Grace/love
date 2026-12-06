import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_string_letter } from "./app_learn_js_lesson_string_letter.mjs";
export function app_learn_js_lesson_function_first_letter() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson on text: first_letter(word) returns word[0], a string's first letter written again as a function");
  ("2026-12-06, at the human's asking: the second of the text functions. The wrong program counts from 1 and so gives the second letter; the other wrong output is the whole word. Every word's second letter differs from its first. The writing is a first draft by Claude 2026-12-06.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Return the first letter",
    called: "first_letter",
    params: "word",
    returned: "word[0]",
    wrong_returns: ["word[1]", "word"],
    inputs: [['"love"'], ['"joy"'], ['"peace"'], ['"hope"']],
    example_args: ['"grace"'],
    remember_lesson: app_learn_js_lesson_string_letter,
    remember_parts: ["", "a[0]", " is the first letter of the string ", "a"],
    explain: [
      [
        "In ",
        'first_letter("grace")',
        " the input ",
        "word",
        " is ",
        '"grace"',
      ],
      ["Counting starts at ", "0", ", so ", "word[0]", " is ", '"g"'],
    ],
  });
  return lesson;
}
