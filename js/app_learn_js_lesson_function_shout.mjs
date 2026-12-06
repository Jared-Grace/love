import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_string_upper } from "./app_learn_js_lesson_string_upper.mjs";
export function app_learn_js_lesson_function_shout() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson on text: shout(word) returns word.toUpperCase(), every letter a capital written again as a function");
  ("2026-12-06, at the human's asking: the fourth of the text functions. Every word is written in small letters, so the wrong program, toLowerCase, writes out the word unchanged; the other wrong output is only the first letter a capital, from word[0].toUpperCase(). The writing is a first draft by Claude 2026-12-06.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Return it in capitals",
    called: "shout",
    params: "word",
    returned: "word.toUpperCase()",
    wrong_returns: ["word.toLowerCase()", "word[0].toUpperCase()"],
    inputs: [['"amen"'], ['"joy"'], ['"peace"'], ['"hope"']],
    example_args: ['"praise"'],
    remember_lesson: app_learn_js_lesson_string_upper,
    remember_parts: [
      "",
      "s.toUpperCase()",
      " gives back ",
      "s",
      " with every letter a capital",
    ],
    explain: [
      ["In ", 'shout("praise")', " the input ", "word", " is ", '"praise"'],
      ["", '"praise".toUpperCase()', " is ", '"PRAISE"'],
    ],
  });
  return lesson;
}
