import { arguments_assert } from "./arguments_assert.mjs";
import { cloudflare_site_page_url } from "./cloudflare_site_page_url.mjs";
import { app_learn_js_lessons_fns_shown_prod } from "./app_learn_js_lessons_fns_shown_prod.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_lesson_fn_id } from "./app_learn_js_lesson_fn_id.mjs";
import { app_learn_js_happy_pieces_run } from "./app_learn_js_happy_pieces_run.mjs";
import { app_learn_js_happy_url_pieces_walked_every } from "./app_learn_js_happy_url_pieces_walked_every.mjs";
export async function app_learn_js_tests_run_e2e_happy_prod_pieces(
  lesson_id,
  count,
) {
  "$plain lesson_id";
  "$plain count";
  "click through count lessons of the code course on the public site in a row, starting at the one with this id, as somebody who gets every question right, each lesson in a browser of its own";
  "2026-12-26: for walking again the few lessons a walk of the whole public site could not open, rather than the whole rest of the course. The public site shows only the released lessons, so the run counts those.";
  arguments_assert(arguments, 2);
  let count_number = Number(count);
  let url = cloudflare_site_page_url("code");
  let fns = app_learn_js_lessons_fns_shown_prod();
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
