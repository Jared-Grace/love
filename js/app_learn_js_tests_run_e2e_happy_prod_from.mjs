import { greater_than_equal } from "./greater_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { cloudflare_site_page_url } from "./cloudflare_site_page_url.mjs";
import { app_learn_js_happy_pieces_public } from "./app_learn_js_happy_pieces_public.mjs";
import { app_learn_js_happy_url_pieces_walked_every } from "./app_learn_js_happy_url_pieces_walked_every.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { assert_json } from "./assert_json.mjs";
export async function app_learn_js_tests_run_e2e_happy_prod_from(lesson_id) {
  "$plain lesson_id";
  "click through the code course on the public site as somebody who gets every question right, from the lesson with this id to the end of the course - for finishing a walk that stopped part way, without walking again the lessons it already finished";
  arguments_assert(arguments, 1);
  let url = cloudflare_site_page_url("code");
  let pieces = app_learn_js_happy_pieces_public();
  function piece_is(piece) {
    let piece_lesson_id = property_get(piece, "lesson_id");
    let same = equal(piece_lesson_id, lesson_id);
    return same;
  }
  let first = pieces.findIndex(piece_is);
  let b = greater_than_equal(first, 0);
  assert_json(b, {
    lesson_id,
    hint: "no lesson the public is shown has this id",
  });
  let pieces_left = pieces.slice(first);
  async function page_prepare(page) {}
  let walked = await app_learn_js_happy_url_pieces_walked_every(
    url,
    page_prepare,
    pieces_left,
  );
  return walked;
}
