import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { app_bible_record_local_is } from "./app_bible_record_local_is.mjs";
import { app_bible_record_take_kept_or_null } from "./app_bible_record_take_kept_or_null.mjs";
import { app_bible_record_take_or_null } from "./app_bible_record_take_or_null.mjs";
export async function app_bible_record_inline_path_existing_get(
  held,
  chapter_code,
  verse_numbers,
) {
  "The video this passage has now, or null: the one the recorder holds, or else the newest one found, because the look for it is not waited for and may not have answered yet when the camera opens.";
  arguments_assert(arguments, 3);
  let blob = property_get(held, "blob");
  if (null_not_is(blob)) {
    return blob;
  }
  if (app_bible_record_local_is()) {
    let kept = await app_bible_record_take_kept_or_null(
      chapter_code,
      verse_numbers,
    );
    return kept;
  }
  let found = await app_bible_record_take_or_null(chapter_code, verse_numbers);
  return found;
}
