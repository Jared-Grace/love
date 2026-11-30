import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { ebible_index_flat_book_chapter_codes } from "./ebible_index_flat_book_chapter_codes.mjs";
import { app_shared_bible_chapter_done_is } from "./app_shared_bible_chapter_done_is.mjs";
import { not } from "./not.mjs";
import { list_add } from "./list_add.mjs";
export async function app_shared_bible_books_done(context, list, books, names) {
  "The codes of the books, out of the ones handed in, whose offered chapters are all finished - the chapters the reader's bibles and this app offer, the same ones the chapter list shows, so a book turns green exactly when every chapter in its list is green.";
  "A book stops being asked about at its first unfinished chapter, and a chapter nobody has started is answered without a download, so the whole canon costs nothing until somebody has recorded.";
  arguments_assert(arguments, 4);
  let finished = [];
  for (let book of books) {
    let book_code = property_get(book, "book_code");
    let chapter_codes = ebible_index_flat_book_chapter_codes(list, book_code);
    let all = true;
    for (let chapter_code of chapter_codes) {
      let done = await app_shared_bible_chapter_done_is(
        context,
        chapter_code,
        names,
      );
      if (not(done)) {
        all = false;
        break;
      }
    }
    if (all) {
      list_add(finished, book_code);
    }
  }
  return finished;
}
