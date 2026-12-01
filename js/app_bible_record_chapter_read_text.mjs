import { arguments_assert } from "./arguments_assert.mjs";
import { facebook_bible_chapter_name } from "./facebook_bible_chapter_name.mjs";
import { facebook_bible_chapter_url } from "./facebook_bible_chapter_url.mjs";
export function app_bible_record_chapter_read_text(chapter_code) {
  "$plain chapter_code";
  "The one line that sends a viewer of a reading video to read its chapter on the site: 'Read Psalm 1 (BSB) for free here: <link>'.";
  "The readings are whole chapters, so the link opens the whole chapter.";
  arguments_assert(arguments, 1);
  let name = facebook_bible_chapter_name(chapter_code);
  let r =
    "Read " +
    name +
    " (BSB) for free here: " +
    facebook_bible_chapter_url(chapter_code);
  return r;
}
