import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_expression_string_concat } from "./app_learn_js_lesson_expression_string_concat.mjs";
export function app_learn_js_lesson_function_greet() {
  arguments_assert(arguments, 0);
  ('a one-line function lesson on text: greet(name) returns "Hello " + name, joining two strings written again as a function');
  ("2026-12-06, at the human's asking: function lessons that follow the rest of the course, gradually, text first, in the order the course teaches it - joining, then a letter by its index, then the last letter, then capitals. The wrong program leaves out the space; the other wrong output puts name inside the quotes, so the word name is written out. The writing is a first draft by Claude 2026-12-06.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Return a greeting",
    called: "greet",
    params: "name",
    returned: '"Hello " + name',
    wrong_returns: ['"Hello" + name', '"Hello name"'],
    inputs: [['"Ruth"'], ['"Paul"'], ['"Mary"'], ['"John"']],
    example_args: ['"Anna"'],
    remember_lesson: app_learn_js_lesson_expression_string_concat,
    remember_parts: ["", "+", " joins two strings into one"],
    explain: [
      ["In ", 'greet("Anna")', " the input ", "name", " is ", '"Anna"'],
      ["", '"Hello " + "Anna"', " is ", '"Hello Anna"'],
      [
        "The space is inside the quotes after Hello, so it stays between the two words",
      ],
    ],
  });
  return lesson;
}
