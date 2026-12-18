import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_url_suffix_stage_hash } from "./app_shared_url_suffix_stage_hash.mjs";
import { app_learn_js } from "./app_learn_js.mjs";
import { server_url } from "./server_url.mjs";
import { text_combine } from "./text_combine.mjs";
import { app_learn_js_lessons_fns } from "./app_learn_js_lessons_fns.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_lesson_fn_id } from "./app_learn_js_lesson_fn_id.mjs";
import { app_learn_js_happy_pieces_run } from "./app_learn_js_happy_pieces_run.mjs";
import { app_learn_js_happy_url_pieces_walked_every } from "./app_learn_js_happy_url_pieces_walked_every.mjs";
export async function app_learn_js_tests_run_e2e_happy_dev_pieces(
  lesson_id,
  count,
) {
  "$plain lesson_id";
  "$plain count";
  "click through count lessons of the code course in a row, starting at the one with this id, as somebody who gets every question right - walking the working copy's own build on this machine, each lesson in a browser of its own";
  "For a change to how lessons are solved, tried on a few lessons in the middle of the course in minutes, before it is sent anywhere. The dev build shows every lesson, released or not, so the run counts all of them.";
  arguments_assert(arguments, 2);
  let count_number = Number(count);
  let hash = {};
  let path = await app_shared_url_suffix_stage_hash(app_learn_js, "dev", hash);
  let left = server_url();
  let url = text_combine(left, path);
  let fns = app_learn_js_lessons_fns();
  let lesson_ids = list_map(fns, app_learn_js_lesson_fn_id);
  let pieces = app_learn_js_happy_pieces_run(
    lesson_ids,
    lesson_id,
    count_number,
  );
  async function page_prepare(page) {}
  let walked = await app_learn_js_happy_url_pieces_walked_every(
    url,
    page_prepare,
    pieces,
  );
  return walked;
}
