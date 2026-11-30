import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_chapter_done_is } from "./app_shared_bible_chapter_done_is.mjs";
import { list_add } from "./list_add.mjs";
export async function app_shared_bible_chapters_done(
  context,
  chapter_codes,
  names,
) {
  "The chapters, out of the ones handed in, whose passages are all finished.";
  arguments_assert(arguments, 3);
  let finished = [];
  for (let chapter_code of chapter_codes) {
    let done = await app_shared_bible_chapter_done_is(
      context,
      chapter_code,
      names,
    );
    if (done) {
      list_add(finished, chapter_code);
    }
  }
  return finished;
}
