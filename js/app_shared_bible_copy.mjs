import { app_shared_bible_copy_text } from "./app_shared_bible_copy_text.mjs";
import { clipboard_copy } from "./clipboard_copy.mjs";
export async function app_shared_bible_copy(
  verse_numbers_chosen,
  languages_verses,
  chapter_code,
  lines_extra,
) {
  "the text is made next door, so the share card copies exactly the same passage this does";
  let text = app_shared_bible_copy_text(
    verse_numbers_chosen,
    languages_verses,
    chapter_code,
    lines_extra,
  );
  await clipboard_copy(text);
}
