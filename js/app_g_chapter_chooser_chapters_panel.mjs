import { app_shared_buttons_mark_done } from "./app_shared_buttons_mark_done.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_panel_open } from "./app_shared_bible_panel_open.mjs";
import { g_verify_book_name } from "./g_verify_book_name.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_shared_bible_chapters_card } from "./app_shared_bible_chapters_card.mjs";
export function app_g_chapter_chooser_chapters_panel(
  panel,
  destination,
  book_chapters,
  done,
  book_code,
  chapter_code,
  go,
) {
  "The chapter picker of the verify page, on the sheet handed in: the chapters of one book that have a sermon written, as the Bible readers' own chapter card, with the one open marked.";
  "WHERE A CHOSEN CHAPTER GOES IS HANDED IN, because the pages that offer this picker move to a chapter differently: one walks the whole page over to a new address, another draws the chapter where it stands.";
  arguments_assert(arguments, 7);
  let content = panel.content;
  let close = panel.close;
  app_shared_bible_panel_open(content, destination, close);
  let book_name = g_verify_book_name(book_code);
  function on_open(code) {
    close();
    go(code);
  }
  let chapters = property_get_or(book_chapters, book_code, []);
  let buttons = app_shared_bible_chapters_card(
    content,
    book_name,
    chapters,
    on_open,
    chapter_code,
  );
  app_shared_buttons_mark_done(buttons, chapters, done.chapters, chapter_code);
}
