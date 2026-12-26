import { arguments_assert } from "./arguments_assert.mjs";
import { app_g_chapter_chooser_panel } from "./app_g_chapter_chooser_panel.mjs";
import { app_shared_bible_panel_open } from "./app_shared_bible_panel_open.mjs";
import { g_verify_book_name } from "./g_verify_book_name.mjs";
import { app_shared_bible_books_search_render } from "./app_shared_bible_books_search_render.mjs";
export function app_g_chapter_chooser_progress_panel(
  destination,
  done,
  chapter_code,
  go,
) {
  "The picker of books under way: the Bible readers' own searchable canon, offering only the books with at least one passage approved and not yet finished; choosing one goes straight to where its review picks up.";
  arguments_assert(arguments, 4);
  let panel = app_g_chapter_chooser_panel();
  let content = panel.content;
  app_shared_bible_panel_open(content, destination, panel.close);
  function book_entry(item) {
    let book_code = item.book_code;
    let text = g_verify_book_name(book_code);
    let r = {
      book_code,
      text,
      chapter_code: item.chapter_code,
    };
    return r;
  }
  let books = done.progress.map(book_entry);
  function on_open(book) {
    panel.close();
    go(book.chapter_code);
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
