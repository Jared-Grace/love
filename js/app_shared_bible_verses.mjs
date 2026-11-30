import { app_shared_bible_chapter_set_default } from "./app_shared_bible_chapter_set_default.mjs";
import { app_shared_bible_chapters_before } from "./app_shared_bible_chapters_before.mjs";
import { property_get } from "./property_get.mjs";
import { ebible_chapter_code_to_name } from "./ebible_chapter_code_to_name.mjs";
import { app_shared_bible_passages_or_null } from "./app_shared_bible_passages_or_null.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { app_shared_bible_passages_question_text } from "./app_shared_bible_passages_question_text.mjs";
import { text_cut_around_names } from "./text_cut_around_names.mjs";
import { app_shared_bible_verses_question_parts } from "./app_shared_bible_verses_question_parts.mjs";
import { app_shared_bible_picker_card_parts_bold } from "./app_shared_bible_picker_card_parts_bold.mjs";
import { property_exists } from "./property_exists.mjs";
import { html_div_centered } from "./html_div_centered.mjs";
import { app_shared_bible_home_chapter_button } from "./app_shared_bible_home_chapter_button.mjs";
import { verse_number_key } from "./verse_number_key.mjs";
import { app_shared_bible_passages_pick } from "./app_shared_bible_passages_pick.mjs";
import { ebible_folder_english } from "./ebible_folder_english.mjs";
import { ebible_verses_browser } from "./ebible_verses_browser.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { app_shared_bible_verse_open_curried } from "./app_shared_bible_verse_open_curried.mjs";
import { app_shared_button_list_centered } from "./app_shared_button_list_centered.mjs";
import { identity } from "./identity.mjs";
import { app_shared_bible_picker_buttons_enlarge } from "./app_shared_bible_picker_buttons_enlarge.mjs";
import { app_shared_bible_picker_buttons_equal_width } from "./app_shared_bible_picker_buttons_equal_width.mjs";
import { app_shared_buttons_mark_current } from "./app_shared_buttons_mark_current.mjs";
import { app_shared_screen_set_button_back_to } from "./app_shared_screen_set_button_back_to.mjs";
import { app_shared_bible_chapters } from "./app_shared_bible_chapters.mjs";
export async function app_shared_bible_verses(context) {
  "Draws the verse picker for a chapter the reader has already chosen: the chapter's name above, a way into the whole chapter for the apps that have a chapter reader, a button for every verse number in that chapter with the current one marked, and a back button to the book's chapter list.";
  let n = await app_shared_bible_chapter_set_default(context);
  if (n) {
    return;
  }
  let r = await app_shared_bible_chapters_before(context);
  let content = property_get(r, "content");
  let book_name = property_get(r, "book_name");
  let bar = property_get(r, "bar");
  let chapter_code = property_get(r, "chapter_code");
  let chapter_name = ebible_chapter_code_to_name(chapter_code);
  ("the card is headed by one question naming both the book and the chapter, rather than the book over a bare chapter number, so the reader is told what this screen asks of them");
  ("the book's name and the chapter's name are drawn bold inside the question, so where the reader is choosing from stands out from the words asking about it");
  ("AN APP THAT GOES PASSAGE BY PASSAGE IS OFFERED PASSAGES, each button saying its run of verses, and is asked which passage. A chapter with no passages yet, or an app with none, is offered its verses as before.");
  let downloaded = await app_shared_bible_passages_or_null(
    context,
    chapter_code,
  );
  let passages_are = null_not_is(downloaded);
  let parts = null;
  if (passages_are) {
    let text = app_shared_bible_passages_question_text(book_name, chapter_name);
    parts = text_cut_around_names(text, [book_name, chapter_name]);
  } else {
    parts = app_shared_bible_verses_question_parts(book_name, chapter_name);
  }
  let card = app_shared_bible_picker_card_parts_bold(content, parts);
  ("the way into the whole chapter goes above the verse numbers rather than below them, so a long chapter does not bury it - it is for the reader who wants to skip picking a verse at all. only an app with a whole-chapter reader says so on the context, and the button itself draws nothing for the others");
  let chapter_reader_is = property_exists(context, "chapter_reader_is");
  let app_fn = property_get(context, "app_fn");
  let chapter_row = html_div_centered(card);
  app_shared_bible_home_chapter_button(
    context,
    app_fn,
    chapter_reader_is,
    chapter_row,
  );
  let property_name2 = verse_number_key();
  let current = property_get(r, property_name2);
  if (passages_are) {
    await app_shared_bible_passages_pick(
      context,
      card,
      downloaded,
      current,
      chapter_code,
    );
  } else {
    let e = ebible_folder_english();
    let verses = await ebible_verses_browser(e, chapter_code);
    let property_name = verse_number_key();
    let items = list_map_property(verses, property_name);
    let oc = app_shared_bible_verse_open_curried(context);
    let buttons = app_shared_button_list_centered(card, items, identity, oc);
    app_shared_bible_picker_buttons_enlarge(buttons);
    app_shared_bible_picker_buttons_equal_width(buttons, items, identity);
    app_shared_buttons_mark_current(buttons, items, current);
  }
  app_shared_screen_set_button_back_to(
    bar,
    context,
    app_shared_bible_chapters,
    book_name,
  );
}
