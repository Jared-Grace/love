import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_lessons_fns_shown } from "./app_learn_js_lessons_fns_shown.mjs";
import { list_size } from "./list_size.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { app_learn_js_progress_all_complete_mark } from "./app_learn_js_progress_all_complete_mark.mjs";
import { app_learn_js_lesson_ids_short } from "./app_learn_js_lesson_ids_short.mjs";
import { property_get } from "./property_get.mjs";
import { list_map } from "./list_map.mjs";
import { list_take } from "./list_take.mjs";
import { app_learn_js_progress_ids_complete_mark } from "./app_learn_js_progress_ids_complete_mark.mjs";
export function app_learn_js_progress_first_complete_mark(context, count) {
  arguments_assert(arguments, 2);
  ("Writes the first count shown lessons down as finished on this reader's own disk, and every review standing among them, so the lessons after them stay as they were");
  ("2026-12-13, at the human's asking: marking every lesson complete in settings may stop at a lesson the learner names. Where count reaches the last lesson it marks everything, exactly as it did before there was a number to give");
  let fns = app_learn_js_lessons_fns_shown();
  let total = list_size(fns);
  let all = greater_than_equal(count, total);
  if (all) {
    app_learn_js_progress_all_complete_mark(context);
    return;
  }
  let ids_short = app_learn_js_lesson_ids_short();
  function id_of(fn) {
    let id = property_get(ids_short, fn.name);
    return id;
  }
  let ids = list_map(fns, id_of);
  let first = list_take(ids, count);
  app_learn_js_progress_ids_complete_mark(context, first);
}
