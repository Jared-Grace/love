import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_panel_open } from "./app_shared_bible_panel_open.mjs";
import { g_verify_book_name } from "./g_verify_book_name.mjs";
import { app_g_verify_chapter_go } from "./app_g_verify_chapter_go.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_shared_bible_chapters_card } from "./app_shared_bible_chapters_card.mjs";
export function app_g_verify_home_chapters_panel(
  panel,
  destination,
  book_chapters,
  book_code,
  chapter_code,
) {
  "The chapter picker of the verify page, on the sheet handed in: the chapters of one book that have a sermon written, as the Bible readers' own chapter card, with the one open marked.";
  arguments_assert(arguments, 5);
  let content = panel.content;
  let close = panel.close;
  app_shared_bible_panel_open(content, destination, close);
  let book_name = g_verify_book_name(book_code);
  function on_open(code) {
    app_g_verify_chapter_go(code, chapter_code);
    close();
  }
  let chapters = property_get_or(book_chapters, book_code, []);
  app_shared_bible_chapters_card(
    content,
    book_name,
    chapters,
    on_open,
    chapter_code,
  );
}
