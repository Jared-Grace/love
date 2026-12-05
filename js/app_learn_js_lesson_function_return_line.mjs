import { arguments_assert } from "./arguments_assert.mjs";
import { object_copy_assign } from "./object_copy_assign.mjs";
import { property_get } from "./property_get.mjs";
import { app_learn_js_lesson_function_calls_line } from "./app_learn_js_lesson_function_calls_line.mjs";
export function app_learn_js_lesson_function_return_line(spec) {
  arguments_assert(arguments, 1);
  ("a one-line function lesson made from its parts: a function that returns one expression, called once inside console.log with one set of inputs, quizzed on what it writes out");
  ("2026-12-05, at the human's asking: the small functions that write past lessons again in course order share everything but their words, so the words are handed in and the lesson is built here once");
  ("The same lesson as one whose function calls functions taught before, with nothing taught before declared above it and nothing logged before its call");
  let spec_alone = object_copy_assign(spec, {
    declared_before: [],
    logged_before: [],
    title_code: property_get(spec, "returned"),
  });
  let lesson = app_learn_js_lesson_function_calls_line(spec_alone);
  return lesson;
}
