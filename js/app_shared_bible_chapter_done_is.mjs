import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_chapter_started_is } from "./app_shared_bible_chapter_started_is.mjs";
import { not } from "./not.mjs";
import { app_shared_bible_passages_or_null } from "./app_shared_bible_passages_or_null.mjs";
import { null_is } from "./null_is.mjs";
import { property_get } from "./property_get.mjs";
import { app_shared_bible_passages_done_in } from "./app_shared_bible_passages_done_in.mjs";
import { list_size } from "./list_size.mjs";
import { equal } from "./equal.mjs";
export async function app_shared_bible_chapter_done_is(
  context,
  chapter_code,
  names,
) {
  "$plain chapter_code";
  "Whether every passage of a chapter is finished. A chapter none of whose passages is named is answered without asking for its passages at all, so a list of chapters costs a download only for the ones somebody has started.";
  arguments_assert(arguments, 3);
  let any = app_shared_bible_chapter_started_is(chapter_code, names);
  if (not(any)) {
    return false;
  }
  let downloaded = await app_shared_bible_passages_or_null(
    context,
    chapter_code,
  );
  if (null_is(downloaded)) {
    return false;
  }
  let passages = property_get(downloaded, "passages");
  let finished = app_shared_bible_passages_done_in(
    passages,
    chapter_code,
    names,
  );
  let left = list_size(finished);
  let right = list_size(passages);
  let all = equal(left, right);
  return all;
}
