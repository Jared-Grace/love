import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { cloudflare_site_page_url } from "./cloudflare_site_page_url.mjs";
import { folder_gitignore_join } from "./folder_gitignore_join.mjs";
import { path_join } from "./path_join.mjs";
import { folder_public } from "./folder_public.mjs";
import { file_hash } from "./file_hash.mjs";
import { file_exists } from "./file_exists.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { app_learn_js_happy_pieces_public } from "./app_learn_js_happy_pieces_public.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_size } from "./list_size.mjs";
import { list_add } from "./list_add.mjs";
import { file_overwrite_json } from "./file_overwrite_json.mjs";
import { app_learn_js_happy_url_pieces_walked_every_after } from "./app_learn_js_happy_url_pieces_walked_every_after.mjs";
export async function app_learn_js_tests_run_e2e_happy_prod_resume() {
  arguments_assert(arguments, 0);
  ("Clicks through the code course on the public site as somebody who gets every question right, skipping every lesson already walked to its end since the course was last sent - so a walk that stopped part way carries on from where it was, without being told where.");
  ("2026-12-25, after the third time in a week a stopped walk was picked up by naming a lesson: that way takes an argument, and an argument reaching the lessons' own code can never be approved for good, so every resume asked the human. This one takes nothing, and finds its place from a record it keeps itself.");
  ("★ THE RECORD IS KEPT LESSON BY LESSON, AS EACH ONE FINISHES, BECAUSE A STOPPED WALK NEVER REACHES ITS END. The lessons run side by side and finish in no fixed order, so the only moment that knows a lesson is done is the moment it is.");
  ("★ THE RECORD BELONGS TO ONE SENDING OF THE COURSE, AND A NEW SENDING STARTS IT AGAIN. It is stamped with the contents of the course's bundle in the folder people are sent; a lesson walked on the old course says nothing about the new one, which is usually a fix to exactly the lesson that failed. Run first after a sending, this is the whole walk of ",
    fn_name("app_learn_js_tests_run_e2e_happy_prod"),
    ".");
  ("Only a lesson that walked to its end is recorded, so a lesson that failed is walked again next time.");
  let url = cloudflare_site_page_url("code");
  let name = text_combine_multiple([
    fn_name("app_learn_js_tests_run_e2e_happy_prod_resume"),
    ".json",
  ]);
  let record_path = folder_gitignore_join(name);
  let p = folder_public();
  let bundle_path = path_join([p, "learn_js.js"]);
  let bundle = await file_hash(bundle_path);
  let walked_ids = [];
  let record_is = await file_exists(record_path);
  if (record_is) {
    let record = await file_read_json(record_path);
    let record_bundle = property_get(record, "bundle");
    let same = equal(record_bundle, bundle);
    if (same) {
      walked_ids = property_get(record, "lesson_ids");
    }
  }
  let pieces = app_learn_js_happy_pieces_public();
  function piece_left_is(piece) {
    let lesson_id = property_get(piece, "lesson_id");
    let walked_is = list_includes(walked_ids, lesson_id);
    let left = not(walked_is);
    return left;
  }
  let pieces_left = list_filter(pieces, piece_left_is);
  let skipped = list_size(walked_ids);
  async function piece_after(answer) {
    let lesson_id = property_get(answer, "lesson_id");
    list_add(walked_ids, lesson_id);
    let record_new = {
      bundle,
      lesson_ids: walked_ids,
    };
    await file_overwrite_json(record_path, record_new);
  }
  async function page_prepare(page) {}
  let walked = await app_learn_js_happy_url_pieces_walked_every_after(
    url,
    page_prepare,
    pieces_left,
    piece_after,
  );
  let r = {
    skipped,
    walked,
  };
  return r;
}
