import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_url_suffix_stage_hash } from "./app_shared_url_suffix_stage_hash.mjs";
import { app_learn_js } from "./app_learn_js.mjs";
import { server_url } from "./server_url.mjs";
import { text_combine } from "./text_combine.mjs";
import { app_learn_js_lessons_fns } from "./app_learn_js_lessons_fns.mjs";
import { list_map } from "./list_map.mjs";
import { app_learn_js_lesson_fn_id } from "./app_learn_js_lesson_fn_id.mjs";
import { list_first } from "./list_first.mjs";
import { app_learn_js_happy_pieces_run } from "./app_learn_js_happy_pieces_run.mjs";
import { app_learn_js_happy_url_pieces_walked_minutes } from "./app_learn_js_happy_url_pieces_walked_minutes.mjs";
import { null_not_is } from "./null_not_is.mjs";
export async function app_learn_js_happy_walk_frozen_stops() {
  "whether the walk of the code course gives up on a page that has frozen, rather than waiting on it for ever: the dev build is walked from its first lesson with the page made to go into a loop that never ends three seconds after it opens, and half a minute allowed by the clock. Hands back how long it took to give up and what it said.";
  "2026-12-28: the walk before a deploy waited fourteen hours on a page in a loop that never ended. This is the one way to see the clock that now stops that actually stopping it, since a frozen lesson cannot be kept in the course to test against.";
  arguments_assert(arguments, 0);
  let hash = {};
  let path = await app_shared_url_suffix_stage_hash(app_learn_js, "dev", hash);
  let left = server_url();
  let url = text_combine(left, path);
  let fns = app_learn_js_lessons_fns();
  let lesson_ids = list_map(fns, app_learn_js_lesson_fn_id);
  let lesson_id = list_first(lesson_ids);
  let pieces = app_learn_js_happy_pieces_run(lesson_ids, lesson_id, 1);
  async function page_prepare(page) {
    function freeze_later() {
      function freeze() {
        while (true) {}
      }
      setTimeout(freeze, 3000);
    }
    await page.addInitScript(freeze_later);
  }
  let minutes_max = 0.5;
  let started = Date.now();
  let message = null;
  try {
    await app_learn_js_happy_url_pieces_walked_minutes(
      url,
      page_prepare,
      pieces,
      minutes_max,
    );
  } catch (e) {
    message = String(e && e.message ? e.message : e);
  }
  let seconds = (Date.now() - started) / 1000;
  let stopped = null_not_is(message) && message.includes("minutes ran out");
  let r = {
    stopped,
    seconds,
    message,
  };
  return r;
}
