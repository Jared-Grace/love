import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_chapter_done_is } from "./app_shared_bible_chapter_done_is.mjs";
import { list_map_unordered_async } from "./list_map_unordered_async.mjs";
import { list_get } from "./list_get.mjs";
import { list_filter_index } from "./list_filter_index.mjs";
export async function app_shared_bible_chapters_done(
  context,
  chapter_codes,
  names,
) {
  "The chapters, out of the ones handed in, whose passages are all finished.";
  "ASKED ALL AT ONCE, not one after another (human 2026-12-01: the green came in late): each started chapter fetches its passages, and waiting for each before asking the next added the fetches up.";
  arguments_assert(arguments, 3);
  async function done_is(chapter_code) {
    let done = await app_shared_bible_chapter_done_is(
      context,
      chapter_code,
      names,
    );
    return done;
  }
  let answers = await list_map_unordered_async(chapter_codes, done_is);
  function answered(chapter_code, index) {
    let done = list_get(answers, index);
    return done;
  }
  let finished = list_filter_index(chapter_codes, answered);
  return finished;
}
