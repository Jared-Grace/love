import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { list_copy } from "./list_copy.mjs";
import { app_shared_bible_copy_text } from "./app_shared_bible_copy_text.mjs";
import { list_join_newline_2 } from "./list_join_newline_2.mjs";
import { app_shared_bible_sermon_and_bible_copy_text } from "./app_shared_bible_sermon_and_bible_copy_text.mjs";
import { list_add } from "./list_add.mjs";
import { app_shared_bible_sermon_copy_text } from "./app_shared_bible_sermon_copy_text.mjs";
export function app_shared_bible_sermon_share_choices(screen, lines) {
  "Puts two copies on the share card of a screen showing a sermon: the passage with the sermon after it, and the sermon alone. 2026-12-03, at the human's choosing: they were buttons under the sermon, and all the copying now stands in the one card Share opens, as in the bible app. Copying takes two taps instead of one.";
  "The passage goes through the same words every copy of verses goes through, so it pastes with its reference on top, and the sermon's lines follow it.";
  "The verses and bibles are read from the screen when a choice is pressed, not when it is put there, because the screen fills its list of bibles after it has answered.";
  arguments_assert(arguments, 2);
  let extras = property_get(screen, "share_choices_extra");
  function both_get() {
    let verse_numbers_shown = property_get(screen, "verse_numbers_shown");
    let verse_numbers = list_copy(verse_numbers_shown);
    let languages_verses = property_get(screen, "languages_verses");
    let chapter_code = property_get(screen, "chapter_code");
    let text = app_shared_bible_copy_text(
      verse_numbers,
      languages_verses,
      chapter_code,
      lines,
    );
    return text;
  }
  function sermon_get() {
    let joined = list_join_newline_2(lines);
    return joined;
  }
  ("the passage with its sermon comes first, the human asked for it on 2026-11-22: it is the whole of what the screen shows, and the sermon alone is the narrower choice.");
  let label_both = app_shared_bible_sermon_and_bible_copy_text();
  list_add(extras, {
    label: label_both,
    text_get: both_get,
  });
  let label_sermon = app_shared_bible_sermon_copy_text();
  list_add(extras, {
    label: label_sermon,
    text_get: sermon_get,
  });
}
