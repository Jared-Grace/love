import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lesson_function_return_line } from "./app_learn_js_lesson_function_return_line.mjs";
import { app_learn_js_lesson_statement_name_join } from "./app_learn_js_lesson_statement_name_join.mjs";
export function app_learn_js_lesson_function_greet() {
  arguments_assert(arguments, 0);
  ('a one-line function lesson: greet(name) returns "Hi " + name, joining text from the joining lesson written again as a function; the first function to return text');
  ("2026-12-05, at the human's asking: small functions that follow the course, easiest first. The wrong program drops the space; the other wrong output joins the word name rather than its value. The writing is a first draft by Claude 2026-12-05.");
  let lesson = app_learn_js_lesson_function_return_line({
    title: "Return joined text",
    called: "greet",
    params: "name",
    returned: '"Hi " + name',
    wrong_returns: ['"Hi" + name', '"Hi " + "name"'],
    inputs: [['"Ruth"'], ['"Paul"'], ['"Mary"'], ['"John"']],
    example_args: ['"Lydia"'],
    remember_lesson: app_learn_js_lesson_statement_name_join,
    remember_parts: [
      "",
      '"Hi " + "Ruth"',
      " joins two strings into ",
      '"Hi Ruth"',
    ],
    explain: [
      ["A function can return text joined to its input: ", '"Hi " + name'],
      ["In ", 'greet("Lydia")', " the input ", "name", " is ", '"Lydia"'],
      ["", '"Hi " + "Lydia"', " is ", '"Hi Lydia"'],
    ],
  });
  return lesson;
}
