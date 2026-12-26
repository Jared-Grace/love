import { arguments_assert } from "./arguments_assert.mjs";
import { app_g_chapter_chooser_panel } from "./app_g_chapter_chooser_panel.mjs";
import { app_shared_bible_panel_open } from "./app_shared_bible_panel_open.mjs";
import { g_verify_book_name } from "./g_verify_book_name.mjs";
import { app_g_chapter_chooser_chapters_panel } from "./app_g_chapter_chooser_chapters_panel.mjs";
import { app_shared_bible_books_search_render } from "./app_shared_bible_books_search_render.mjs";
export function app_g_chapter_chooser_books_panel(
  destination,
  books_chapters,
  done,
  chapter_code,
  go,
) {
  "The book picker of the verify page: the Bible readers' own searchable canon, offering only the books that have a sermon written; choosing one goes on to its chapters on the same sheet.";
  arguments_assert(arguments, 5);
  let panel = app_g_chapter_chooser_panel();
  let content = panel.content;
  app_shared_bible_panel_open(content, destination, panel.close);
  let book_codes = books_chapters.books;
  let book_chapters = books_chapters.book_chapters;
  function book_entry(book_code) {
    let text = g_verify_book_name(book_code);
    let r = {
      book_code,
      text,
    };
    return r;
  }
  let books = book_codes.map(book_entry);
  function on_open(book) {
    app_g_chapter_chooser_chapters_panel(
      panel,
      destination,
      book_chapters,
      done,
      book.book_code,
      chapter_code,
      go,
    );
  }
  let book_code_current = chapter_code.slice(0, 3);
  app_shared_bible_books_search_render(
    content,
    books,
    on_open,
    book_code_current,
    done.books,
  );
}
