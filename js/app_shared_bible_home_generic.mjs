import { app_shared_bible_home_frame } from "./app_shared_bible_home_frame.mjs";
import { property_get } from "./property_get.mjs";
import { app_shared_bible_home_reference_shown_is } from "./app_shared_bible_home_reference_shown_is.mjs";
import { app_shared_bible_chapter_set_default } from "./app_shared_bible_chapter_set_default.mjs";
import { app_shared_bible_verse_set_default } from "./app_shared_bible_verse_set_default.mjs";
import { app_shared_bible_home_generic_unknown_shown } from "./app_shared_bible_home_generic_unknown_shown.mjs";
import { app_shared_bible_home_passage_found } from "./app_shared_bible_home_passage_found.mjs";
import { app_shared_bible_home_generic_bottom } from "./app_shared_bible_home_generic_bottom.mjs";
import { app_shared_bible_home_generic_lambda$a } from "./app_shared_bible_home_generic_lambda$a.mjs";
import { null_is } from "./null_is.mjs";
import { app_shared_bible_verse_arrows } from "./app_shared_bible_verse_arrows.mjs";
import { app_shared_bible_passage_arrows } from "./app_shared_bible_passage_arrows.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
export async function app_shared_bible_home_generic(
  context,
  lambda$a,
  bar_extra,
  app_fn,
  chapter_reader_is,
) {
  let r4 = app_shared_bible_home_frame(context, bar_extra);
  let bar = property_get(r4, "bar");
  let content = property_get(r4, "content");
  let foot = property_get(r4, "foot");
  ("A passage asked for by name is answered before the page falls back on somewhere to start, because a link carrying a reference has said where to open and the falling back is for links that have not.");
  if (await app_shared_bible_home_reference_shown_is(context, content)) {
    return null;
  }
  if (await app_shared_bible_chapter_set_default(context)) {
    return null;
  }
  if (await app_shared_bible_verse_set_default(context)) {
    return null;
  }
  let r3 = app_shared_bible_home_generic_unknown_shown(content);
  let unknown_shown = property_get(r3, "unknown_shown");
  let hash = property_get(r3, "hash");
  if (unknown_shown) {
    return null;
  }
  let found = await app_shared_bible_home_passage_found(context, hash);
  let shown = property_get(found, "shown");
  let verse_label = property_get(found, "verse_label");
  let downloaded = property_get(shown, "downloaded");
  let passage = property_get(shown, "passage");
  let verse_numbers_shown = property_get(shown, "verse_numbers_shown");
  let r = await app_shared_bible_home_generic_bottom(
    hash,
    context,
    bar,
    content,
    verse_label,
  );
  let bottom = property_get(r, "bottom");
  ("An empty list is opened here and handed both ways: down to the copy button, which holds on to it and reads it when it is pressed, and back to whoever asked for this screen, who may put further lines in it at any time before that press. That is what lets a reading drawn after the button exists still reach the clipboard - the gloss readers draw theirs from a file they are still fetching when the button is made.");
  let lines_copy_extra = [];
  let r2 = await app_shared_bible_home_generic_lambda$a(
    r,
    context,
    app_fn,
    chapter_reader_is,
    bottom,
    hash,
    content,
    lambda$a,
    lines_copy_extra,
    shown,
  );
  let chapter_code = property_get(r2, "chapter_code");
  let languages_verses = property_get(r2, "languages_verses");
  let languages_available = property_get(r2, "languages_available");
  let verse_current = property_get(r2, "verse_current");
  let pictures_place = property_get(r2, "pictures_place");
  let verse_number = property_get(r2, "verse_number");
  let share_choices_extra = property_get(r2, "share_choices_extra");
  if (null_is(passage)) {
    app_shared_bible_verse_arrows(context, chapter_code, verse_current, foot);
  } else {
    let passages = property_get(downloaded, "passages");
    app_shared_bible_passage_arrows(
      context,
      chapter_code,
      passages,
      passage,
      foot,
    );
  }
  list_add_multiple(languages_verses, languages_available);
  let v = {
    bar,
    lines_copy_extra,
    share_choices_extra,
    bottom,
    chapter_code,
    verse_number,
    pictures_place,
    languages_verses,
    verse_numbers_shown,
  };
  return v;
}
