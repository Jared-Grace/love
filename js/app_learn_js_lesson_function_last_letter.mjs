import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_array_last } from "./app_learn_js_lesson_array_last.mjs";
export function app_learn_js_lesson_function_last_letter() {
  arguments_assert(arguments, 0);
  ("a one-line function lesson on text: last_letter(word) returns word[word.length - 1], a string's last letter written again as a function");
  ("2026-12-06, at the human's asking: the third of the text functions. The wrong program subtracts 2 and so gives the letter before the last; the other wrong output is undefined, from word[word.length], one past the last letter. Every word's last two letters differ. The wrong program is the one that subtracts 2 because it can be stepped through, and word[word.length] cannot be. The writing is a first draft by Claude 2026-12-06.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Return the last letter",
    called: "last_letter",
    params: "word",
    returned: "word[word.length - 1]",
    wrong_returns: ["word[word.length - 2]", "word[word.length]"],
    inputs: [['"love"'], ['"joy"'], ['"peace"'], ['"hope"']],
    example_args: ['"grace"'],
    remember_lesson: app_learn_js_lesson_array_last,
    remember_parts: [
      "",
      "a[a.length - 1]",
      " is the last item of the array ",
      "a",
    ],
    explain: [
      ["A string is read the same way an array is"],
      ["In ", 'last_letter("grace")', " the input ", "word", " is ", '"grace"'],
      ["", "word.length", " is ", "5", ", so ", "word.length - 1", " is ", "4"],
      ["", "word[4]", " is ", '"e"'],
    ],
  });
  return lesson;
}
