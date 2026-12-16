import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lessons_fns_shown_prod } from "./app_learn_js_lessons_fns_shown_prod.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_lesson_fn_id } from "./app_learn_js_lesson_fn_id.mjs";
import { app_learn_js_happy_pieces_course } from "./app_learn_js_happy_pieces_course.mjs";
export function app_learn_js_happy_pieces_public() {
  arguments_assert(arguments, 0);
  ("the lessons the public is shown, cut into pieces of one lesson each, to be walked side by side as somebody who gets every question right");
  let fns = app_learn_js_lessons_fns_shown_prod();
  let lesson_ids = list_map(fns, app_learn_js_lesson_fn_id);
  let pieces = app_learn_js_happy_pieces_course(lesson_ids);
  return pieces;
}
