import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { object_copy_assign } from "./object_copy_assign.mjs";
import { app_learn_js_lesson_function_calls_line_remembers } from "./app_learn_js_lesson_function_calls_line_remembers.mjs";
export function app_learn_js_lesson_function_calls_line(spec) {
  arguments_assert(arguments, 1);
  ("a one-line function lesson made from its parts, whose function may call functions taught before, remembering one earlier lesson: remember_lesson and remember_parts");
  ("2026-12-08: the lesson is built by the builder that takes a list of earlier lessons, handed a list of one, so a lesson remembering one earlier lesson is written exactly as before. Not picked: every caller rewritten to pass the list, which would touch twenty-five lessons to change nothing they show.");
  let remember = {
    lesson: property_get(spec, "remember_lesson"),
    parts: property_get(spec, "remember_parts"),
  };
  let spec_list = object_copy_assign(spec, {
    remembers: [remember],
  });
  let lesson = app_learn_js_lesson_function_calls_line_remembers(spec_list);
  return lesson;
}
