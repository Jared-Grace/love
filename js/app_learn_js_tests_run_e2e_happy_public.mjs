import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_name_prefix_without } from "./app_shared_name_prefix_without.mjs";
import { fn_name } from "./fn_name.mjs";
import { qa_app_stage_public_url } from "./qa_app_stage_public_url.mjs";
import { app_learn_js_lessons_fns_shown_prod } from "./app_learn_js_lessons_fns_shown_prod.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_lesson_fn_id } from "./app_learn_js_lesson_fn_id.mjs";
import { app_learn_js_happy_pieces_course } from "./app_learn_js_happy_pieces_course.mjs";
import { app_learn_js_happy_url_pieces_walked } from "./app_learn_js_happy_url_pieces_walked.mjs";
import { page_route_root_from_latest } from "./page_route_root_from_latest.mjs";
export async function app_learn_js_tests_run_e2e_happy_public() {
  "click all the way through the code course as somebody who gets every question right, walking the latest build at the address the public opens it at, before it is put there";
  "2026-11-06: the course was walked under latest for six hours, passed, went out, and threw for every learner, because the public address is handed a shorter list of lessons and nothing had ever walked that list. The walk before a send is there to protect what the public gets, so it walks what the public gets. Lessons held back from the public are not walked here; once one is released it is in this list and is walked from then on.";
  arguments_assert(arguments, 0);
  let app_name = app_shared_name_prefix_without(fn_name("app_learn_js"));
  let url = qa_app_stage_public_url(app_name);
  ("2026-12-14: walked a lesson at a time in several browsers at once rather than in one from start to end. In one browser the public course took its whole allowance of presses in nineteen hours and stopped at lesson 438 of 674, still moving forward. The first lesson is still walked from an empty browser, so the first-time path is still the one walked first.");
  let fns = app_learn_js_lessons_fns_shown_prod();
  let lesson_ids = list_map(fns, app_learn_js_lesson_fn_id);
  let pieces = app_learn_js_happy_pieces_course(lesson_ids);
  let walked = await app_learn_js_happy_url_pieces_walked(
    url,
    page_route_root_from_latest,
    pieces,
  );
  return walked;
}
