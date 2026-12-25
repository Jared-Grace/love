import { app_learn_js_lessons_fns_shown_stage } from "./app_learn_js_lessons_fns_shown_stage.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_lesson_fn_id } from "./app_learn_js_lesson_fn_id.mjs";
import { app_learn_js_happy_pieces_course } from "./app_learn_js_happy_pieces_course.mjs";
import { app_learn_js_happy_url_pieces_walked } from "./app_learn_js_happy_url_pieces_walked.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_url_stage_local } from "./app_shared_url_stage_local.mjs";
import { app_learn_js } from "./app_learn_js.mjs";
export async function app_learn_js_tests_run_e2e_happy(stage_name) {
  "$plain stage_name";
  "click all the way through the code course as somebody who gets every question right, walking one named stage of the build on this machine";
  "The stage is asked for rather than fixed here. Somebody who has just edited a lesson wants the folder they are working in walked, and that is what it was pointed at until 2026-09-03; whoever is about to send the app to people wants the folder that is going to be sent walked instead, and until the stage arrived here there was no way to say so. Those two hold the same pages right up until something goes wrong between building one and building the other, which is exactly the case a walk is run to catch.";
  "Walking what is already deployed would be a different thing again - a check on a copy made days ago rather than on either of the ones in hand.";
  "Its twin in the gates walks the same course at a frozen copy of one commit instead, and the two differ in nothing but the address. This one answers about a folder, that one answers about a commit, and neither can stand in for the other.";
  arguments_assert(arguments, 1);
  let url = await app_shared_url_stage_local(app_learn_js, stage_name);
  ("2026-12-25, at the human's asking: walked a lesson at a time in several browsers at once, as the walk of the public site already is, rather than in one browser from start to end. This is the walk run before every send, and in one browser the course once took its whole allowance of presses in nineteen hours and stopped at lesson 438.");
  let fns = app_learn_js_lessons_fns_shown_stage(stage_name);
  let lesson_ids = list_map(fns, app_learn_js_lesson_fn_id);
  let pieces = app_learn_js_happy_pieces_course(lesson_ids);
  async function page_prepare(page) {}
  let walked = await app_learn_js_happy_url_pieces_walked(
    url,
    page_prepare,
    pieces,
  );
  return walked;
}
