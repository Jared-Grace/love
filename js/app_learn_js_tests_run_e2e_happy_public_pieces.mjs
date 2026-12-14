import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_name_prefix_without } from "./app_shared_name_prefix_without.mjs";
import { fn_name } from "./fn_name.mjs";
import { qa_app_stage_public_url } from "./qa_app_stage_public_url.mjs";
import { app_learn_js_lessons_fns_shown_prod } from "./app_learn_js_lessons_fns_shown_prod.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_lesson_fn_id } from "./app_learn_js_lesson_fn_id.mjs";
import { app_learn_js_happy_pieces_run } from "./app_learn_js_happy_pieces_run.mjs";
import { app_learn_js_happy_url_pieces_walked } from "./app_learn_js_happy_url_pieces_walked.mjs";
import { page_route_root_from_latest } from "./page_route_root_from_latest.mjs";
import { property_get } from "./property_get.mjs";
export async function app_learn_js_tests_run_e2e_happy_public_pieces(
  lesson_id,
  count,
) {
  "$plain lesson_id";
  "$plain count";
  "click through count lessons of the code course in a row, starting at the one with this id, as somebody who gets every question right - walking the latest build at the address the public opens it at, each lesson in a browser of its own, the same way the walk before a send now walks the whole course";
  "For trying the walk shared out between browsers in minutes, on the very build and address the send walks, before it is trusted with the whole course for hours. Only the released lessons are on the public site, so the run counts released lessons.";
  arguments_assert(arguments, 2);
  let count_number = Number(count);
  let app_name = app_shared_name_prefix_without(fn_name("app_learn_js"));
  let url = qa_app_stage_public_url(app_name);
  let fns = app_learn_js_lessons_fns_shown_prod();
  let lesson_ids = list_map(fns, app_learn_js_lesson_fn_id);
  let pieces = app_learn_js_happy_pieces_run(
    lesson_ids,
    lesson_id,
    count_number,
  );
  let walked = await app_learn_js_happy_url_pieces_walked(
    url,
    page_route_root_from_latest,
    pieces,
  );
  let steps = property_get(walked, "steps");
  let result = {
    lesson_id,
    count: count_number,
    steps,
  };
  return result;
}
